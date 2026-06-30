'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Clock, MapPin, User, ArrowRight, ChevronRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { events } from '@/lib/data'
import { formatTime } from '@/lib/utils'

const badgeVariantMap = {
  purple: 'purple',
  green: 'green',
  blue: 'blue',
  yellow: 'yellow',
  red: 'red',
} as const

const typeLabel: Record<string, string> = {
  MAJLIS: 'Majlis Tonight',
  LECTURE: 'Lecture',
  PROGRAM: 'Program',
  YOUTH: 'Youth Event',
  LADIES: 'Ladies Program',
}

const cardGradients = [
  'from-purple-900/80 via-purple-900/40 to-transparent',
  'from-blue-900/80 via-blue-900/40 to-transparent',
  'from-emerald-900/80 via-emerald-900/40 to-transparent',
  'from-amber-900/80 via-amber-900/40 to-transparent',
  'from-rose-900/80 via-rose-900/40 to-transparent',
  'from-indigo-900/80 via-indigo-900/40 to-transparent',
]

export function Highlights() {
  return (
    <section className="py-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-7">
          <div>
            <h2 className="text-2xl font-bold text-white">Today&apos;s Highlights</h2>
            <p className="text-sm text-white/40 mt-1">Live events happening in Toronto tonight</p>
          </div>
          <Link href="/events" className="hidden sm:flex items-center gap-1 text-sm text-gold hover:text-gold-light transition-colors">
            View All Events
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Horizontal scroll cards */}
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="flex-none w-72 sm:w-80 rounded-2xl overflow-hidden border border-white/8 bg-card group cursor-pointer"
            >
              {/* Card image area */}
              <div className={`relative h-44 bg-gradient-to-br ${cardGradients[i % cardGradients.length]} bg-[#1a1a1a]`}>
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)',
                    backgroundSize: '24px 24px',
                  }}
                />
                {/* Badge */}
                <div className="absolute top-3 left-3">
                  <Badge variant={badgeVariantMap[event.badgeColor]}>
                    {typeLabel[event.type]}
                  </Badge>
                </div>
                {/* Tonight badge */}
                {event.isTonight && (
                  <div className="absolute top-3 right-3">
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/20 border border-red-500/30 text-red-300 text-[10px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                      LIVE TONIGHT
                    </span>
                  </div>
                )}
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              </div>

              {/* Card body */}
              <div className="p-4">
                <h3 className="font-semibold text-white text-sm leading-snug mb-2 group-hover:text-gold transition-colors line-clamp-2">
                  {event.title}
                </h3>

                {event.speaker && (
                  <div className="flex items-center gap-1.5 text-xs text-white/50 mb-1.5">
                    <User className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">{event.speaker}</span>
                  </div>
                )}

                <div className="flex items-center gap-1.5 text-xs text-white/50 mb-1.5">
                  <MapPin className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">{event.center}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-white/50 mb-4">
                  <Clock className="w-3 h-3 flex-shrink-0" />
                  {formatTime(event.time)} · {event.language}
                </div>

                <Link href={`/events/${event.id}`}>
                  <Button variant="outline" size="sm" fullWidth>
                    View Details
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 sm:hidden">
          <Link href="/events">
            <Button variant="ghost" size="sm" className="w-full border border-white/8">
              View All Events <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
