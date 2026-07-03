import Link from 'next/link'
import { Clock, MapPin, User, ChevronRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { getSelectedCity } from '@/lib/city'

const typeLabel: Record<string, string> = {
  majlis: 'Majlis Tonight',
  lecture: 'Lecture',
  program: 'Program',
  youth: 'Youth Event',
  ladies: 'Ladies Program',
}

const gradients = [
  'from-purple-900/60 to-transparent',
  'from-blue-900/60 to-transparent',
  'from-emerald-900/60 to-transparent',
  'from-amber-900/60 to-transparent',
  'from-rose-900/60 to-transparent',
  'from-indigo-900/60 to-transparent',
]

function formatTime(time: string): string {
  const [h, m] = time.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${m.toString().padStart(2, '0')} ${period}`
}

export async function Highlights() {
  const supabase = await createClient()
  const city = await getSelectedCity()
  const today = new Date().toISOString().split('T')[0]

  let query = supabase
    .from('events')
    .select('*')
    .eq('status', 'approved')
    .gte('date', today)
    .order('is_featured', { ascending: false })
    .order('date', { ascending: true })
    .order('time', { ascending: true })
    .limit(6)

  if (city) {
    query = query.ilike('city', `%${city}%`)
  }

  const { data } = await query
  const events = data ?? []

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-white">
          Upcoming Events
        </h2>
        <Link href="/events" className="text-[11px] text-gold hover:text-gold-light flex items-center gap-0.5 transition-colors">
          View All <ChevronRight className="w-3 h-3" />
        </Link>
      </div>

      {events.length === 0 ? (
        <div className="rounded-xl border border-white/6 bg-[#141414] p-8 text-center">
          <p className="text-xs text-white/30 mb-3">No upcoming events listed yet.</p>
          <Link href="/list" className="text-xs text-gold hover:text-gold-light transition-colors">
            Submit an event →
          </Link>
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1">
          {events.map((event, i) => (
            <Link
              key={event.id}
              href={`/events/${event.id}`}
              className="flex-none w-64 rounded-xl border border-white/8 bg-[#141414] hover:border-gold/20 transition-all group overflow-hidden"
            >
              <div className={`h-28 bg-gradient-to-br ${gradients[i % gradients.length]} bg-[#1a1a1a] relative`}>
                <div className="absolute top-2.5 left-2.5">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/40 border border-white/10 text-white/80 capitalize">
                    {typeLabel[event.type?.toLowerCase()] ?? event.type}
                  </span>
                </div>
                {event.is_featured && (
                  <div className="absolute top-2.5 right-2.5">
                    <span className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-300 text-[9px] font-bold">
                      <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" />
                      LIVE
                    </span>
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="text-xs font-semibold text-white group-hover:text-gold transition-colors line-clamp-2 mb-2">
                  {event.title}
                </p>
                {event.speaker && (
                  <div className="flex items-center gap-1 text-[10px] text-white/40 mb-1">
                    <User className="w-2.5 h-2.5" />
                    <span className="truncate">{event.speaker}</span>
                  </div>
                )}
                <div className="flex items-center gap-1 text-[10px] text-white/40 mb-1">
                  <MapPin className="w-2.5 h-2.5" />
                  <span className="truncate">{event.address}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-gold/70">
                  <Clock className="w-2.5 h-2.5" />
                  {formatTime(event.time)}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
