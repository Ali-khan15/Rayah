import Link from 'next/link'
import {
  Calendar, Building2, Building, UtensilsCrossed, Briefcase, GraduationCap,
  Moon, Megaphone, Newspaper, Heart, Gift, LayoutGrid, Clock,
} from 'lucide-react'
import { everythingItems } from '@/lib/data'

const iconMap: Record<string, React.ElementType> = {
  Calendar, Building2, Building, UtensilsCrossed, Briefcase, GraduationCap,
  Moon, Megaphone, Newspaper, Heart, Gift, LayoutGrid, Clock,
}

export function EverythingInOne() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-bold text-white">Everything in One Place</h2>
        <p className="text-[11px] text-white/35 mt-0.5">All your community resources</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {everythingItems.map((item) => {
          const Icon = iconMap[item.icon] ?? Calendar
          return (
            <Link
              key={item.id}
              href={item.href}
              className="flex flex-col items-center gap-2 p-3 rounded-xl border border-white/6 bg-[#141414] hover:border-gold/25 hover:bg-gold/[0.04] transition-all group text-center"
            >
              <div className="w-9 h-9 rounded-lg bg-gold/8 border border-gold/12 flex items-center justify-center group-hover:bg-gold/15 transition-colors">
                <Icon className="w-4 h-4 text-gold" />
              </div>
              <span className="text-[10px] font-medium text-white/60 group-hover:text-white leading-tight transition-colors line-clamp-2">
                {item.title}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
