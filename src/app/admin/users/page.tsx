import { createAdminClient } from '@/lib/supabase/admin'
import { getUser } from '@/actions/auth'
import { redirect } from 'next/navigation'
import { Users } from 'lucide-react'

const ROLE_COLORS: Record<string, string> = {
  admin: 'text-gold bg-gold/10 border-gold/20',
  business: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  niyaz: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  scholar: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  center: 'text-green-400 bg-green-400/10 border-green-400/20',
  community: 'text-white/40 bg-white/5 border-white/10',
}

export default async function UsersPage() {
  const currentUser = await getUser()
  if (!currentUser) redirect('/sign-in')

  const admin = createAdminClient()
  const { data: profiles } = await admin
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false })

  const users = profiles ?? []

  return (
    <div className="max-w-[900px] space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Users</h1>
          <p className="text-white/40 text-sm">{users.length} registered users</p>
        </div>
      </div>

      {users.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <Users className="w-8 h-8 text-white/20" />
          <p className="text-sm text-white/30">No users yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {users.map(user => {
            const roleColor = ROLE_COLORS[user.role] ?? ROLE_COLORS.community
            return (
              <div key={user.id} className="rounded-xl border border-white/8 bg-[#141414] px-4 py-3 flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-gold">
                    {(user.full_name ?? user.email).charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{user.full_name ?? '—'}</p>
                  <p className="text-[11px] text-white/35 truncate">{user.email}</p>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-white/30 flex-shrink-0">
                  <span>{user.city ?? '—'}</span>
                  <span className={`font-bold px-2 py-0.5 rounded-full border ${roleColor} capitalize`}>
                    {user.role}
                  </span>
                  <span className="hidden sm:block">{new Date(user.created_at).toLocaleDateString('en-CA')}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
