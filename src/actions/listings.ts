'use server'

import { createClient } from '@/lib/supabase/server'
import { businessListingSchema, niyazListingSchema, centerListingSchema } from '@/lib/validations/listing'
import type { BusinessListingInput, NiyazListingInput, CenterListingInput } from '@/lib/validations/listing'
import type { ListingType } from '@/types/database'

type ActionResult = { error: string } | { success: string; id: string }

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-') + '-' + Math.random().toString(36).slice(2, 7)
}

export async function submitBusinessListing(data: BusinessListingInput): Promise<ActionResult> {
  const parsed = businessListingSchema.safeParse(data)
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'You must be signed in to submit a listing.' }

  const { tags, postalCode, images, ...rest } = parsed.data
  const tagArray = tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : []

  const { data: listing, error } = await supabase
    .from('listings')
    .insert({
      owner_id: user.id,
      type: 'business' as ListingType,
      status: 'pending',
      slug: toSlug(rest.name),
      tags: tagArray,
      images: images ?? [],
      postal_code: postalCode || null,
      phone: rest.phone || null,
      whatsapp: rest.whatsapp || null,
      website: rest.website || null,
      email: rest.email || null,
      name: rest.name,
      description: rest.description,
      category: rest.category,
      address: rest.address,
      city: rest.city,
      province: rest.province,
      plan: rest.plan,
    })
    .select('id')
    .single()

  if (error) {
    console.error('Listing insert error:', error)
    return { error: 'Failed to submit listing. Please try again.' }
  }

  return { success: 'Listing submitted! We\'ll review it within 48 hours.', id: listing.id }
}

export async function submitNiyazListing(data: NiyazListingInput): Promise<ActionResult> {
  const parsed = niyazListingSchema.safeParse(data)
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'You must be signed in to submit a listing.' }

  const { categories, whatsapp, email, website, images, ...rest } = parsed.data
  const categoryArray = categories.split(',').map(c => c.trim()).filter(Boolean)

  const { data: listing, error } = await supabase
    .from('listings')
    .insert({
      owner_id: user.id,
      type: 'niyaz' as ListingType,
      status: 'pending',
      slug: toSlug(rest.name),
      tags: categoryArray,
      images: images ?? [],
      description: `${rest.description}\n\nService Area: ${rest.serviceArea}`,
      whatsapp: whatsapp || null,
      email: email || null,
      website: website || null,
      phone: rest.phone,
      name: rest.name,
      city: rest.city,
      province: 'ON',
      plan: rest.plan,
    })
    .select('id')
    .single()

  if (error) {
    return { error: 'Failed to submit listing. Please try again.' }
  }

  return { success: 'Niyaz listing submitted! We\'ll review it within 48 hours.', id: listing.id }
}

export async function submitCenterListing(data: CenterListingInput): Promise<ActionResult> {
  const parsed = centerListingSchema.safeParse(data)
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'You must be signed in to submit a listing.' }

  const { phone, website, email, type, ...rest } = parsed.data
  const listingType: ListingType = type === 'mosque' ? 'mosque' : 'center'

  const { data: listing, error } = await supabase
    .from('listings')
    .insert({
      owner_id: user.id,
      type: listingType,
      status: 'pending',
      slug: toSlug(rest.name),
      phone: phone || null,
      website: website || null,
      email: email || null,
      name: rest.name,
      description: rest.description,
      city: rest.city,
      province: rest.province,
      address: rest.address,
      plan: rest.plan,
      tags: [type],
    })
    .select('id')
    .single()

  if (error) {
    return { error: 'Failed to submit listing. Please try again.' }
  }

  return { success: 'Center/Mosque listing submitted for review.', id: listing.id }
}

export async function getMyListings() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data } = await supabase
    .from('listings')
    .select('*')
    .eq('owner_id', user.id)
    .order('created_at', { ascending: false })

  return data ?? []
}

export async function getApprovedListings(type?: ListingType) {
  const supabase = await createClient()

  let query = supabase
    .from('listings')
    .select('*')
    .eq('status', 'approved')
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false })

  if (type) {
    query = query.eq('type', type)
  }

  const { data } = await query
  return data ?? []
}
