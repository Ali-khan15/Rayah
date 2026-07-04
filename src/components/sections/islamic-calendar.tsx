import Link from 'next/link'
import { Moon, ChevronRight } from 'lucide-react'
import { getHijriDate } from '@/lib/hijri'
import { getUserTimezone, getLocalDate } from '@/lib/timezone'
import { getHijriOverride } from '@/actions/admin'

const HIJRI_MONTHS = [
  'Muharram', 'Safar', "Rabi' al-Awwal", "Rabi' al-Thani",
  'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', "Sha'ban",
  'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah',
]

export async function IslamicCalendar() {
  const [tz, override] = await Promise.all([getUserTimezone(), getHijriOverride()])

  let hijri
  if (override) {
    const base = getHijriDate(getLocalDate(tz))
    hijri = {
      ...base,
      day: override.day,
      month: HIJRI_MONTHS[override.month - 1] ?? base.month,
      year: override.year,
    }
  } else {
    hijri = getHijriDate(getLocalDate(tz))
  }

  return (
    <div className="rounded-2xl border border-gold/15 bg-[#141414] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/6 bg-gold/[0.03]">
        <Moon className="w-4 h-4 text-gold" />
        <span className="text-sm font-semibold text-gold">Islamic Calendar</span>
      </div>

      <div className="p-4 text-center">
        <div className="flex items-center justify-center mb-3">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold/30 to-gold/5 border border-gold/20 flex items-center justify-center">
            <Moon className="w-7 h-7 text-gold" />
          </div>
        </div>

        <div className="text-[10px] text-white/35 tracking-widest uppercase mb-1">{hijri.month}</div>
        <div className="text-5xl font-bold text-white leading-none mb-1">{hijri.day}</div>
        <div className="text-sm font-medium text-white/60 mb-0.5">{hijri.year} AH</div>
        <div className="text-[11px] text-white/30 mb-4" dir="rtl">{hijri.monthArabic}</div>
        <div className="text-[11px] text-white/35 mb-4">{hijri.gregorian}</div>

        <div className="px-3 py-2 rounded-lg bg-gold/6 border border-gold/10 mb-4">
          <p className="text-[10px] text-gold/70 leading-relaxed">{hijri.significance}</p>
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
