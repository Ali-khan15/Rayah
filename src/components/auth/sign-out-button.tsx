'use client'

import { useTransition } from 'react'
import { LogOut } from 'lucide-react'
import { signOut } from '@/actions/auth'

export function SignOutButton() {
  const [isPending, startTransition] = useTransition()

  return (
    <button
      onClick={() => startTransition(() => signOut())}
      disabled={isPending}
      className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-sm font-medium text-white/35 hover:text-white/60 hover:bg-white/5 transition-all disabled:opacity-50"
    >
      <LogOut className="w-4 h-4" />
      {isPending ? 'Signing out…' : 'Sign Out'}
    </button>
  )
}
