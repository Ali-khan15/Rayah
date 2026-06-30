'use client'

import { useState } from 'react'
import { User, Mail, Lock, Building2, UtensilsCrossed, GraduationCap, Users } from 'lucide-react'

const roles = [
  { id: 'community', label: 'Community Member', icon: Users, description: 'Discover events & listings' },
  { id: 'business', label: 'Business Owner', icon: Building2, description: 'List your business' },
  { id: 'niyaz', label: 'Niyaz Provider', icon: UtensilsCrossed, description: 'Offer niyaz services' },
  { id: 'scholar', label: 'Scholar / Center', icon: GraduationCap, description: 'Manage your programs' },
]

export function SignUpForm() {
  const [selectedRole, setSelectedRole] = useState('community')

  return (
    <form className="space-y-4">
      {/* Role selection */}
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
                    ? 'border-gold/30 bg-gold/[0.07] text-white'
                    : 'border-white/8 bg-white/[0.02] text-white/50 hover:border-white/15 hover:text-white/70'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-gold' : 'text-white/30'}`} />
                <span className="text-xs font-semibold leading-tight">{role.label}</span>
                <span className="text-[10px] text-white/30 leading-tight">{role.description}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Full name */}
      <div>
        <label className="block text-xs font-medium text-white/50 mb-1.5">Full name</label>
        <div className="relative">
          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
          <input
            type="text"
            placeholder="Your name"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-xs font-medium text-white/50 mb-1.5">Email address</label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <label className="block text-xs font-medium text-white/50 mb-1.5">Password</label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
          <input
            type="password"
            placeholder="Create a password"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors shadow-[0_2px_16px_rgba(201,168,76,0.3)] mt-2"
      >
        Create Account
      </button>
    </form>
  )
}
