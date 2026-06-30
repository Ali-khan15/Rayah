'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, Building2 } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-[520px] flex flex-col justify-end overflow-hidden rounded-2xl">
      {/* Background — atmospheric dark mosque silhouette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0b08] via-[#0f0d0a] to-[#0a0908]" />

      {/* Decorative geometric mosque silhouette */}
      <div className="absolute inset-0 flex items-end justify-center pointer-events-none select-none">
        <svg viewBox="0 0 800 320" className="w-full h-64 opacity-[0.12]" preserveAspectRatio="xMidYMax meet">
          <ellipse cx="400" cy="180" rx="90" ry="90" fill="#C9A84C" />
          <rect x="350" y="180" width="100" height="140" fill="#C9A84C" />
          <rect x="200" y="80" width="30" height="240" fill="#C9A84C" />
          <ellipse cx="215" cy="80" rx="20" ry="30" fill="#C9A84C" />
          <rect x="570" y="80" width="30" height="240" fill="#C9A84C" />
          <ellipse cx="585" cy="80" rx="20" ry="30" fill="#C9A84C" />
          <rect x="310" y="250" width="180" height="70" fill="#C9A84C" />
        </svg>
      </div>

      {/* Gold gradient overlay from bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-[#0a0908]/60 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_80%,rgba(201,168,76,0.06),transparent)]" />

      {/* Content */}
      <div className="relative z-10 px-7 pb-7 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-5"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[11px] font-semibold tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            Toronto, Canada
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.08 }}
          className="text-4xl sm:text-5xl font-bold leading-[1.08] tracking-tight mb-5"
        >
          <span className="text-white block">One Community.</span>
          <span className="text-gold block">Unlimited Connection.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }}
          className="text-white/55 text-sm leading-relaxed max-w-sm mb-7"
        >
          Discover events, mosques, niyaz, scholars, and businesses serving Toronto&apos;s Shia Muslim community — all in one place.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-3"
        >
          <Link
            href="/events"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-all shadow-[0_3px_16px_rgba(201,168,76,0.35)]"
          >
            <Calendar className="w-4 h-4" />
            Explore Events
          </Link>
          <Link
            href="/centers"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/12 text-white text-sm font-medium hover:bg-white/10 hover:border-white/20 transition-all"
          >
            <Building2 className="w-4 h-4 text-gold" />
            Find Centers
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
