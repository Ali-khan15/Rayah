'use client'

import { useState, useTransition } from 'react'
import { User, Mail, Lock, Eye, EyeOff, AlertCircle, CheckCircle, Building2, UtensilsCrossed, GraduationCap, Users } from 'lucide-react'
import { signUp } from '@/actions/auth'

const roles = [
  { id: 'community', label: 'Community Member', icon: Users, description: 'Discover events & listings' },
  { id: 'business', label: 'Business Owner', icon: Building2, description: 'List your business' },
  { id: 'niyaz', label: 'Niyaz Provider', icon: UtensilsCrossed, description: 'Offer niyaz services' },
  { id: 'scholar', label: 'Scholar / Center', icon: GraduationCap, description: 'Manage your programs' },
] as const

export function SignUpForm() {
  const [selectedRole, setSelectedRole] = useState<'community' | 'business' | 'niyaz' | 'scholar' | 'center'>('community')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setSuccess('')
    const form = new FormData(e.currentTarget)

    startTransition(async () => {
      const result = await signUp({
        fullName: form.get('fullName') as string,
        email: form.get('email') as string,
        password: form.get('password') as string,
        role: selectedRole,
      })
      if ('error' in result) {
        setError(result.error)
      } else {
        setSuccess(result.success)
      }
    })
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-3 py-6 text-center">
        <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
          <CheckCircle className="w-6 h-6 text-emerald-400" />
        </div>
        <p className="text-sm text-white/70 leading-relaxed">{success}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          {error}
        </div>
      )}

      <div>
        <label className="block text-xs font-medium text-white/50 mb-2">I am joining as a...</label>
        <div className="grid grid-cols-2 gap-2">
          {roles.map(role => {
            const Icon = role.icon
            const active = selectedRole === role.id
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedRole(role.id)}
                className={`flex flex-col items-start gap-1 p-3 rounded-xl border text-left transition-all ${
                  active
                    ? 'border-gold/30 bg-gold/[0.07]'
                    : 'border-white/8 bg-white/[0.02] hover:border-white/15'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-gold' : 'text-white/30'}`} />
                <span className={`text-xs font-semibold leading-tight ${active ? 'text-white' : 'text-white/50'}`}>
                  {role.label}
                </span>
                <span className="text-[10px] text-white/25 leading-tight">{role.description}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-white/50 mb-1.5">Full name</label>
        <div className="relative">
          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
          <input
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-white/50 mb-1.5">Email address</label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-white/50 mb-1.5">Password</label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
          <input
            name="password"
            type={showPw ? 'text' : 'password'}
            required
            autoComplete="new-password"
            placeholder="Min 8 chars, 1 uppercase, 1 number"
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
          />
          <button
            type="button"
            onClick={() => setShowPw(v => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
          >
            {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors shadow-[0_2px_16px_rgba(201,168,76,0.3)] disabled:opacity-60 disabled:cursor-not-allowed mt-2"
      >
        {isPending ? 'Creating account…' : 'Create Account'}
      </button>
    </form>
  )
}
