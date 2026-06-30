import type { Metadata } from 'next'
import Link from 'next/link'
import { Building2, Eye, TrendingUp, Plus, ArrowRight, CheckCircle, Clock } from 'lucide-react'

export const metadata: Metadata = { title: 'Dashboard | Shia Connect' }

const stats = [
  { label: 'Active Listings', value: 2, icon: Building2, trend: null },
  { label: 'Total Views', value: '1,284', icon: Eye, trend: '+12%' },
  { label: 'Profile Clicks', value: 87, icon: TrendingUp, trend: '+5%' },
]

const listings = [
  { id: '1', name: 'Al-Mustafa Halal Market', status: 'live', plan: 'Premium', views: 842 },
  { id: '2', name: 'Karimi Real Estate Group', status: 'pending', plan: 'Standard', views: 0 },
]

export default function DashboardPage() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Overview</h1>
        <p className="text-sm text-white/40 mt-1">Welcome back, Bilal</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(stat => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="rounded-2xl border border-white/8 bg-[#141414] p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-gold/8 border border-gold/15 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-gold" />
                </div>
                {stat.trend && (
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">
                    {stat.trend}
                  </span>
                )}
              </div>
              <div className="text-3xl font-bold text-white mb-0.5">{stat.value}</div>
              <div className="text-xs text-white/35">{stat.label}</div>
            </div>
          )
        })}
      </div>

      {/* Listings */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-white">My Listings</h2>
          <Link
            href="/list"
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold text-black text-xs font-semibold hover:bg-gold-light transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Add Listing
          </Link>
        </div>

        <div className="space-y-3">
          {listings.map(listing => (
            <div key={listing.id} className="flex items-center justify-between p-4 rounded-2xl border border-white/8 bg-[#141414]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-white/30" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{listing.name}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold ${
                      listing.status === 'live' ? 'text-emerald-400' : 'text-yellow-400'
                    }`}>
                      {listing.status === 'live' ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {listing.status === 'live' ? 'Live' : 'Pending Review'}
                    </span>
                    <span className="text-[10px] text-white/25">{listing.plan} Plan</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {listing.views > 0 && (
                  <div className="text-right">
                    <div className="text-sm font-bold text-white">{listing.views}</div>
                    <div className="text-[10px] text-white/30">views</div>
                  </div>
                )}
                <Link href={`/dashboard/listings/${listing.id}`}>
                  <ArrowRight className="w-4 h-4 text-white/20 hover:text-gold transition-colors" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Plan upgrade CTA */}
      <div className="rounded-2xl border border-gold/20 bg-gradient-to-r from-gold/[0.07] to-transparent p-6 flex items-center justify-between">
        <div>
          <div className="text-sm font-bold text-white mb-1">Upgrade to Premium</div>
          <p className="text-xs text-white/45">Get featured badge, homepage rotation, and priority placement.</p>
        </div>
        <Link href="/pricing" className="flex-shrink-0 px-5 py-2 rounded-full bg-gold text-black text-xs font-semibold hover:bg-gold-light transition-colors">
          View Plans
        </Link>
      </div>
    </div>
  )
}
