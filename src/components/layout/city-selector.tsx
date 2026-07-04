'use client'

import { useState, useTransition, useRef, useEffect } from 'react'
import { MapPin, ChevronDown, X, Globe, Search } from 'lucide-react'
import { setCity } from '@/actions/city'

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

  function handleSubmit() {
    const city = query.trim()
    if (city.length > 0) handleSelect(city)
  }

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
          <div className="p-3 border-b border-white/6">
            <p className="text-[10px] text-white/30 mb-2 font-medium uppercase tracking-wider">Search any city worldwide</p>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10">
              <Search className="w-3.5 h-3.5 text-white/30 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleSubmit()
                  if (e.key === 'Escape') { setOpen(false); setQuery('') }
                }}
                placeholder="e.g. Karachi, London, Dubai..."
                className="flex-1 bg-transparent text-xs text-white placeholder:text-white/25 outline-none"
              />
              {query && (
                <button onClick={() => setQuery('')} className="text-white/30 hover:text-white transition-colors">
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          <div className="p-2 space-y-1">
            {/* All Cities option */}
            <button
              onClick={() => handleSelect('')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-left transition-colors ${
                !currentCity ? 'bg-gold/10 text-gold' : 'text-white/50 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5 flex-shrink-0" />
              All Cities (worldwide)
            </button>

            {/* Current city clear */}
            {currentCity && (
              <div className="px-3 py-2 rounded-lg bg-white/[0.03] border border-white/6 flex items-center justify-between">
                <span className="text-xs text-gold flex items-center gap-2">
                  <MapPin className="w-3 h-3" />
                  {currentLabel}
                </span>
                <button
                  onClick={() => handleSelect('')}
                  className="text-white/30 hover:text-white transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            {/* Submit typed city */}
            {query.trim().length > 0 && (
              <button
                onClick={handleSubmit}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-gold/10 border border-gold/20 text-xs text-left hover:bg-gold/15 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="text-white/70">
                  Search <span className="text-gold font-semibold">&ldquo;{query.trim()}&rdquo;</span>
                </span>
                <span className="ml-auto text-white/20 text-[9px]">Enter ↵</span>
              </button>
            )}

            {query.trim().length === 0 && (
              <p className="px-3 py-3 text-[10px] text-white/20 text-center leading-relaxed">
                Type any city name above and press Enter<br />to filter results by location
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
