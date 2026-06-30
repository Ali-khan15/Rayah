import type { Metadata } from 'next'
import Link from 'next/link'
import { SignUpForm } from './sign-up-form'

export const metadata: Metadata = { title: 'Sign Up' }

export default function SignUpPage() {
  return (
    <div className="rounded-2xl border border-white/8 bg-[#121110] p-8">
      <div className="text-center mb-8">
        <div className="text-xl font-bold tracking-[0.18em] text-gold uppercase mb-1">Shia Connect</div>
        <div className="text-xs text-white/35 tracking-widest">Create your account</div>
      </div>

      <SignUpForm />

      <p className="text-center text-xs text-white/35 mt-6">
        Already have an account?{' '}
        <Link href="/sign-in" className="text-gold hover:text-gold-light transition-colors">
          Sign in
        </Link>
      </p>

      <p className="text-center text-[10px] text-white/20 mt-4 leading-relaxed">
        By creating an account, you agree to our{' '}
        <Link href="/terms" className="text-white/35 hover:text-white/60 transition-colors underline underline-offset-2">
          Terms of Service
        </Link>{' '}
        and{' '}
        <Link href="/privacy" className="text-white/35 hover:text-white/60 transition-colors underline underline-offset-2">
          Privacy Policy
        </Link>
      </p>
    </div>
  )
}
