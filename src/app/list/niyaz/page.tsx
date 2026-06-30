import type { Metadata } from 'next'
import { NiyazListingForm } from './niyaz-listing-form'

export const metadata: Metadata = {
  title: 'List Your Niyaz Service | Shia Connect',
  description: 'Register your home-based niyaz, catering, or restaurant niyaz service on Shia Connect.',
}

export default function NiyazListPage() {
  return (
    <div className="max-w-[640px] mx-auto px-4 sm:px-6 py-14">
      <div className="mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[11px] font-semibold tracking-widest uppercase mb-4">
          Niyaz Provider
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
          List Your Niyaz Service
        </h1>
        <p className="text-white/45 text-sm leading-relaxed">
          Connect with community members who need niyaz catering for majalis, weddings, and other events.
        </p>
      </div>
      <NiyazListingForm />
    </div>
  )
}
