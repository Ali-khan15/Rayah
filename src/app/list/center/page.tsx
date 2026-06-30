import type { Metadata } from 'next'
import { CenterListingForm } from './center-listing-form'

export const metadata: Metadata = {
  title: 'List Your Mosque or Center | Shia Connect',
  description: 'Register your mosque, imambargah, or community center on Shia Connect.',
}

export default function CenterListPage() {
  return (
    <div className="max-w-[640px] mx-auto px-4 sm:px-6 py-14">
      <div className="mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[11px] font-semibold tracking-widest uppercase mb-4">
          Mosque / Center
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
          List Your Mosque or Center
        </h1>
        <p className="text-white/45 text-sm leading-relaxed">
          Help community members find your mosque, imambargah, or husainiya. Get your prayer times, programs, and events in front of thousands.
        </p>
      </div>
      <CenterListingForm />
    </div>
  )
}
