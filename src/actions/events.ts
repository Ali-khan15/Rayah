'use server'

import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

const eventSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(120),
  type: z.string().min(1, 'Event type is required'),
  audience: z.enum(['Gents', 'Ladies', 'Co-ed'], { error: 'Please select the audience.' }),
  language: z.string().min(1, 'Language is required'),
  speaker: z.string().optional(),
  description: z.string().optional(),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  address: z.string().min(3, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  country: z.string().min(1, 'Country is required'),
})

type ActionResult = { error: string } | { success: string; id: string }

export async function submitEvent(data: unknown): Promise<ActionResult> {
  const parsed = eventSchema.safeParse(data)
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'You must be signed in to submit an event.' }

  const { title, type, audience, language, speaker, description, date, time, address, city } = parsed.data

  const { data: event, error } = await supabase
    .from('events')
    .insert({
      owner_id: user.id,
      title,
      type,
      audience,
      language,
      speaker: speaker || null,
      description: description || null,
      date,
      time,
      address,
      city,
      status: 'pending',
      is_featured: false,
    })
    .select('id')
    .single()

  if (error) {
    console.error('[submitEvent]', error.message)
    return { error: 'Failed to submit event. Please try again.' }
  }

  return { success: 'Event submitted successfully!', id: event.id }
}

export async function getMyEvents() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data } = await supabase
    .from('events')
    .select('*')
    .eq('owner_id', user.id)
    .order('created_at', { ascending: false })

  return data ?? []
}
