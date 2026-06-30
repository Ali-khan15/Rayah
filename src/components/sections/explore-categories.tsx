'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ShoppingCart,
  Home,
  Shirt,
  Stethoscope,
  Scale,
  Utensils,
  Code,
  DollarSign,
  ArrowRight,
} from 'lucide-react'
import { categories } from '@/lib/data'

const iconMap: Record<string, React.ElementType> = {
  ShoppingCart,
  Home,
  Shirt,
  Stethoscope,
  Scale,
  Utensils,
  Code,
  DollarSign,
}

export function ExploreCategories() {
  return (
    <section className="py-10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-7">
          <div>
            <h2 className="text-2xl font-bold text-white">Explore by Category</h2>
            <p className="text-sm text-white/40 mt-1">Browse Shia-owned businesses by type</p>
          </div>
          <Link href="/businesses" className="hidden sm:flex items-center gap-1 text-sm text-gold hover:text-gold-light transition-colors">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-4">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon] || ShoppingCart
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={cat.href}
                  className="flex flex-col items-center gap-2.5 group"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-card border border-white/8 flex items-center justify-center group-hover:border-gold/30 group-hover:bg-gold/8 transition-all group-hover:scale-105 duration-200">
                    <Icon className="w-6 h-6 text-white/50 group-hover:text-gold transition-colors" />
                  </div>
                  <div className="text-center">
                    <div className="text-[11px] font-medium text-white/60 group-hover:text-white transition-colors leading-tight">
                      {cat.label}
                    </div>
                    <div className="text-[10px] text-white/30 mt-0.5">{cat.count}</div>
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
