'use client'

import { useState } from 'react'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'

export function SignInForm() {
  const [showPw, setShowPw] = useState(false)

  return (
    <form className="space-y-4">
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

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-medium text-white/50">Password</label>
          <button type="button" className="text-[11px] text-gold hover:text-gold-light transition-colors">
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
          <input
            type={showPw ? 'text' : 'password'}
            placeholder="••••••••"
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
        className="w-full py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors shadow-[0_2px_16px_rgba(201,168,76,0.3)] mt-2"
      >
        Sign In
      </button>
    </form>
  )
}
