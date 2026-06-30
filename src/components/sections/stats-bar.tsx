'use client'

import { motion } from 'framer-motion'
import { Calendar, Moon, GraduationCap, UtensilsCrossed } from 'lucide-react'

const stats = [
  { icon: Calendar, value: 24, label: 'Events Today', color: 'text-blue-400' },
  { icon: Moon, value: 18, label: 'Majalis Tonight', color: 'text-purple-400' },
  { icon: GraduationCap, value: 3, label: 'Scholars Visiting', color: 'text-emerald-400' },
  { icon: UtensilsCrossed, value: 12, label: 'Niyaz Available', color: 'text-gold' },
]

export function StatsBar() {
  return (
    <section className="border-y border-white/5 bg-surface">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/5">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 px-6 py-5 hover:bg-white/[0.02] transition-colors group"
              >
                <div className="p-2 rounded-xl bg-white/5 group-hover:bg-white/8 transition-colors flex-shrink-0">
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white tabular-nums leading-none mb-0.5">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/40">{stat.label}</div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
