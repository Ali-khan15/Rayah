'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'

const quickTags = ['Majlis Tonight', 'Niyaz', 'Scholars', 'Youth Events', 'Ladies Majlis']

export function SearchBar() {
  const [query, setQuery] = useState('')

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search events, mosques, businesses..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-gold/30 focus:bg-white/[0.06] transition-all"
          />
        </div>
        <button className="px-5 py-2.5 rounded-xl bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors flex-shrink-0">
          Search
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {quickTags.map(tag => (
          <button
            key={tag}
            onClick={() => setQuery(tag)}
            className="px-2.5 py-1 rounded-full text-[11px] font-medium text-white/45 bg-white/[0.03] border border-white/8 hover:text-gold hover:border-gold/20 hover:bg-gold/5 transition-all"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  )
}
