'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Calendar,
  Building2,
  Briefcase,
  UtensilsCrossed,
  GraduationCap,
  Moon,
} from 'lucide-react'
import { everythingItems } from '@/lib/data'

const iconMap: Record<string, React.ElementType> = {
  Calendar,
  Building2,
  Briefcase,
  UtensilsCrossed,
  GraduationCap,
  Moon,
}

export function EverythingInOne() {
  return (
    <section className="py-10">
      <div>
        <div className="mb-7">
          <h2 className="text-xl font-bold text-white">Everything in One Place</h2>
          <p className="text-sm text-white/40 mt-1">Discover the full breadth of your community</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {everythingItems.map((item, i) => {
            const Icon = iconMap[item.icon] || Calendar
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  href={item.href}
                  className="flex items-start gap-3.5 p-4 rounded-xl border border-white/6 bg-card hover:border-gold/25 hover:bg-gold/[0.03] transition-all group"
                >
                  <div className="p-2 rounded-lg bg-gold/8 border border-gold/15 flex-shrink-0 group-hover:bg-gold/15 transition-colors">
                    <Icon className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white group-hover:text-gold transition-colors mb-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/40 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
