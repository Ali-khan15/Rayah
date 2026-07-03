import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

function roleToListingPath(role: string | undefined): string {
  if (role === 'business') return '/list/business'
  if (role === 'niyaz') return '/list/niyaz'
  return '/dashboard'
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')

  if (code) {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      const role = data.user?.user_metadata?.role as string | undefined
      return NextResponse.redirect(`${origin}${roleToListingPath(role)}`)
    }
  }

  return NextResponse.redirect(`${origin}/sign-in?error=auth_callback_failed`)
}
