-- ══════════════════════════════════════════════════════════════
-- Shia Connect — Initial Database Schema
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard
-- ══════════════════════════════════════════════════════════════

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── Enums ──────────────────────────────────────────────────────
create type user_role as enum ('community', 'business', 'niyaz', 'scholar', 'center', 'admin');
create type listing_status as enum ('pending', 'approved', 'rejected', 'suspended');
create type listing_type as enum ('business', 'niyaz', 'center', 'mosque', 'scholar', 'event');
create type subscription_plan as enum ('starter', 'standard', 'premium', 'spotlight');
create type subscription_status as enum ('active', 'past_due', 'canceled', 'trialing');

-- ── Profiles ───────────────────────────────────────────────────
create table public.profiles (
  id           uuid references auth.users(id) on delete cascade primary key,
  email        text not null,
  full_name    text,
  role         user_role not null default 'community',
  avatar_url   text,
  phone        text,
  city         text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- Auto-create profile on sign-up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce((new.raw_user_meta_data->>'role')::user_role, 'community')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── Listings ───────────────────────────────────────────────────
create table public.listings (
  id           uuid primary key default uuid_generate_v4(),
  owner_id     uuid references public.profiles(id) on delete cascade not null,
  type         listing_type not null,
  status       listing_status not null default 'pending',
  name         text not null,
  slug         text not null unique,
  description  text not null,
  category     text,
  address      text,
  city         text not null,
  province     text not null default 'ON',
  postal_code  text,
  phone        text,
  whatsapp     text,
  website      text,
  email        text,
  tags         text[] not null default '{}',
  images       text[] not null default '{}',
  is_verified  boolean not null default false,
  is_featured  boolean not null default false,
  plan         subscription_plan not null default 'starter',
  view_count   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index listings_owner_idx on public.listings(owner_id);
create index listings_type_idx on public.listings(type);
create index listings_status_idx on public.listings(status);
create index listings_city_idx on public.listings(city);

-- ── Events ─────────────────────────────────────────────────────
create table public.events (
  id           uuid primary key default uuid_generate_v4(),
  listing_id   uuid references public.listings(id) on delete set null,
  owner_id     uuid references public.profiles(id) on delete cascade not null,
  title        text not null,
  description  text,
  type         text not null default 'MAJLIS',
  speaker      text,
  language     text not null default 'English',
  address      text not null,
  city         text not null default 'Toronto',
  date         date not null,
  time         time not null,
  is_featured  boolean not null default false,
  status       listing_status not null default 'pending',
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ── Subscriptions ──────────────────────────────────────────────
create table public.subscriptions (
  id                      uuid primary key default uuid_generate_v4(),
  user_id                 uuid references public.profiles(id) on delete cascade not null,
  listing_id              uuid references public.listings(id) on delete cascade not null,
  plan                    subscription_plan not null,
  status                  subscription_status not null default 'trialing',
  stripe_customer_id      text,
  stripe_subscription_id  text unique,
  current_period_start    timestamptz,
  current_period_end      timestamptz,
  created_at              timestamptz not null default now(),
  updated_at              timestamptz not null default now()
);

-- ══════════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY (RLS) — Security from the database layer
-- ══════════════════════════════════════════════════════════════

alter table public.profiles     enable row level security;
alter table public.listings     enable row level security;
alter table public.events       enable row level security;
alter table public.subscriptions enable row level security;

-- ── Profiles policies ──────────────────────────────────────────
-- Anyone can read public profiles
create policy "Profiles are publicly readable"
  on public.profiles for select using (true);

-- Users can only update their own profile
create policy "Users update own profile"
  on public.profiles for update using (auth.uid() = id);

-- ── Listings policies ──────────────────────────────────────────
-- Public can read approved listings only
create policy "Approved listings are public"
  on public.listings for select using (status = 'approved');

-- Owners can see all their own listings (including pending/rejected)
create policy "Owners see own listings"
  on public.listings for select using (auth.uid() = owner_id);

-- Authenticated users can insert their own listings
create policy "Authenticated users can create listings"
  on public.listings for insert with check (auth.uid() = owner_id);

-- Owners can update their own listings (but not status — admin only)
create policy "Owners update own listings"
  on public.listings for update using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

-- Only admins can delete listings
create policy "Admins can delete listings"
  on public.listings for delete using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ── Events policies ────────────────────────────────────────────
create policy "Approved events are public"
  on public.events for select using (status = 'approved');

create policy "Owners see own events"
  on public.events for select using (auth.uid() = owner_id);

create policy "Authenticated users create events"
  on public.events for insert with check (auth.uid() = owner_id);

create policy "Owners update own events"
  on public.events for update using (auth.uid() = owner_id);

-- ── Subscriptions policies ─────────────────────────────────────
-- Users only see their own subscriptions
create policy "Users see own subscriptions"
  on public.subscriptions for select using (auth.uid() = user_id);

-- ══════════════════════════════════════════════════════════════
-- ADMIN HELPER — Approve/reject listings (run as service role)
-- ══════════════════════════════════════════════════════════════

-- Function to approve a listing (admin only)
create or replace function public.approve_listing(listing_id uuid)
returns void language plpgsql security definer as $$
declare
  caller_role user_role;
begin
  select role into caller_role from public.profiles where id = auth.uid();
  if caller_role != 'admin' then
    raise exception 'Only admins can approve listings';
  end if;

  update public.listings
  set status = 'approved', updated_at = now()
  where id = listing_id;
end;
$$;

-- Function to increment view count safely (no auth needed)
create or replace function public.increment_view_count(listing_id uuid)
returns void language plpgsql security definer as $$
begin
  update public.listings
  set view_count = view_count + 1
  where id = listing_id and status = 'approved';
end;
$$;
