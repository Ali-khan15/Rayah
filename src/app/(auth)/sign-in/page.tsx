import type { Metadata } from 'next'
import Link from 'next/link'
import { SignInForm } from './sign-in-form'

export const metadata: Metadata = { title: 'Sign In' }

export default function SignInPage() {
  return (
    <div className="rounded-2xl border border-white/8 bg-[#121110] p-8">
      {/* Logo */}
      <div className="text-center mb-8">
        <div className="text-xl font-bold tracking-[0.18em] text-gold uppercase mb-1">Shia Connect</div>
        <div className="text-xs text-white/35 tracking-widest">Welcome back</div>
      </div>

      <SignInForm />

      <p className="text-center text-xs text-white/35 mt-6">
        Don&apos;t have an account?{' '}
        <Link href="/sign-up" className="text-gold hover:text-gold-light transition-colors">
          Sign up
        </Link>
      </p>
    </div>
  )
}
