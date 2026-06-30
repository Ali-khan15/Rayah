'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Moon, ChevronRight } from 'lucide-react'

const hijriData = {
  day: 4,
  month: 'Muharram',
  year: 1448,
  monthArabic: 'مُحَرَّم',
  gregorian: 'Monday, June 30, 2026',
  significance: 'Month of Muharram — Days of Remembrance',
}

export function IslamicCalendar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-gold/15 bg-card overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/6 bg-gold/[0.04]">
        <Moon className="w-4 h-4 text-gold" />
        <span className="text-sm font-semibold text-gold">Islamic Calendar</span>
      </div>

      {/* Calendar display */}
      <div className="p-5 text-center">
        <div className="text-xs text-white/35 tracking-widest uppercase mb-2">{hijriData.month}</div>
        <div className="text-7xl font-bold text-white leading-none mb-2">{hijriData.day}</div>
        <div className="text-2xl font-light text-gold/70 mb-1" dir="rtl">
          {hijriData.monthArabic}
        </div>
        <div className="text-base font-medium text-white/80 mb-1">{hijriData.year} AH</div>
        <div className="text-xs text-white/35 mb-4">{hijriData.gregorian}</div>

        <div className="px-3 py-2 rounded-lg bg-gold/8 border border-gold/15">
          <p className="text-xs text-gold/80 leading-relaxed">{hijriData.significance}</p>
        </div>
      </div>

      <div className="px-4 pb-4">
        <Link href="/calendar">
          <button className="w-full py-2 rounded-xl border border-white/8 text-xs text-white/50 hover:text-gold hover:border-gold/25 transition-all flex items-center justify-center gap-1">
            View Full Calendar
            <ChevronRight className="w-3 h-3" />
          </button>
        </Link>
      </div>
    </motion.div>
  )
}
