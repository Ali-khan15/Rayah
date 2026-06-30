'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Search,
  MapPin,
  Phone,
  Globe,
  MessageCircle,
  CheckCircle,
  Star,
  Briefcase,
  ShoppingCart,
  Home,
  Shirt,
  Stethoscope,
  Scale,
  Utensils,
  Code,
  DollarSign,
} from 'lucide-react'
import { businesses } from '@/lib/data'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { BusinessCategory } from '@/types'

const categoryFilters = ['All', 'Grocery', 'Real Estate', 'Clothing', 'Doctor', 'Lawyer', 'Restaurant', 'Tech', 'Finance']

const catMap: Record<string, BusinessCategory> = {
  Grocery: 'GROCERY',
  'Real Estate': 'REAL_ESTATE',
  Clothing: 'CLOTHING',
  Doctor: 'DOCTOR',
  Lawyer: 'LAWYER',
  Restaurant: 'RESTAURANT',
  Tech: 'TECH',
  Finance: 'FINANCE',
}

const catIcon: Record<BusinessCategory, React.ElementType> = {
  GROCERY: ShoppingCart,
  REAL_ESTATE: Home,
  CLOTHING: Shirt,
  DOCTOR: Stethoscope,
  LAWYER: Scale,
  RESTAURANT: Utensils,
  TECH: Code,
  FINANCE: DollarSign,
  OTHER: Briefcase,
}

const catLabel: Record<BusinessCategory, string> = {
  GROCERY: 'Grocery',
  REAL_ESTATE: 'Real Estate',
  CLOTHING: 'Clothing',
  DOCTOR: 'Doctor',
  LAWYER: 'Lawyer',
  RESTAURANT: 'Restaurant',
  TECH: 'Tech',
  FINANCE: 'Finance',
  OTHER: 'Other',
}

export default function BusinessesPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = businesses.filter((b) => {
    const matchSearch =
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.description.toLowerCase().includes(search.toLowerCase()) ||
      b.city.toLowerCase().includes(search.toLowerCase())
    const matchCat = category === 'All' || b.category === catMap[category]
    return matchSearch && matchCat
  })

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="text-xs text-gold tracking-widest uppercase mb-2">Directory</div>
        <h1 className="text-4xl font-bold text-white mb-2">Shia-Owned Businesses</h1>
        <p className="text-white/45 text-sm">
          Support our community — discover and connect with Shia-owned businesses across Toronto
        </p>
      </div>

      {/* List your business CTA */}
      <div className="mb-8 p-5 rounded-2xl border border-gold/20 bg-gold/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-white mb-0.5">Own a business?</div>
          <div className="text-xs text-white/50">List your business and reach thousands of Shia community members</div>
        </div>
        <Link href="/list/business">
          <Button variant="primary" size="sm" className="flex-shrink-0">
            List Your Business
          </Button>
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input
          type="text"
          placeholder="Search businesses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-card border border-white/8 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-gold/40 transition-all"
        />
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categoryFilters.map((f) => (
          <button
            key={f}
            onClick={() => setCategory(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
              category === f
                ? 'bg-gold text-black border-gold'
                : 'border-white/10 text-white/50 hover:text-white hover:border-white/20'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="text-xs text-white/30 mb-5">
        {filtered.length} {filtered.length === 1 ? 'business' : 'businesses'} found
      </div>

      {/* Business cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <Briefcase className="w-12 h-12 text-white/10 mx-auto mb-4" />
          <p className="text-white/40">No businesses found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((biz, i) => {
            const Icon = catIcon[biz.category]
            return (
              <motion.div
                key={biz.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-white/8 bg-card hover:border-gold/20 transition-all group p-5"
              >
                {/* Logo placeholder + name */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/8 border border-gold/15 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-semibold text-white text-sm group-hover:text-gold transition-colors truncate">
                        {biz.name}
                      </h3>
                      {biz.isVerified && (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="ghost">{catLabel[biz.category]}</Badge>
                      {biz.isFeatured && <Badge variant="gold">Featured</Badge>}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-white/50 leading-relaxed mb-4 line-clamp-2">
                  {biz.description}
                </p>

                {/* Meta */}
                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <MapPin className="w-3 h-3 flex-shrink-0" />
                    {biz.address}, {biz.city}
                  </div>
                  {biz.phone && (
                    <div className="flex items-center gap-2 text-xs text-white/40">
                      <Phone className="w-3 h-3 flex-shrink-0" />
                      {biz.phone}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  {biz.phone && (
                    <a href={`tel:${biz.phone}`} className="flex-1">
                      <Button variant="outline" size="sm" fullWidth>
                        <Phone className="w-3 h-3" /> Call
                      </Button>
                    </a>
                  )}
                  {biz.whatsapp && (
                    <a href={`https://wa.me/${biz.whatsapp}`} target="_blank" rel="noopener noreferrer">
                      <Button variant="ghost" size="sm" className="border border-white/8">
                        <MessageCircle className="w-3.5 h-3.5" />
                      </Button>
                    </a>
                  )}
                  {biz.website && (
                    <a href={biz.website} target="_blank" rel="noopener noreferrer">
                      <Button variant="ghost" size="sm" className="border border-white/8">
                        <Globe className="w-3.5 h-3.5" />
                      </Button>
                    </a>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
