'use client'

import { motion } from 'framer-motion'
import { Globe, ChevronRight } from 'lucide-react'

const phases = [
  { phase: 'Phase 1', city: 'Toronto', year: '2026', status: 'active' },
  { phase: 'Phase 2', city: 'Canada-Wide', year: 'Q4 2026', status: 'upcoming' },
  { phase: 'Phase 3', city: 'USA & UK', year: '2027', status: 'upcoming' },
  { phase: 'Phase 4', city: 'Global', year: '2028', status: 'upcoming' },
]

const cityDots = [
  { name: 'Toronto', x: '22%', y: '38%', active: true },
  { name: 'London', x: '46%', y: '30%', active: false },
  { name: 'Dubai', x: '58%', y: '44%', active: false },
  { name: 'Karachi', x: '63%', y: '48%', active: false },
  { name: 'Tehran', x: '57%', y: '38%', active: false },
  { name: 'Baghdad', x: '56%', y: '42%', active: false },
  { name: 'New York', x: '24%', y: '37%', active: false },
]

export function GlobalVision() {
  return (
    <section className="py-20 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/20 bg-gold/5 text-gold text-xs tracking-widest uppercase mb-4">
            <Globe className="w-3.5 h-3.5" />
            Global Vision
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Connecting the{' '}
            <span className="text-gradient-gold">Global</span> Shia Ummah
          </h2>
          <p className="text-white/45 max-w-xl mx-auto text-sm leading-relaxed">
            Starting in Toronto, our vision is to unite Shia communities worldwide —
            one city at a time.
          </p>
        </motion.div>

        {/* World map */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative rounded-2xl border border-white/6 bg-[#0d0d0d] overflow-hidden mb-8 h-64 sm:h-80"
        >
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(201,168,76,0.8) 1px, transparent 1px), linear-gradient(to right, rgba(201,168,76,0.8) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          {/* Radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_45%,rgba(201,168,76,0.12)_0%,transparent_40%)]" />

          {/* City dots */}
          {cityDots.map((dot) => (
            <div
              key={dot.name}
              className="absolute"
              style={{ left: dot.x, top: dot.y, transform: 'translate(-50%, -50%)' }}
            >
              {dot.active ? (
                <div className="relative">
                  <div className="w-3 h-3 rounded-full bg-gold border-2 border-gold/50 z-10 relative" />
                  <div className="absolute -inset-2 rounded-full bg-gold/20 animate-ping" />
                  <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] text-gold font-semibold">
                    {dot.name}
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-white/20 border border-white/15" />
                  <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] text-white/25">
                    {dot.name}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* "Launch city" label */}
          <div className="absolute bottom-4 right-4 text-[10px] text-white/20 italic">
            Database built for global expansion from day one
          </div>
        </motion.div>

        {/* Expansion timeline */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {phases.map((p, i) => (
            <motion.div
              key={p.phase}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`rounded-xl p-4 border transition-all ${
                p.status === 'active'
                  ? 'border-gold/30 bg-gold/8'
                  : 'border-white/6 bg-card'
              }`}
            >
              <div className={`text-[10px] font-semibold tracking-widest uppercase mb-1 ${
                p.status === 'active' ? 'text-gold' : 'text-white/30'
              }`}>
                {p.phase}
              </div>
              <div className={`text-base font-bold mb-0.5 ${
                p.status === 'active' ? 'text-white' : 'text-white/50'
              }`}>
                {p.city}
              </div>
              <div className={`text-xs ${
                p.status === 'active' ? 'text-gold/70' : 'text-white/25'
              }`}>
                {p.year}
              </div>
              {p.status === 'active' && (
                <div className="mt-2 flex items-center gap-1 text-[10px] text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Now
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
