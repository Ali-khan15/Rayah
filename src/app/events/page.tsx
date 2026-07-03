'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Search,
  Calendar,
  Clock,
  MapPin,
  User,
} from 'lucide-react'
import { events } from '@/lib/data'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatTime } from '@/lib/utils'

const typeFilters = ['All', 'Majlis', 'Lecture', 'Program', 'Youth', 'Ladies']
const badgeMap: Record<string, 'purple' | 'green' | 'blue' | 'yellow' | 'red'> = {
  MAJLIS: 'purple',
  LECTURE: 'blue',
  PROGRAM: 'green',
  YOUTH: 'yellow',
  LADIES: 'red',
}

export default function EventsPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filtered = events.filter((e) => {
    const matchSearch =
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.center.toLowerCase().includes(search.toLowerCase()) ||
      (e.speaker ?? '').toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || e.type === filter.toUpperCase()
    return matchSearch && matchFilter
  })

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page header */}
      <div className="mb-10">
        <div className="text-xs text-gold tracking-widest uppercase mb-2">Discover</div>
        <h1 className="text-4xl font-bold text-white mb-2">Events & Majalis</h1>
        <p className="text-white/45 text-sm">
          Find upcoming majalis, lectures, and programs across Toronto
        </p>
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            placeholder="Search events, speakers, centres..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-card border border-white/8 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
          />
        </div>
      </div>

      {/* Type filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {typeFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
              filter === f
                ? 'bg-gold text-black border-gold'
                : 'border-white/10 text-white/50 hover:text-white hover:border-white/20'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Tonight indicator */}
      <div className="flex items-center gap-2 mb-5">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="text-xs text-white/50">
          <span className="text-white font-medium">{events.filter(e => e.isTonight).length}</span> events happening tonight
        </span>
      </div>

      {/* Events grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <Calendar className="w-12 h-12 text-white/10 mx-auto mb-4" />
          <p className="text-white/40">No events found. Try adjusting your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-white/8 bg-card hover:border-gold/20 transition-all group overflow-hidden"
            >
              {/* Color bar */}
              <div className={`h-1 w-full ${
                event.badgeColor === 'purple' ? 'bg-purple-500' :
                event.badgeColor === 'blue' ? 'bg-blue-500' :
                event.badgeColor === 'green' ? 'bg-emerald-500' :
                event.badgeColor === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'
              }`} />

              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant={badgeMap[event.type]}>{event.type}</Badge>
                    {(event as { audience?: string }).audience && (
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        (event as { audience?: string }).audience === 'Gents'
                          ? 'bg-blue-500/10 border-blue-500/25 text-blue-300'
                          : (event as { audience?: string }).audience === 'Ladies'
                          ? 'bg-pink-500/10 border-pink-500/25 text-pink-300'
                          : 'bg-gold/10 border-gold/20 text-gold'
                      }`}>
                        {(event as { audience?: string }).audience}
                      </span>
                    )}
                  </div>
                  {event.isTonight && (
                    <span className="flex items-center gap-1 text-[10px] text-red-300 flex-shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                      Tonight
                    </span>
                  )}
                </div>

                <h3 className="font-semibold text-white text-sm mb-3 leading-snug group-hover:text-gold transition-colors">
                  {event.title}
                </h3>

                <div className="space-y-1.5 mb-4">
                  {event.speaker && (
                    <div className="flex items-center gap-2 text-xs text-white/50">
                      <User className="w-3 h-3 flex-shrink-0" />
                      {event.speaker}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-xs text-white/50">
                    <MapPin className="w-3 h-3 flex-shrink-0" />
                    {event.center} · {event.location}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/50">
                    <Clock className="w-3 h-3 flex-shrink-0" />
                    {formatTime(event.time)} · {event.language}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link href={`/events/${event.id}`} className="flex-1">
                    <Button variant="outline" size="sm" fullWidth>
                      View Details
                    </Button>
                  </Link>
                  <button className="p-2 rounded-lg border border-white/8 text-white/40 hover:text-gold hover:border-gold/30 transition-all">
                    <MapPin className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
