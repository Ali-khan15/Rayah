'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

const cities = ['Toronto, ON', 'Mississauga, ON', 'Brampton, ON', 'Vaughan, ON', 'Markham, ON', 'Scarborough, ON']

export function SearchBar() {
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('Toronto, ON')

  return (
    <section className="py-8 bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-3 max-w-3xl mx-auto"
        >
          {/* Search input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search events, businesses, niyaz..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-card border border-white/8 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
            />
          </div>

          {/* City selector */}
          <div className="relative">
            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="appearance-none pl-9 pr-8 py-3.5 rounded-xl bg-card border border-white/8 text-sm text-white/80 focus:outline-none focus:border-gold/40 cursor-pointer transition-all min-w-[160px]"
            >
              {cities.map((c) => (
                <option key={c} value={c} className="bg-card text-white">
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40 pointer-events-none" />
          </div>

          {/* Search button */}
          <Button variant="primary" size="md" className="rounded-xl px-7 font-semibold tracking-wide">
            <Search className="w-4 h-4" />
            Search
          </Button>
        </motion.div>

        {/* Quick tags */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center gap-2 mt-4 justify-center"
        >
          <span className="text-xs text-white/30">Quick:</span>
          {['Majalis Tonight', 'Niyaz Near Me', 'Halal Grocery', 'Family Doctor', 'Visiting Scholar'].map((tag) => (
            <button
              key={tag}
              className="text-xs px-3 py-1 rounded-full border border-white/8 text-white/45 hover:text-white hover:border-gold/30 hover:bg-gold/5 transition-all"
            >
              {tag}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
