'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronRight, MapPin } from 'lucide-react'
import { todaySchedule } from '@/lib/data'

const typeColors: Record<string, string> = {
  MAJLIS:  'bg-purple-500',
  LECTURE: 'bg-blue-500',
  PROGRAM: 'bg-emerald-500',
  YOUTH:   'bg-yellow-500',
  LADIES:  'bg-pink-500',
}

export function SidebarSchedule() {
  return (
    <div className="rounded-2xl border border-white/8 bg-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/6">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-[pulse-dot_1.5s_ease-in-out_infinite]" />
          <span className="text-sm font-semibold text-white">Today in Toronto</span>
        </div>
        <span className="text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded-full">
          {todaySchedule.length} events
        </span>
      </div>

      {/* Schedule list */}
      <div className="divide-y divide-white/4">
        {todaySchedule.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="flex items-start gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors group cursor-pointer"
          >
            {/* Type dot */}
            <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${typeColors[item.type] || 'bg-gold'}`} />

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xs font-semibold text-gold tabular-nums">{item.time}</span>
              </div>
              <div className="text-xs font-medium text-white/85 truncate group-hover:text-white transition-colors">
                {item.title}
              </div>
              {item.speaker && (
                <div className="text-[11px] text-white/40 truncate mt-0.5">{item.speaker}</div>
              )}
              <div className="flex items-center gap-1 mt-0.5 text-[11px] text-white/30">
                <MapPin className="w-2.5 h-2.5 flex-shrink-0" />
                <span className="truncate">{item.location}</span>
              </div>
            </div>

            <ChevronRight className="w-3.5 h-3.5 text-white/20 group-hover:text-gold/60 transition-colors flex-shrink-0 mt-0.5" />
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-white/6">
        <Link href="/events" className="text-xs text-gold hover:text-gold-light transition-colors flex items-center gap-1">
          View All Events
          <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  )
}
