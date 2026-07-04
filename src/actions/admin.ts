'use server'

import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'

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
  const { data, error } = await admin
    .from('listings')
    .select('*, profiles(full_name, email)')
    .eq('status', 'pending')
    .order('created_at', { ascending: true })
  if (error) console.error('getPendingListings error:', error)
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
  const { data, error } = await query
  if (error) console.error('getAllListings error:', error)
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

// ── Hijri Date Override ──────────────────────────────────────────

export type HijriOverride = {
  day: number
  month: number
  year: number
  expires_at: string | null
  note: string
}

export async function getHijriOverride(): Promise<HijriOverride | null> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('settings')
    .select('value')
    .eq('key', 'hijri_override')
    .maybeSingle()

  if (!data) return null
  const override = data.value as HijriOverride
  if (override.expires_at && new Date(override.expires_at) < new Date()) return null
  return override
}

export async function setHijriOverride(
  _prev: unknown,
  formData: FormData
): Promise<{ error?: string; success?: string }> {
  try {
    await requireAdmin()
    const admin = createAdminClient()

    const day = parseInt(formData.get('day') as string)
    const month = parseInt(formData.get('month') as string)
    const year = parseInt(formData.get('year') as string)
    const expiresIn = formData.get('expires_in') as string
    const note = (formData.get('note') as string).trim()

    if (!day || !month || !year || day < 1 || day > 30 || month < 1 || month > 12) {
      return { error: 'Invalid date values.' }
    }

    let expires_at: string | null = null
    if (expiresIn !== 'manual') {
      const exp = new Date()
      exp.setHours(exp.getHours() + parseInt(expiresIn))
      expires_at = exp.toISOString()
    }

    await admin
      .from('settings')
      .upsert({ key: 'hijri_override', value: { day, month, year, expires_at, note }, updated_at: new Date().toISOString() })

    revalidatePath('/')
    return { success: 'Hijri date override saved successfully.' }
  } catch {
    return { error: 'Unauthorized or failed to save.' }
  }
}

export async function clearHijriOverride(
  _prev: unknown,
  _formData: FormData
): Promise<{ error?: string; success?: string }> {
  try {
    await requireAdmin()
    const admin = createAdminClient()
    await admin.from('settings').delete().eq('key', 'hijri_override')
    revalidatePath('/')
    return { success: 'Override cleared. Auto-calculated date is now active.' }
  } catch {
    return { error: 'Unauthorized or failed to clear.' }
  }
}

export async function getPendingEvents() {
  await requireAdmin()
  const admin = createAdminClient()
  const { data, error } = await admin
    .from('events')
    .select('*')
    .eq('status', 'pending')
    .order('created_at', { ascending: true })
  if (error) console.error('getPendingEvents error:', error)
  return data ?? []
}

export async function approveEvent(id: string) {
  await requireAdmin()
  const admin = createAdminClient()
  const { error } = await admin
    .from('events')
    .update({ status: 'approved' })
    .eq('id', id)
  if (error) return { error: 'Failed to approve event.' }
  revalidatePath('/admin/pending')
  return { success: true }
}

export async function rejectEvent(id: string) {
  await requireAdmin()
  const admin = createAdminClient()
  const { error } = await admin
    .from('events')
    .update({ status: 'rejected' })
    .eq('id', id)
  if (error) return { error: 'Failed to reject event.' }
  revalidatePath('/admin/pending')
  return { success: true }
}

export async function getAdminStats() {
  await requireAdmin()
  const admin = createAdminClient()

  const [pendingListings, pendingEvents, approved, rejected, profiles] = await Promise.all([
    admin.from('listings').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    admin.from('events').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    admin.from('listings').select('id', { count: 'exact', head: true }).eq('status', 'approved'),
    admin.from('listings').select('id', { count: 'exact', head: true }).eq('status', 'rejected'),
    admin.from('profiles').select('id', { count: 'exact', head: true }),
  ])

  return {
    pending: (pendingListings.count ?? 0) + (pendingEvents.count ?? 0),
    approved: approved.count ?? 0,
    rejected: rejected.count ?? 0,
    users: profiles.count ?? 0,
  }
}
