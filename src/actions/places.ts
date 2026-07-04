'use server'

export type PlaceResult = {
  place_id: string
  name: string
  formatted_address: string
  vicinity?: string
  city: string
  lat?: number
  lng?: number
  rating?: number
  user_ratings_total?: number
  phone?: string
  website?: string
  maps_url?: string
  photo_url?: string
  business_status?: 'OPERATIONAL' | 'CLOSED_TEMPORARILY' | 'CLOSED_PERMANENTLY'
  open_now?: boolean
  weekday_text?: string[]
  editorial_summary?: string
  subType: 'mosque' | 'imambargah' | 'husainiya' | 'center'
}

const SEARCH_TERMS = [
  { term: 'imambargah', subType: 'imambargah' as const },
  { term: 'imambara', subType: 'imambargah' as const },
  { term: 'hussainiya', subType: 'husainiya' as const },
  { term: 'husainiya', subType: 'husainiya' as const },
  { term: 'shia mosque', subType: 'mosque' as const },
  { term: 'shia masjid', subType: 'mosque' as const },
  { term: 'shia islamic center', subType: 'center' as const },
  { term: 'ahlul bayt center', subType: 'center' as const },
  { term: 'jamaat mosque', subType: 'mosque' as const },
]

function extractCity(address: string): string {
  const parts = address.split(',')
  return parts.length >= 2 ? parts[parts.length - 2].trim() : parts[0].trim()
}

function classifyByName(name: string, fallback: PlaceResult['subType']): PlaceResult['subType'] {
  const n = name.toLowerCase()
  if (n.includes('imambargah') || n.includes('imambara') || n.includes('imam bargah')) return 'imambargah'
  if (
    n.includes('husainiya') || n.includes('hussainiya') || n.includes('husainiyya') ||
    n.includes('hussainiyya') || n.includes('husainia')
  ) return 'husainiya'
  if (n.includes('masjid') || n.includes('mosque') || n.includes('jama') || n.includes('jamia')) return 'mosque'
  if (n.includes('center') || n.includes('centre') || n.includes('jamaat') || n.includes('islamic')) return 'center'
  return fallback
}

function buildPhotoUrl(photoRef: string, apiKey: string): string {
  return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=600&photo_reference=${photoRef}&key=${apiKey}`
}

async function fetchTextSearch(query: string, apiKey: string) {
  const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query)}&key=${apiKey}`
  try {
    const res = await fetch(url, { cache: 'no-store' })
    const json = await res.json()
    if (json.status !== 'OK' && json.status !== 'ZERO_RESULTS') {
      console.error(`[Places] ${json.status}: ${json.error_message ?? ''}`)
      return []
    }
    return json.results ?? []
  } catch {
    return []
  }
}

type DetailResult = {
  phone?: string
  website?: string
  maps_url?: string
  open_now?: boolean
  weekday_text?: string[]
  editorial_summary?: string
  business_status?: PlaceResult['business_status']
}

async function fetchPlaceDetails(placeId: string, apiKey: string): Promise<DetailResult> {
  const fields = [
    'formatted_phone_number',
    'website',
    'url',
    'opening_hours',
    'business_status',
    'editorial_summary',
  ].join(',')
  const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=${fields}&key=${apiKey}`
  try {
    const res = await fetch(url, { cache: 'no-store' })
    const json = await res.json()
    if (json.status !== 'OK') return {}
    const r = json.result ?? {}
    return {
      phone: r.formatted_phone_number,
      website: r.website,
      maps_url: r.url,
      open_now: r.opening_hours?.open_now,
      weekday_text: r.opening_hours?.weekday_text,
      editorial_summary: r.editorial_summary?.overview,
      business_status: r.business_status,
    }
  } catch {
    return {}
  }
}

export async function getCentersForCity(city: string): Promise<PlaceResult[]> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY
  if (!apiKey) return []

  // Step 1: Text search for all terms in parallel
  const allResults = await Promise.all(
    SEARCH_TERMS.map(({ term, subType }) =>
      fetchTextSearch(`${term} in ${city}`, apiKey).then((results: Record<string, unknown>[]) =>
        results.map(r => ({ ...r, subType, city: extractCity(r.formatted_address as string) }))
      )
    )
  )

  // Step 2: Deduplicate by place_id, classify by actual name
  const seen = new Set<string>()
  const unique: Record<string, unknown>[] = []
  for (const batch of allResults) {
    for (const place of batch) {
      if (!seen.has(place.place_id as string)) {
        seen.add(place.place_id as string)
        const subType = classifyByName(place.name as string, place.subType as PlaceResult['subType'])
        unique.push({ ...place, subType })
      }
    }
  }

  // Step 3: Fetch details for each place in parallel
  const withDetails = await Promise.all(
    unique.map(async place => {
      const details = await fetchPlaceDetails(place.place_id as string, apiKey)

      // Extract photo from text search result (free, no extra call)
      const photos = place.photos as Array<{ photo_reference: string }> | undefined
      const photoRef = photos?.[0]?.photo_reference
      const photo_url = photoRef ? buildPhotoUrl(photoRef, apiKey) : undefined

      const geo = place.geometry as { location?: { lat: number; lng: number } } | undefined

      return {
        place_id: place.place_id as string,
        name: place.name as string,
        formatted_address: place.formatted_address as string,
        vicinity: place.vicinity as string | undefined,
        city: place.city as string,
        lat: geo?.location?.lat,
        lng: geo?.location?.lng,
        rating: place.rating as number | undefined,
        user_ratings_total: place.user_ratings_total as number | undefined,
        photo_url,
        phone: details.phone,
        website: details.website,
        maps_url: details.maps_url,
        open_now: details.open_now,
        weekday_text: details.weekday_text,
        editorial_summary: details.editorial_summary,
        business_status: details.business_status ?? (place.business_status as PlaceResult['business_status']),
        subType: place.subType as PlaceResult['subType'],
      } satisfies PlaceResult
    })
  )

  // Step 4: Sort — imambargah → husainiya → mosque → center
  const order: Record<string, number> = { imambargah: 0, husainiya: 1, mosque: 2, center: 3 }
  withDetails.sort((a, b) => (order[a.subType] ?? 3) - (order[b.subType] ?? 3))

  return withDetails
}
