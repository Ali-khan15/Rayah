import { getPendingListings } from '@/actions/admin'
import { Clock, Building2, UtensilsCrossed, Building, GraduationCap } from 'lucide-react'
import { ApproveButton, RejectButton } from './pending-actions'
import type { Listing } from '@/types/database'

const TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  business: Building2,
  niyaz: UtensilsCrossed,
  center: Building,
  mosque: Building,
  scholar: GraduationCap,
  event: Clock,
}

const TYPE_COLORS: Record<string, string> = {
  business: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  niyaz: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  center: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  mosque: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  scholar: 'text-gold bg-gold/10 border-gold/20',
  event: 'text-green-400 bg-green-400/10 border-green-400/20',
}

type ListingWithProfile = Listing & {
  profiles: { full_name: string | null; email: string } | null
}

export default async function PendingPage() {
  const listings = await getPendingListings() as ListingWithProfile[]

  if (listings.length === 0) {
    return (
      <div className="max-w-[900px]">
        <h1 className="text-2xl font-bold text-white mb-1">Pending Review</h1>
        <p className="text-white/40 text-sm mb-8">Listings submitted by users that need review</p>
        <div className="flex flex-col items-center gap-3 py-20 text-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <Clock className="w-7 h-7 text-emerald-400" />
          </div>
          <p className="text-white font-semibold">All caught up!</p>
          <p className="text-sm text-white/35">No listings pending review right now.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-[900px] space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Pending Review</h1>
        <p className="text-white/40 text-sm">{listings.length} listing{listings.length !== 1 ? 's' : ''} awaiting review</p>
      </div>

      <div className="space-y-3">
        {listings.map(listing => {
          const Icon = TYPE_ICONS[listing.type] ?? Building2
          const colorClass = TYPE_COLORS[listing.type] ?? TYPE_COLORS.business

          return (
            <div key={listing.id} className="rounded-2xl border border-white/8 bg-[#141414] p-5">
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="text-sm font-bold text-white">{listing.name}</h3>
                      <p className="text-xs text-white/35 mt-0.5">
                        {listing.city}, {listing.province}
                        {listing.category && ` · ${listing.category}`}
                      </p>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${colorClass} capitalize flex-shrink-0`}>
                      {listing.type}
                    </span>
                  </div>

                  <p className="text-xs text-white/45 leading-relaxed mb-3 line-clamp-2">
                    {listing.description}
                  </p>

                  <div className="flex flex-wrap gap-3 items-center text-[11px] text-white/30 mb-4">
                    <span>Submitted by: <span className="text-white/50">{listing.profiles?.full_name || listing.profiles?.email || 'Unknown'}</span></span>
                    <span>Plan: <span className="text-gold capitalize">{listing.plan}</span></span>
                    <span>Submitted: <span className="text-white/50">{new Date(listing.created_at).toLocaleDateString('en-CA')}</span></span>
                    {listing.phone && <span>Phone: <span className="text-white/50">{listing.phone}</span></span>}
                    {listing.website && (
                      <a href={listing.website} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-light transition-colors">
                        Visit website →
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <ApproveButton id={listing.id} />
                    <RejectButton id={listing.id} />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
