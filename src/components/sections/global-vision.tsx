import { Globe } from 'lucide-react'

const phases = [
  { label: 'Toronto', timeline: 'Q2 2025', status: 'active' },
  { label: 'Canada', timeline: 'Q3 2025', status: 'upcoming' },
  { label: 'USA', timeline: 'Q4 2025', status: 'upcoming' },
  { label: 'UK & Europe', timeline: 'Q1 2026', status: 'upcoming' },
  { label: 'Middle East', timeline: 'Q2 2026', status: 'upcoming' },
  { label: 'Global', timeline: 'Q4 2026', status: 'upcoming' },
]

export function GlobalVision() {
  return (
    <div className="rounded-2xl border border-white/8 bg-[#141414] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/6">
        <Globe className="w-4 h-4 text-gold" />
        <span className="text-sm font-semibold text-white">Global Vision</span>
      </div>

      <div className="p-4 space-y-2">
        {phases.map((phase, i) => (
          <div
            key={phase.label}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl border transition-all ${
              phase.status === 'active'
                ? 'border-gold/25 bg-gold/[0.06]'
                : 'border-white/5 bg-white/[0.02]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                phase.status === 'active' ? 'bg-gold animate-pulse' : 'bg-white/15'
              }`} />
              <span className={`text-[12px] font-semibold ${
                phase.status === 'active' ? 'text-white' : 'text-white/45'
              }`}>
                {phase.label}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-medium ${
                phase.status === 'active' ? 'text-gold' : 'text-white/25'
              }`}>
                {phase.timeline}
              </span>
              {phase.status === 'active' && (
                <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 font-semibold">
                  LIVE
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
