import { Calendar, Moon, UtensilsCrossed, Building2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { getSelectedCity } from '@/lib/city'

export async function StatsBar() {
  const supabase = await createClient()
  const city = await getSelectedCity()
  const today = new Date().toISOString().split('T')[0]

  let eventsQ = supabase.from('events').select('id', { count: 'exact', head: true })
    .eq('status', 'approved').eq('date', today)
  if (city) eventsQ = eventsQ.ilike('city', `%${city}%`)

  let niyazQ = supabase.from('listings').select('id', { count: 'exact', head: true })
    .eq('status', 'approved').eq('type', 'niyaz')
  if (city) niyazQ = niyazQ.ilike('city', `%${city}%`)

  let centersQ = supabase.from('listings').select('id', { count: 'exact', head: true })
    .eq('status', 'approved').in('type', ['center', 'mosque'])
  if (city) centersQ = centersQ.ilike('city', `%${city}%`)

  let businessesQ = supabase.from('listings').select('id', { count: 'exact', head: true })
    .eq('status', 'approved').eq('type', 'business')
  if (city) businessesQ = businessesQ.ilike('city', `%${city}%`)

  const [events, niyaz, centers, businesses] = await Promise.all([eventsQ, niyazQ, centersQ, businessesQ])

  const stats = [
    { label: 'Events Today', value: events.count ?? 0, icon: Calendar },
    { label: 'Mosques / Centers', value: centers.count ?? 0, icon: Moon },
    { label: 'Niyaz / Caterers', value: niyaz.count ?? 0, icon: UtensilsCrossed },
    { label: 'Businesses', value: businesses.count ?? 0, icon: Building2 },
  ]

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div
            key={stat.label}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/6 hover:border-gold/15 hover:bg-white/[0.05] transition-all"
          >
            <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/15 flex items-center justify-center flex-shrink-0">
              <Icon className="w-4 h-4 text-gold" />
            </div>
            <div>
              <div className="text-xl font-bold text-white leading-none">{stat.value}</div>
              <div className="text-[10px] text-white/40 mt-0.5 leading-tight">{stat.label}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
