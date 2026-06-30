'use client'

import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'

export function QuranVerse() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-white/8 bg-card p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-4 h-4 text-gold" />
        <span className="text-xs font-semibold text-white/50 tracking-widest uppercase">Verse of the Day</span>
      </div>

      {/* Arabic */}
      <p
        dir="rtl"
        className="text-xl text-white/90 leading-[2] mb-4 font-light text-right"
        style={{ fontFamily: 'serif' }}
      >
        وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا
      </p>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-4" />

      {/* English */}
      <p className="text-sm text-white/60 leading-relaxed italic mb-3">
        &ldquo;And hold firmly to the rope of Allah all together and do not become divided.&rdquo;
      </p>

      <p className="text-xs text-gold/60 font-medium">Surah Al-Imran · 3:103</p>
    </motion.div>
  )
}
