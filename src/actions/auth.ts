'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { signUpSchema, signInSchema } from '@/lib/validations/auth'
import type { SignUpInput, SignInInput } from '@/lib/validations/auth'

type ActionResult = { error: string } | { success: string }

function roleToListingPath(role: string): string {
  if (role === 'business') return '/list/business'
  if (role === 'niyaz') return '/list/niyaz'
  return '/dashboard'
}

export async function signUp(data: SignUpInput): Promise<ActionResult> {
  const parsed = signUpSchema.safeParse(data)
  if (!parsed.success) {
    console.log('[signUp] validation failed:', parsed.error.issues[0].message)
    return { error: parsed.error.issues[0].message }
  }

  const { email, password, fullName, role } = parsed.data
  const supabase = await createClient()

  const { data: authData, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName, role },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
    },
  })

  console.log('[signUp] user:', authData?.user?.id, '| session:', !!authData?.session, '| confirmed:', authData?.user?.confirmed_at, '| error:', error?.message ?? 'none')

  if (error) {
    if (error.code === 'user_already_exists') {
      return { error: 'An account with this email already exists. Please sign in.' }
    }
    if (error.message?.includes('rate limit')) {
      return { error: 'Too many attempts. Please wait a few minutes and try again, or use a different email.' }
    }
    return { error: 'Something went wrong. Please try again.' }
  }

  if (authData?.session) {
    redirect(roleToListingPath(role))
  }

  return { success: 'Check your email to confirm your account.' }
}

export async function signIn(data: SignInInput): Promise<ActionResult> {
  const parsed = signInSchema.safeParse(data)
  if (!parsed.success) {
    console.log('[signIn] validation failed:', parsed.error.issues[0].message)
    return { error: parsed.error.issues[0].message }
  }

  const { email, password } = parsed.data
  const supabase = await createClient()

  const { data: authData, error } = await supabase.auth.signInWithPassword({ email, password })

  console.log('[signIn] user:', authData?.user?.id, '| session:', !!authData?.session, '| error:', error?.message ?? 'none', '| code:', error?.code ?? 'none')

  if (error) {
    return { error: error.message }
  }

  redirect('/dashboard')
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/')
}

export async function getSession() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  return session
}

export async function getUser() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user) return null
  return user
}
