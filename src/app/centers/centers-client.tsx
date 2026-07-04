'use client'

import { useState, useMemo } from 'react'
import { Search, MapPin, Phone, Building2, ChevronRight, Globe, Star, Clock, ChevronDown } from 'lucide-react'
import Image from 'next/image'
import type { PlaceResult } from '@/actions/places'

const TYPE_FILTERS: { label: string; subType: string | null }[] = [
  { label: 'All', subType: null },
  { label: 'Mosque', subType: 'mosque' },
  { label: 'Imambargah', subType: 'imambargah' },
  { label: 'Husainiya', subType: 'husainiya' },
  { label: 'Islamic Center', subType: 'center' },
]

const TYPE_LABEL: Record<string, string> = {
  mosque: 'Mosque',
  imambargah: 'Imambargah',
  husainiya: 'Hussainiyya',
  center: 'Islamic Center',
}

const TYPE_COLOR: Record<string, string> = {
  mosque: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  imambargah: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  husainiya: 'text-gold bg-gold/10 border-gold/20',
  center: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
}

// High-contrast badges for use over photos
const BADGE_COLOR: Record<string, string> = {
  mosque: 'text-blue-300 bg-blue-600 border-blue-400',
  imambargah: 'text-white bg-purple-700 border-purple-400',
  husainiya: 'text-black bg-gold border-yellow-400',
  center: 'text-white bg-emerald-700 border-emerald-400',
}

const TYPE_BG: Record<string, string> = {
  mosque: 'from-blue-900/30',
  imambargah: 'from-purple-900/30',
  husainiya: 'from-yellow-900/20',
  center: 'from-emerald-900/30',
}

const SUBTYPE_ORDER: Record<string, number> = { imambargah: 0, husainiya: 1, mosque: 2, center: 3 }

function isNearby(place: PlaceResult, city: string): boolean {
  if (!city) return false
  return (
    place.formatted_address.toLowerCase().includes(city.toLowerCase()) ||
    place.city.toLowerCase().includes(city.toLowerCase())
  )
}

