import { getMyListings } from '@/actions/listings'
import { getMyEvents } from '@/actions/events'
import { getUser } from '@/actions/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Building2, Calendar, Plus, CheckCircle, Clock, XCircle } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'My Listings | Shia Connect' }

const STATUS_CONFIG = {
  approved: { label: 'Live', icon: CheckCircle, color: 'text-emerald-400' },
  pending: { label: 'Pending Review', icon: Clock, color: 'text-yellow-400' },
  rejected: { label: 'Rejected', icon: XCircle, color: 'text-red-400' },
  suspended: { label: 'Suspended', icon: XCircle, color: 'text-orange-400' },
}

export default async function MyListingsPage() {
  const user = await getUser()
  if (!user) redirect('/sign-in')

  const [listings, events] = await Promise.all([getMyListings(), getMyEvents()])
  const total = listings.length + events.length

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">My Listings</h1>
          <p className="text-sm text-white/40 mt-1">{total} item{total !== 1 ? 's' : ''}</p>
        </div>
        <Link href="/list" className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gold text-black text-xs font-semibold hover:bg-gold-light transition-colors">
          <Plus className="w-3.5 h-3.5" /> Add Listing
        </Link>
      </div>

      {total === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 p-16 text-center">
          <Building2 className="w-8 h-8 text-white/15 mx-auto mb-3" />
          <p className="text-white/30 text-sm mb-4">No listings yet</p>
          <Link href="/list" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors">
            <Plus className="w-4 h-4" /> Create Your First Listing
          </Link>
        </div>
      ) : (
        <div className="space-y-6">

          {/* Business / Niyaz listings */}
          {listings.length > 0 && (
            <div className="space-y-3">
              <p className="text-[10px] font-bold tracking-widest text-white/25 uppercase">Businesses & Niyaz</p>
              {listings.map(listing => {
                const cfg = STATUS_CONFIG[listing.status] ?? STATUS_CONFIG.pending
                const Icon = cfg.icon
                return (
                  <div key={listing.id} className="rounded-2xl border border-white/8 bg-[#141414] p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center flex-shrink-0">
                          <Building2 className="w-5 h-5 text-white/30" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-white">{listing.name}</h3>
                          <p className="text-xs text-white/35 mt-0.5">{listing.city} · <span className="capitalize">{listing.type}</span></p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className={`inline-flex items-center gap-1 text-[10px] font-semibold ${cfg.color}`}>
                              <Icon className="w-3 h-3" />{cfg.label}
                            </span>
                            <span className="text-[10px] text-white/25 capitalize">{listing.plan} Plan</span>
                            {listing.is_featured && (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-gold/15 text-gold border border-gold/20">FEATURED</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-lg font-bold text-white">{listing.view_count}</div>
                        <div className="text-[10px] text-white/30">views</div>
                      </div>
                    </div>
                    {listing.status === 'rejected' && (
                      <div className="mt-3 px-3 py-2 rounded-lg bg-red-500/8 border border-red-500/15 text-xs text-red-400">
                        Your listing was rejected. Please update it and resubmit.
                      </div>
                    )}
                    {listing.status === 'pending' && (
                      <div className="mt-3 px-3 py-2 rounded-lg bg-yellow-400/8 border border-yellow-400/15 text-xs text-yellow-400/80">
                        Under review — we&apos;ll notify you within 48 hours.
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* Events */}
          {events.length > 0 && (
            <div className="space-y-3">
              <p className="text-[10px] font-bold tracking-widest text-white/25 uppercase">Events</p>
              {events.map(event => {
                const cfg = STATUS_CONFIG[event.status as keyof typeof STATUS_CONFIG] ?? STATUS_CONFIG.pending
                const Icon = cfg.icon
                return (
                  <div key={event.id} className="rounded-2xl border border-white/8 bg-[#141414] p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5 text-white/30" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-white truncate">{event.title}</h3>
                        <p className="text-xs text-white/35 mt-0.5">
                          {event.city} · {event.date} at {event.time}
                          {(event as { audience?: string }).audience && (
                            <span className="ml-2 text-white/40">· {(event as { audience?: string }).audience}</span>
                          )}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`inline-flex items-center gap-1 text-[10px] font-semibold ${cfg.color}`}>
                            <Icon className="w-3 h-3" />{cfg.label}
                          </span>
                          {event.type && (
                            <span className="text-[10px] text-white/25">{event.type}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    {event.status === 'pending' && (
                      <div className="mt-3 px-3 py-2 rounded-lg bg-yellow-400/8 border border-yellow-400/15 text-xs text-yellow-400/80">
                        Under review — we&apos;ll notify you within 24 hours.
                      </div>
                    )}
                    {event.status === 'rejected' && (
                      <div className="mt-3 px-3 py-2 rounded-lg bg-red-500/8 border border-red-500/15 text-xs text-red-400">
                        Your event was rejected. Please review and resubmit.
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

        </div>
      )}
    </div>
  )
}
