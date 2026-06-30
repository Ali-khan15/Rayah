import type { Metadata } from 'next'
import { ScholarListingForm } from './scholar-listing-form'

export const metadata: Metadata = {
  title: 'List as a Scholar | Shia Connect',
  description: 'Create your scholar profile on Shia Connect and reach the community.',
}

export default function ScholarListPage() {
  return (
    <div className="max-w-[640px] mx-auto px-4 sm:px-6 py-14">
      <div className="mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[11px] font-semibold tracking-widest uppercase mb-4">
          Scholar / Speaker
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
          List Your Scholar Profile
        </h1>
        <p className="text-white/45 text-sm leading-relaxed">
          Share your programs, lectures, and specializations with the community. Mosques and centers can discover and book you directly.
        </p>
      </div>
      <ScholarListingForm />
    </div>
  )
}
