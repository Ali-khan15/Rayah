import Link from 'next/link'
import { MapPin, ChevronRight } from 'lucide-react'
import { todaySchedule } from '@/lib/data'

const typeColors: Record<string, string> = {
  MAJLIS:  'bg-purple-500',
  LECTURE: 'bg-blue-500',
  PROGRAM: 'bg-emerald-500',
  YOUTH:   'bg-yellow-500',
  LADIES:  'bg-pink-500',
}

export function SidebarSchedule() {
  return (
    <div className="rounded-2xl border border-white/8 bg-[#141414] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/6">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-sm font-semibold text-white">Today in Toronto</span>
        </div>
        <span className="text-[10px] text-white/30 bg-white/5 px-2 py-0.5 rounded-full">
          {todaySchedule.length} events
        </span>
      </div>

      <div className="divide-y divide-white/[0.04]">
        {todaySchedule.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors group cursor-pointer"
          >
            <div className={`w-1.5 h-1.5 rounded-full mt-[6px] flex-shrink-0 ${typeColors[item.type] ?? 'bg-gold'}`} />
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-bold text-gold tabular-nums mb-0.5">{item.time}</div>
              <div className="text-[11px] font-medium text-white/85 group-hover:text-white transition-colors line-clamp-2 leading-tight">
                {item.title}
              </div>
              <div className="flex items-center gap-1 mt-1 text-[10px] text-white/30">
                <MapPin className="w-2.5 h-2.5 flex-shrink-0" />
                <span className="truncate">{item.location}</span>
              </div>
            </div>
            <ChevronRight className="w-3 h-3 text-white/15 group-hover:text-gold/50 flex-shrink-0 mt-1 transition-colors" />
          </div>
        ))}
      </div>

      <div className="px-4 py-3 border-t border-white/6">
        <Link href="/events" className="text-[11px] text-gold hover:text-gold-light flex items-center gap-1 transition-colors">
          View All Events <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  )
}
