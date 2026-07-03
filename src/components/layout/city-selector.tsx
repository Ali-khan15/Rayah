'use client'

import { useState, useTransition, useRef, useEffect, useMemo } from 'react'
import { MapPin, ChevronDown, Check, Search, Globe } from 'lucide-react'
import { setCity } from '@/actions/city'
import { CITIES } from '@/lib/city-config'

interface CitySelectorProps {
  currentCity: string
  currentLabel: string
}

export function CitySelector({ currentCity, currentLabel }: CitySelectorProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [isPending, startTransition] = useTransition()
  const ref = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
        setQuery('')
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50)
    else setQuery('')
  }, [open])

  function handleSelect(value: string) {
    setOpen(false)
    setQuery('')
    startTransition(() => setCity(value))
  }

  const filtered = useMemo(() => {
    if (!query.trim()) return CITIES
    const q = query.toLowerCase()
    return CITIES.filter(
      c => c.label.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)
    )
  }, [query])

  const grouped = useMemo(() => {
    const map = new Map<string, typeof CITIES>()
    for (const city of filtered) {
      const existing = map.get(city.country) ?? []
      map.set(city.country, [...existing, city])
    }
    return map
  }, [filtered])

  const showCustom = query.trim().length > 1 && !CITIES.some(c => c.value.toLowerCase() === query.trim().toLowerCase())

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        disabled={isPending}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-white/20 bg-white/[0.03] hover:bg-white/[0.06] transition-all text-xs text-white/60 hover:text-white disabled:opacity-50"
      >
        <MapPin className="w-3 h-3 text-gold flex-shrink-0" />
        <span>{isPending ? '...' : currentLabel || 'All Cities'}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute top-full mt-2 right-0 z-50 w-64 rounded-2xl border border-white/10 bg-[#111] shadow-2xl overflow-hidden">
          <div className="p-2 border-b border-white/6">
            <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-white/5 border border-white/8">
              <Search className="w-3 h-3 text-white/30 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search any city..."
                className="flex-1 bg-transparent text-xs text-white placeholder:text-white/25 outline-none"
              />
            </div>
          </div>

          <div className="max-h-72 overflow-y-auto py-1">
            <button
              onClick={() => handleSelect('')}
              className="w-full flex items-center justify-between px-4 py-2.5 text-xs text-left hover:bg-white/5 transition-colors"
            >
              <span className={`flex items-center gap-2 ${!currentCity ? 'text-gold font-semibold' : 'text-white/50'}`}>
                <Globe className="w-3 h-3" />
                All Cities
              </span>
              {!currentCity && <Check className="w-3 h-3 text-gold" />}
            </button>

            {showCustom && (
              <button
                onClick={() => handleSelect(query.trim())}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-left hover:bg-white/5 transition-colors border-b border-white/5"
              >
                <MapPin className="w-3 h-3 text-gold/60 flex-shrink-0" />
                <span className="text-white/70">Use &ldquo;<span className="text-gold">{query.trim()}</span>&rdquo;</span>
              </button>
            )}

            {Array.from(grouped.entries()).map(([country, cities]) => (
              <div key={country}>
                <div className="px-4 py-1.5 text-[9px] font-bold tracking-widest uppercase text-white/20">
                  {country}
                </div>
                {cities.map(city => (
                  <button
                    key={city.value}
                    onClick={() => handleSelect(city.value)}
                    className="w-full flex items-center justify-between px-4 py-2 text-xs text-left hover:bg-white/5 transition-colors"
                  >
                    <span className={currentCity === city.value ? 'text-gold font-semibold' : 'text-white/60'}>
                      {city.label}
                    </span>
                    {currentCity === city.value && <Check className="w-3 h-3 text-gold flex-shrink-0" />}
                  </button>
                ))}
              </div>
            ))}

            {filtered.length === 0 && !showCustom && (
              <p className="px-4 py-6 text-[11px] text-white/25 text-center">No cities found</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
