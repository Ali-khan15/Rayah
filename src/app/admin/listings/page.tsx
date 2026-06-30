import { getAllListings } from '@/actions/admin'
import { Building2, UtensilsCrossed, Building, GraduationCap, Clock } from 'lucide-react'
import { ApproveButton, RejectButton, FeatureButton } from '../pending/pending-actions'
import Link from 'next/link'
import type { Listing } from '@/types/database'

const TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  business: Building2, niyaz: UtensilsCrossed,
  center: Building, mosque: Building,
  scholar: GraduationCap, event: Clock,
}

const STATUS_COLORS: Record<string, string> = {
  pending: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  approved: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  rejected: 'text-red-400 bg-red-400/10 border-red-400/20',
  suspended: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
}

type ListingWithProfile = Listing & {
  profiles: { full_name: string | null; email: string } | null
}

export default async function AllListingsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>
}) {
  const { status } = await searchParams
  const listings = await getAllListings(status) as ListingWithProfile[]

  const filters = [
    { label: 'All', href: '/admin/listings', active: !status },
    { label: 'Pending', href: '/admin/listings?status=pending', active: status === 'pending' },
    { label: 'Approved', href: '/admin/listings?status=approved', active: status === 'approved' },
    { label: 'Rejected', href: '/admin/listings?status=rejected', active: status === 'rejected' },
  ]

  return (
    <div className="max-w-[1000px] space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">All Listings</h1>
        <p className="text-white/40 text-sm">{listings.length} listing{listings.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="flex items-center gap-2">
        {filters.map(f => (
          <Link key={f.label} href={f.href}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              f.active
                ? 'bg-gold/10 border-gold/25 text-gold'
                : 'border-white/10 text-white/40 hover:text-white hover:border-white/20'
            }`}
          >
            {f.label}
          </Link>
        ))}
      </div>

      {listings.length === 0 ? (
        <div className="text-center py-16 text-white/30 text-sm">No listings found.</div>
      ) : (
        <div className="space-y-2">
          {listings.map(listing => {
            const Icon = TYPE_ICONS[listing.type] ?? Building2
            const statusColor = STATUS_COLORS[listing.status] ?? STATUS_COLORS.pending

            return (
              <div key={listing.id} className="rounded-xl border border-white/8 bg-[#141414] p-4 flex items-center gap-4">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-white/40" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-semibold text-white truncate">{listing.name}</span>
                    {listing.is_featured && (
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-gold/15 text-gold border border-gold/20">FEATURED</span>
                    )}
                  </div>
                  <p className="text-[11px] text-white/30">
                    {listing.city} · {listing.type} · {listing.profiles?.email ?? 'Unknown'} · {new Date(listing.created_at).toLocaleDateString('en-CA')}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusColor} capitalize`}>
                    {listing.status}
                  </span>
                  {listing.status === 'pending' && <ApproveButton id={listing.id} />}
                  {listing.status === 'pending' && <RejectButton id={listing.id} />}
                  {listing.status === 'approved' && (
                    <FeatureButton id={listing.id} isFeatured={listing.is_featured} />
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
