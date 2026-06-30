'use server'

import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

async function requireAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') throw new Error('Forbidden')
  return user
}

export async function getPendingListings() {
  await requireAdmin()
  const admin = createAdminClient()
  const { data } = await admin
    .from('listings')
    .select('*, profiles(full_name, email)')
    .eq('status', 'pending')
    .order('created_at', { ascending: true })
  return data ?? []
}

export async function getAllListings(status?: string) {
  await requireAdmin()
  const admin = createAdminClient()
  let query = admin
    .from('listings')
    .select('*, profiles(full_name, email)')
    .order('created_at', { ascending: false })
  if (status) query = query.eq('status', status)
  const { data } = await query
  return data ?? []
}

export async function approveListing(id: string) {
  await requireAdmin()
  const admin = createAdminClient()
  const { error } = await admin
    .from('listings')
    .update({ status: 'approved', updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) return { error: 'Failed to approve listing.' }
  return { success: true }
}

export async function rejectListing(id: string) {
  await requireAdmin()
  const admin = createAdminClient()
  const { error } = await admin
    .from('listings')
    .update({ status: 'rejected', updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) return { error: 'Failed to reject listing.' }
  return { success: true }
}

export async function featureListing(id: string, featured: boolean) {
  await requireAdmin()
  const admin = createAdminClient()
  const { error } = await admin
    .from('listings')
    .update({ is_featured: featured, updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) return { error: 'Failed to update listing.' }
  return { success: true }
}

export async function getAdminStats() {
  await requireAdmin()
  const admin = createAdminClient()

  const [pending, approved, rejected, profiles] = await Promise.all([
    admin.from('listings').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    admin.from('listings').select('id', { count: 'exact', head: true }).eq('status', 'approved'),
    admin.from('listings').select('id', { count: 'exact', head: true }).eq('status', 'rejected'),
    admin.from('profiles').select('id', { count: 'exact', head: true }),
  ])

  return {
    pending: pending.count ?? 0,
    approved: approved.count ?? 0,
    rejected: rejected.count ?? 0,
    users: profiles.count ?? 0,
  }
}
