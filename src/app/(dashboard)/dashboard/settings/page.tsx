import Link from 'next/link'
import { getUser } from '@/actions/auth'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Settings | Shia Connect' }

export default async function SettingsPage() {
  const user = await getUser()
  if (!user) redirect('/sign-in')

  const supabase = await createClient()
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-sm text-white/40 mt-1">Manage your account</p>
      </div>

      <div className="rounded-2xl border border-white/8 bg-[#141414] p-6 space-y-5">
        <h2 className="text-sm font-bold text-white">Profile</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-white/40 mb-1.5">Full Name</label>
            <input defaultValue={profile?.full_name ?? ''} readOnly className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/8 text-sm text-white/70 cursor-not-allowed" />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/40 mb-1.5">Email</label>
            <input defaultValue={user.email ?? ''} readOnly className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/8 text-sm text-white/70 cursor-not-allowed" />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/40 mb-1.5">Role</label>
            <input defaultValue={profile?.role ?? 'community'} readOnly className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/8 text-sm text-white/70 cursor-not-allowed capitalize" />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/40 mb-1.5">City</label>
            <input defaultValue={profile?.city ?? ''} readOnly className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/8 text-sm text-white/70 cursor-not-allowed" />
          </div>
        </div>
        <p className="text-[11px] text-white/25">Profile editing coming soon.</p>
      </div>

      <div className="rounded-2xl border border-white/8 bg-[#141414] p-6">
        <h2 className="text-sm font-bold text-white mb-3">Account</h2>
        <p className="text-xs text-white/35 mb-4">
          Member since {new Date(user.created_at).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
        <Link href="/pricing" className="px-4 py-2 rounded-xl border border-gold/20 bg-gold/8 text-xs font-semibold text-gold hover:bg-gold/15 transition-colors">
          Upgrade Plan
        </Link>
      </div>
    </div>
  )
}