function HoursDropdown({ weekday_text }: { weekday_text: string[] }) {
  const [open, setOpen] = useState(false)
  const today = new Date().getDay()
  const todayIndex = today === 0 ? 6 : today - 1
  const todayText = weekday_text[todayIndex] ?? weekday_text[0]

  return (
    <div>
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors"
      >
        <Clock className="w-3 h-3 flex-shrink-0 text-white/30" />
        <span className="truncate">{todayText}</span>
        <ChevronDown className={`w-3 h-3 flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="mt-2 p-2.5 rounded-lg bg-white/[0.03] border border-white/6 space-y-1">
          {weekday_text.map((line, i) => (
            <p key={i} className={`text-[10px] ${i === todayIndex ? 'text-gold' : 'text-white/40'}`}>
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}

function PlaceCard({ place, selectedCity }: { place: PlaceResult; selectedCity: string }) {
  const colorClass = TYPE_COLOR[place.subType] ?? TYPE_COLOR.center
  const bgGrad = TYPE_BG[place.subType] ?? TYPE_BG.center
  const nearby = isNearby(place, selectedCity)
  const isClosed = place.business_status === 'CLOSED_PERMANENTLY'
  const isTemp = place.business_status === 'CLOSED_TEMPORARILY'

  return (
    <div className={`rounded-2xl border bg-[#141414] hover:border-gold/20 transition-all group flex flex-col overflow-hidden ${
      nearby ? 'border-gold/15' : 'border-white/8'
    } ${isClosed ? 'opacity-60' : ''}`}>
      {/* Photo / gradient header */}
      <div className={`relative h-36 w-full bg-gradient-to-br ${bgGrad} to-transparent overflow-hidden`}>
        {place.photo_url ? (
          <Image
            src={place.photo_url}
            alt={place.name}
            fill
            className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Building2 className="w-10 h-10 text-white/10" />
          </div>
        )}
        {/* Dark scrim so badges always readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

        {/* Overlay badges */}
        <div className="absolute top-2.5 left-2.5 flex gap-1.5">
          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border shadow-lg ${BADGE_COLOR[place.subType] ?? BADGE_COLOR.center}`}>
            {TYPE_LABEL[place.subType]}
          </span>
          {nearby && (
            <span className="text-[9px] font-bold px-2 py-1 rounded-full bg-black/80 text-gold border border-gold/70 uppercase tracking-wide shadow-lg">
              Nearby
            </span>
          )}
        </div>
        {(isClosed || isTemp) && (
          <div className="absolute top-2.5 right-2.5">
            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-red-500/80 text-white border border-red-400/50 uppercase">
              {isClosed ? 'Permanently Closed' : 'Temporarily Closed'}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-white text-sm group-hover:text-gold transition-colors leading-snug mb-1">
          {place.name}
        </h3>

        {place.editorial_summary && (
          <p className="text-[11px] text-white/40 leading-relaxed mb-2 line-clamp-2">{place.editorial_summary}</p>
        )}

        <div className="space-y-1.5 mt-auto pt-2">
          {/* Address */}
          <div className="flex items-start gap-2 text-xs text-white/50">
            <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5 text-white/30" />
            <span className="leading-relaxed">{place.vicinity ?? place.formatted_address}</span>
          </div>

          {/* Phone */}
          {place.phone && (
            <div className="flex items-center gap-2 text-xs text-white/50">
              <Phone className="w-3 h-3 flex-shrink-0 text-white/30" />
              <span>{place.phone}</span>
            </div>
          )}

          {/* Rating */}
          {place.rating && (
            <div className="flex items-center gap-1.5 text-xs">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400 flex-shrink-0" />
              <span className="text-yellow-400 font-medium">{place.rating}</span>
              {place.user_ratings_total && (
                <span className="text-white/30">({place.user_ratings_total.toLocaleString()} reviews)</span>
              )}
            </div>
          )}

          {/* Open now / hours */}
          {place.weekday_text && place.weekday_text.length > 0 ? (
            <HoursDropdown weekday_text={place.weekday_text} />
          ) : place.open_now !== undefined ? (
            <div className="flex items-center gap-1.5 text-xs">
              <Clock className="w-3 h-3 flex-shrink-0 text-white/30" />
              <span className={place.open_now ? 'text-emerald-400' : 'text-red-400'}>
                {place.open_now ? 'Open now' : 'Closed now'}
              </span>
            </div>
          ) : null}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <a
            href={place.maps_url ?? `https://www.google.com/maps/place/?q=place_id:${place.place_id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-white/10 text-xs text-white/60 hover:text-white hover:border-white/20 transition-all"
          >
            View on Maps <ChevronRight className="w-3.5 h-3.5" />
          </a>
          {place.phone && (
            <a
              href={`tel:${place.phone}`}
              className="px-3 py-2 rounded-xl border border-white/10 text-white/40 hover:text-gold hover:border-gold/20 transition-all"
              title="Call"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>
          )}
          {place.website && (
            <a
              href={place.website}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl border border-white/10 text-white/40 hover:text-gold hover:border-gold/20 transition-all"
              title="Website"
            >
              <Globe className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export function CentersClient({
  centers,
  selectedCity,
  cityLabel,
}: {
  centers: PlaceResult[]
  selectedCity: string
  cityLabel: string
}) {
  const [search, setSearch] = useState('')
  const [activeSubType, setActiveSubType] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const base = centers.filter(c => {
      const matchSearch =
        !search.trim() ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.formatted_address.toLowerCase().includes(search.toLowerCase())

      const matchType = activeSubType === null || c.subType === activeSubType

      return matchSearch && matchType
    })

    return [...base].sort((a, b) => {
      const aNear = isNearby(a, selectedCity) ? 0 : 1
      const bNear = isNearby(b, selectedCity) ? 0 : 1
      if (aNear !== bNear) return aNear - bNear
      return (SUBTYPE_ORDER[a.subType] ?? 3) - (SUBTYPE_ORDER[b.subType] ?? 3)
    })
  }, [centers, search, activeSubType, selectedCity])

  const nearbyCount = useMemo(
    () => centers.filter(c => isNearby(c, selectedCity)).length,
    [centers, selectedCity]
  )

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="text-xs text-gold tracking-widest uppercase mb-2">Community</div>
        <h1 className="text-4xl font-bold text-white mb-2">Mosques / Centers</h1>
        <p className="text-white/45 text-sm flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5" />
          {selectedCity
            ? `Showing mosques & centers in ${cityLabel}`
            : 'Select a city from the header to find mosques and centers near you'}
        </p>
      </div>

      {!selectedCity && (
        <div className="flex flex-col items-center gap-4 py-24 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center">
            <MapPin className="w-7 h-7 text-gold" />
          </div>
          <p className="text-white font-semibold text-lg">Select your city</p>
          <p className="text-white/40 text-sm max-w-xs">
            Use the city selector in the top navigation to find mosques, imambargahs, and centers near you.
          </p>
        </div>
      )}

      {selectedCity && (
        <>
          <div className="relative mb-5">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search by name or address..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/8 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-gold/40 transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {TYPE_FILTERS.map(f => (
              <button
                key={f.label}
                onClick={() => setActiveSubType(f.subType)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  activeSubType === f.subType
                    ? 'bg-gold text-black border-gold'
                    : 'border-white/10 text-white/50 hover:text-white hover:border-white/20'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-white/30 mb-4">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
            {nearbyCount > 0 && ` · ${nearbyCount} nearby`}
          </p>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <Building2 className="w-12 h-12 text-white/10 mx-auto mb-4" />
              <p className="text-white/40">No results found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map(place => (
                <PlaceCard key={place.place_id} place={place} selectedCity={selectedCity} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
