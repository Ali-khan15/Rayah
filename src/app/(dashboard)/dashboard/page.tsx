import type { Metadata } from 'next'
import Link from 'next/link'
import { Building2, Calendar, Eye, Plus, ArrowRight, CheckCircle, Clock, XCircle, Shield } from 'lucide-react'
import { getMyListings } from '@/actions/listings'
import { getMyEvents } from '@/actions/events'
import { getUser } from '@/actions/auth'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export const metadata: Metadata = { title: 'Dashboard | Shia Connect' }

const STATUS_CONFIG = {
  approved: { label: 'Live', icon: CheckCircle, color: 'text-emerald-400' },
  pending: { label: 'Pending Review', icon: Clock, color: 'text-yellow-400' },
  rejected: { label: 'Rejected', icon: XCircle, color: 'text-red-400' },
  suspended: { label: 'Suspended', icon: XCircle, color: 'text-orange-400' },
}

export default async function DashboardPage() {
  const user = await getUser()
  if (!user) redirect('/sign-in')

  const supabase = await createClient()
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, role')
    .eq('id', user.id)
    .single()

  if (profile?.role === 'admin') redirect('/admin')

  const [listings, events] = await Promise.all([getMyListings(), getMyEvents()])
  const totalViews = listings.reduce((sum, l) => sum + (l.view_count ?? 0), 0)
  const activeListing = listings.filter(l => l.status === 'approved').length
  const pendingCount = listings.filter(l => l.status === 'pending').length + events.filter(e => e.status === 'pending').length

  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Overview</h1>
          <p className="text-sm text-white/40 mt-1">
            Welcome back, {profile?.full_name ?? user.email}
          </p>
        </div>
        {profile?.role === 'admin' && (
          <Link href="/admin" className="flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-semibold hover:bg-gold/20 transition-colors">
            <Shield className="w-3.5 h-3.5" />
            Admin Panel
          </Link>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-white/8 bg-[#141414] p-5">
          <div className="w-9 h-9 rounded-lg bg-gold/8 border border-gold/15 flex items-center justify-center mb-3">
            <Building2 className="w-4 h-4 text-gold" />
          </div>
          <div className="text-3xl font-bold text-white mb-0.5">{activeListing}</div>
          <div className="text-xs text-white/35">Active Listings</div>
        </div>
        <div className="rounded-2xl border border-white/8 bg-[#141414] p-5">
          <div className="w-9 h-9 rounded-lg bg-gold/8 border border-gold/15 flex items-center justify-center mb-3">
            <Eye className="w-4 h-4 text-gold" />
          </div>
          <div className="text-3xl font-bold text-white mb-0.5">{totalViews.toLocaleString()}</div>
          <div className="text-xs text-white/35">Total Views</div>
        </div>
        <div className="rounded-2xl border border-white/8 bg-[#141414] p-5">
          <div className="w-9 h-9 rounded-lg bg-gold/8 border border-gold/15 flex items-center justify-center mb-3">
            <Clock className="w-4 h-4 text-gold" />
          </div>
          <div className="text-3xl font-bold text-white mb-0.5">{pendingCount}</div>
          <div className="text-xs text-white/35">Pending Review</div>
        </div>
      </div>

      {/* Listings + Events */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-white">My Submissions</h2>
          <Link href="/list" className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold text-black text-xs font-semibold hover:bg-gold-light transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add New
          </Link>
        </div>

        {listings.length === 0 && events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center">
            <p className="text-white/30 text-sm mb-4">No submissions yet</p>
            <Link href="/list" className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors">
              <Plus className="w-4 h-4" /> Create Your First Listing
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {listings.map(listing => {
              const cfg = STATUS_CONFIG[listing.status] ?? STATUS_CONFIG.pending
              const Icon = cfg.icon
              return (
                <div key={listing.id} className="flex items-center justify-between p-4 rounded-2xl border border-white/8 bg-[#141414]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-white/30" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{listing.name}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-semibold ${cfg.color}`}>
                          <Icon className="w-3 h-3" />
                          {cfg.label}
                        </span>
                        <span className="text-[10px] text-white/25 capitalize">{listing.plan} Plan</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {listing.view_count > 0 && (
                      <div className="text-right">
                        <div className="text-sm font-bold text-white">{listing.view_count}</div>
                        <div className="text-[10px] text-white/30">views</div>
                      </div>
                    )}
                    <ArrowRight className="w-4 h-4 text-white/20" />
                  </div>
                </div>
              )
            })}
            {events.map(event => {
              const cfg = STATUS_CONFIG[event.status] ?? STATUS_CONFIG.pending
              const Icon = cfg.icon
              return (
                <div key={event.id} className="flex items-center justify-between p-4 rounded-2xl border border-white/8 bg-[#141414]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-white/30" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{event.title}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-semibold ${cfg.color}`}>
                          <Icon className="w-3 h-3" />
                          {cfg.label}
                        </span>
                        <span className="text-[10px] text-white/25">{event.date}</span>
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/20" />
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Upgrade CTA */}
      <div className="rounded-2xl border border-gold/20 bg-gradient-to-r from-gold/[0.07] to-transparent p-6 flex items-center justify-between">
        <div>
          <div className="text-sm font-bold text-white mb-1">Upgrade to Premium</div>
          <p className="text-xs text-white/45">Get featured badge, homepage rotation, and priority placement.</p>
        </div>
        <Link href="/pricing" className="flex-shrink-0 px-5 py-2 rounded-full bg-gold text-black text-xs font-semibold hover:bg-gold-light transition-colors">
          View Plans
        </Link>
      </div>
    </div>
  )
}
