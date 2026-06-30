'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, GraduationCap, Calendar, MapPin } from 'lucide-react'
import { scholars } from '@/lib/data'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function ScholarsPage() {
  const [search, setSearch] = useState('')

  const filtered = scholars.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.specialty.toLowerCase().includes(search.toLowerCase()) ||
      s.city.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="text-xs text-gold tracking-widest uppercase mb-2">Scholars</div>
        <h1 className="text-4xl font-bold text-white mb-2">Visiting Scholars</h1>
        <p className="text-white/45 text-sm">
          Discover Islamic scholars and their upcoming programs in Toronto
        </p>
      </div>

      {/* Currently visiting indicator */}
      <div className="flex items-center gap-2 mb-6 p-3 rounded-xl bg-emerald-500/8 border border-emerald-500/20">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-xs text-emerald-300 font-medium">
          {scholars.filter(s => s.city.includes('Visiting')).length} scholars currently visiting Toronto
        </span>
      </div>

      {/* Search */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input
          type="text"
          placeholder="Search scholars, specialties..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-card border border-white/8 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-gold/40 transition-all"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <GraduationCap className="w-12 h-12 text-white/10 mx-auto mb-4" />
          <p className="text-white/40">No scholars found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((scholar, i) => (
            <motion.div
              key={scholar.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-white/8 bg-card hover:border-gold/20 transition-all group p-6"
            >
              {/* Avatar placeholder */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/20 flex items-center justify-center mb-4">
                <GraduationCap className="w-7 h-7 text-gold" />
              </div>

              <h3 className="font-semibold text-white text-base mb-1 group-hover:text-gold transition-colors">
                {scholar.name}
              </h3>
              <p className="text-xs text-gold/70 font-medium mb-3">{scholar.specialty}</p>

              <p className="text-xs text-white/50 leading-relaxed mb-4 line-clamp-3">
                {scholar.bio}
              </p>

              <div className="space-y-1.5 mb-4">
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <MapPin className="w-3 h-3 flex-shrink-0" />
                  {scholar.city}
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <Calendar className="w-3 h-3 flex-shrink-0" />
                  {scholar.upcomingEvents} upcoming programs
                </div>
              </div>

              <div className="flex items-center gap-2">
                {scholar.city.includes('Visiting') && (
                  <Badge variant="green">Visiting</Badge>
                )}
                <Badge variant="ghost">{scholar.upcomingEvents} Events</Badge>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
