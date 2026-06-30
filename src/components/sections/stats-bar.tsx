import { Calendar, Moon, GraduationCap, UtensilsCrossed } from 'lucide-react'
import { stats } from '@/lib/data'

const iconMap = {
  calendar: Calendar,
  moon: Moon,
  'graduation-cap': GraduationCap,
  utensils: UtensilsCrossed,
}

export function StatsBar() {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {stats.map((stat) => {
        const Icon = iconMap[stat.icon as keyof typeof iconMap] ?? Calendar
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
