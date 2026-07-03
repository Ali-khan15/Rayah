'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, Building2 } from 'lucide-react'

interface HeroProps {
  cityLabel?: string
}

export function Hero({ cityLabel = 'Toronto' }: HeroProps) {
  const displayCity = cityLabel || 'Worldwide'

  return (
    <section className="relative min-h-[520px] flex flex-col justify-end overflow-hidden rounded-2xl">
      {/* Deep night sky background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07080f] via-[#0c0d14] to-[#0a0908]" />

      {/* Stars scattered across sky */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <svg viewBox="0 0 800 520" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Small twinkling stars */}
          {[
            [60, 40], [140, 25], [220, 55], [310, 18], [380, 45], [460, 22], [540, 38], [620, 15], [700, 48], [760, 30],
            [90, 80], [170, 70], [250, 90], [340, 65], [420, 85], [500, 72], [580, 88], [660, 62], [730, 78],
            [30, 120], [110, 105], [200, 130], [290, 110], [370, 125], [450, 108], [530, 128], [610, 102], [690, 118], [775, 95],
            [55, 160], [130, 145], [210, 168], [350, 150], [490, 165], [650, 142], [740, 158],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 1.5 : 0.8} fill="#C9A84C" opacity={0.25 + (i % 4) * 0.12} />
          ))}

          {/* Crescent moon — upper right */}
          <g transform="translate(660, 55)">
            <circle cx="0" cy="0" r="30" fill="#C9A84C" opacity="0.55" />
            <circle cx="12" cy="-6" r="26" fill="#07080f" opacity="1" />
            {/* Star next to moon */}
            <polygon points="48,0 50.5,7 58,7 52,11.5 54.5,18.5 48,14 41.5,18.5 44,11.5 38,7 45.5,7"
              fill="#C9A84C" opacity="0.55" />
          </g>

          {/* Mosque silhouette */}
          <g opacity="0.36">
            {/* Main dome */}
            <ellipse cx="400" cy="340" rx="88" ry="88" fill="#C9A84C" />
            <rect x="350" y="340" width="100" height="180" fill="#C9A84C" />
            {/* Dome tip finial */}
            <ellipse cx="400" cy="255" rx="8" ry="12" fill="#C9A84C" />
            <line x1="400" y1="243" x2="400" y2="228" stroke="#C9A84C" strokeWidth="3.5" />
            {/* Crescent on dome */}
            <circle cx="400" cy="220" r="9" fill="#C9A84C" />
            <circle cx="404" cy="217" r="7.5" fill="#0c0d14" />

            {/* Left tall minaret */}
            <rect x="188" y="110" width="26" height="410" fill="#C9A84C" />
            <ellipse cx="201" cy="110" rx="17" ry="26" fill="#C9A84C" />
            <ellipse cx="201" cy="86" rx="9" ry="14" fill="#C9A84C" />
            <ellipse cx="201" cy="73" rx="5" ry="8" fill="#C9A84C" />
            <line x1="201" y1="65" x2="201" y2="52" stroke="#C9A84C" strokeWidth="3" />
            <circle cx="201" cy="48" r="5" fill="#C9A84C" />
            <circle cx="203" cy="46" r="4" fill="#0c0d14" />
            {/* Minaret balcony */}
            <rect x="182" y="190" width="38" height="5" rx="2" fill="#C9A84C" />
            <rect x="182" y="270" width="38" height="5" rx="2" fill="#C9A84C" />

            {/* Right tall minaret */}
            <rect x="586" y="110" width="26" height="410" fill="#C9A84C" />
            <ellipse cx="599" cy="110" rx="17" ry="26" fill="#C9A84C" />
            <ellipse cx="599" cy="86" rx="9" ry="14" fill="#C9A84C" />
            <ellipse cx="599" cy="73" rx="5" ry="8" fill="#C9A84C" />
            <line x1="599" y1="65" x2="599" y2="52" stroke="#C9A84C" strokeWidth="3" />
            <circle cx="599" cy="48" r="5" fill="#C9A84C" />
            <circle cx="601" cy="46" r="4" fill="#0c0d14" />
            <rect x="580" y="190" width="38" height="5" rx="2" fill="#C9A84C" />
            <rect x="580" y="270" width="38" height="5" rx="2" fill="#C9A84C" />

            {/* Left wing */}
            <rect x="214" y="340" width="136" height="180" fill="#C9A84C" />
            <ellipse cx="282" cy="340" rx="68" ry="32" fill="#C9A84C" />
            {/* Right wing */}
            <rect x="450" y="340" width="136" height="180" fill="#C9A84C" />
            <ellipse cx="518" cy="340" rx="68" ry="32" fill="#C9A84C" />

            {/* Arch windows — left wing */}
            <ellipse cx="260" cy="380" rx="22" ry="28" fill="#07080f" />
            <rect x="238" y="380" width="44" height="140" fill="#07080f" />
            <ellipse cx="310" cy="380" rx="18" ry="22" fill="#07080f" />
            <rect x="292" y="380" width="36" height="140" fill="#07080f" />

            {/* Arch windows — right wing */}
            <ellipse cx="490" cy="380" rx="18" ry="22" fill="#07080f" />
            <rect x="472" y="380" width="36" height="140" fill="#07080f" />
            <ellipse cx="540" cy="380" rx="22" ry="28" fill="#07080f" />
            <rect x="518" y="380" width="44" height="140" fill="#07080f" />

            {/* Central arch door */}
            <ellipse cx="400" cy="375" rx="26" ry="34" fill="#07080f" />
            <rect x="374" y="375" width="52" height="145" fill="#07080f" />

            {/* Base platform steps */}
            <rect x="130" y="500" width="540" height="20" fill="#C9A84C" />
            <rect x="160" y="490" width="480" height="12" fill="#C9A84C" />

            {/* Minaret detail windows */}
            <ellipse cx="201" cy="155" rx="7" ry="10" fill="#07080f" />
            <ellipse cx="201" cy="230" rx="7" ry="10" fill="#07080f" />
            <ellipse cx="599" cy="155" rx="7" ry="10" fill="#07080f" />
            <ellipse cx="599" cy="230" rx="7" ry="10" fill="#07080f" />
          </g>

          {/* Geometric arabesque pattern — faint top border */}
          <g opacity="0.07" transform="translate(0, 0)">
            {Array.from({ length: 16 }).map((_, i) => (
              <polygon
                key={i}
                points={`${50 * i},0 ${50 * i + 25},20 ${50 * i + 50},0 ${50 * i + 25},-20`}
                fill="none"
                stroke="#C9A84C"
                strokeWidth="1"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Gradient fade from bottom so text is readable */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-[#0a0908]/75 to-transparent" />
      {/* Subtle gold glow at base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_35%_at_50%_100%,rgba(201,168,76,0.08),transparent)]" />

      {/* Content */}
      <div className="relative z-10 px-7 pb-7 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-5"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[11px] font-semibold tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            {displayCity}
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
          Discover events, mosques, niyaz, and businesses serving the Shia Muslim community in {displayCity} — all in one place.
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
