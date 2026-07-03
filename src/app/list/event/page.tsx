import type { Metadata } from 'next'
import { EventListingForm } from './event-listing-form'

export const metadata: Metadata = {
  title: 'Submit an Event — Shia Connect',
  description: 'Submit a majlis, lecture, or community program to Shia Connect and reach thousands of community members in your city.',
}

export default function ListEventPage() {
  return (
    <div className="max-w-[640px] mx-auto px-4 sm:px-6 py-14">
      <div className="mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[11px] font-semibold tracking-widest uppercase mb-4">
          Submit Event
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
          List Your Event
        </h1>
        <p className="text-white/45 text-sm leading-relaxed">
          Share your majlis, lecture, or community program with thousands of Shia Muslims in your city. All events are reviewed before publishing.
        </p>
      </div>
      <EventListingForm />
    </div>
  )
}
