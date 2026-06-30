import Link from 'next/link'
import { Moon, ChevronRight } from 'lucide-react'

const hijriData = {
  day: 17,
  month: 'Dhu al-Qi\'dah',
  year: 1446,
  monthArabic: 'ذُو الْقِعْدَة',
  gregorian: 'May 25, 2025',
  significance: 'Month of Sacred Pilgrimage Preparation',
}

export function IslamicCalendar() {
  return (
    <div className="rounded-2xl border border-gold/15 bg-[#141414] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/6 bg-gold/[0.03]">
        <Moon className="w-4 h-4 text-gold" />
        <span className="text-sm font-semibold text-gold">Islamic Calendar</span>
      </div>

      <div className="p-4 text-center">
        {/* Moon icon decoration */}
        <div className="flex items-center justify-center mb-3">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold/30 to-gold/5 border border-gold/20 flex items-center justify-center">
            <Moon className="w-7 h-7 text-gold" />
          </div>
        </div>

        <div className="text-[10px] text-white/35 tracking-widest uppercase mb-1">{hijriData.month}</div>
        <div className="text-5xl font-bold text-white leading-none mb-1">{hijriData.day}</div>
        <div className="text-sm font-medium text-white/60 mb-0.5">{hijriData.year} AH</div>
        <div className="text-[11px] text-white/30 mb-4" dir="rtl">{hijriData.monthArabic}</div>
        <div className="text-[11px] text-white/35 mb-4">{hijriData.gregorian}</div>

        <div className="px-3 py-2 rounded-lg bg-gold/6 border border-gold/10 mb-4">
          <p className="text-[10px] text-gold/70 leading-relaxed">{hijriData.significance}</p>
        </div>

        <Link href="/calendar">
          <button className="w-full py-2 rounded-xl border border-white/8 text-[11px] text-white/45 hover:text-gold hover:border-gold/20 transition-all flex items-center justify-center gap-1">
            View Full Calendar <ChevronRight className="w-3 h-3" />
          </button>
        </Link>
      </div>
    </div>
  )
}
