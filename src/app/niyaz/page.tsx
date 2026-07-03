'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, Phone, MapPin, CheckCircle, UtensilsCrossed, Truck, Package } from 'lucide-react'
import Image from 'next/image'
import { niyazProviders } from '@/lib/data'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const typeFilters = ['All', 'Home-Based', 'Restaurant', 'Catering']

export default function NiyazPage() {
  const [search, setSearch] = useState('')
  const [type, setType] = useState('All')

  const filtered = niyazProviders.filter((n) => {
    const matchSearch =
      n.name.toLowerCase().includes(search.toLowerCase()) ||
      n.description.toLowerCase().includes(search.toLowerCase()) ||
      n.serviceArea.toLowerCase().includes(search.toLowerCase())
    const matchType =
      type === 'All' ||
      (type === 'Restaurant' && n.type === 'RESTAURANT') ||
      (type === 'Home-Based' && n.type === 'HOME')
    return matchSearch && matchType
  })

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="text-xs text-gold tracking-widest uppercase mb-2">Community</div>
        <h1 className="text-4xl font-bold text-white mb-2">Niyaz / Caterers</h1>
        <p className="text-white/45 text-sm">
          Find home-based niyaz, restaurants, and catering services for your majalis and gatherings
        </p>
      </div>

      {/* List your niyaz CTA */}
      <div className="mb-8 p-5 rounded-2xl border border-gold/20 bg-gold/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-white mb-0.5">Provide niyaz or catering?</div>
          <div className="text-xs text-white/50">List your service and connect with families in your area</div>
        </div>
        <Link href="/list/niyaz">
          <Button variant="primary" size="sm" className="flex-shrink-0">
            List Your Niyaz
          </Button>
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input
          type="text"
          placeholder="Search niyaz providers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-card border border-white/8 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-gold/40 transition-all"
        />
      </div>

      {/* Type filters */}
      <div className="flex gap-2 mb-8">
        {typeFilters.map((f) => (
          <button
            key={f}
            onClick={() => setType(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
              type === f
                ? 'bg-gold text-black border-gold'
                : 'border-white/10 text-white/50 hover:text-white hover:border-white/20'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <UtensilsCrossed className="w-12 h-12 text-white/10 mx-auto mb-4" />
          <p className="text-white/40">No niyaz providers found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((niyaz, i) => (
            <motion.div
              key={niyaz.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="rounded-2xl border border-white/8 bg-card hover:border-gold/20 transition-all group p-5"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gold/8 border border-gold/15 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {(niyaz as { images?: string[] }).images?.[0] ? (
                    <Image
                      src={(niyaz as { images?: string[] }).images![0]}
                      alt={niyaz.name}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UtensilsCrossed className="w-5 h-5 text-gold" />
                  )}
                </div>
                <div className="flex gap-1.5 flex-wrap justify-end">
                  <Badge variant={niyaz.type === 'RESTAURANT' ? 'blue' : 'green'}>
                    {niyaz.type === 'RESTAURANT' ? 'Restaurant' : 'Home-Based'}
                  </Badge>
                  {niyaz.isVerified && (
                    <Badge variant="gold">
                      <CheckCircle className="w-2.5 h-2.5" /> Verified
                    </Badge>
                  )}
                </div>
              </div>

              <h3 className="font-semibold text-white text-sm mb-2 group-hover:text-gold transition-colors">
                {niyaz.name}
              </h3>
              <p className="text-xs text-white/50 leading-relaxed mb-4 line-clamp-2">
                {niyaz.description}
              </p>

              {/* Categories */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {niyaz.categories.map((cat) => (
                  <span key={cat} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/40 border border-white/8">
                    {cat}
                  </span>
                ))}
              </div>

              {/* Meta */}
              <div className="space-y-1.5 mb-4">
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <MapPin className="w-3 h-3 flex-shrink-0" />
                  {niyaz.serviceArea}
                </div>
                <div className="flex items-center gap-3 text-xs text-white/40">
                  {niyaz.pickup && (
                    <span className="flex items-center gap-1">
                      <Package className="w-3 h-3" /> Pickup
                    </span>
                  )}
                  {niyaz.delivery && (
                    <span className="flex items-center gap-1">
                      <Truck className="w-3 h-3" /> Delivery
                    </span>
                  )}
                </div>
              </div>

              <a href={`tel:${niyaz.phone}`}>
                <Button variant="outline" size="sm" fullWidth>
                  <Phone className="w-3 h-3" />
                  {niyaz.phone}
                </Button>
              </a>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
