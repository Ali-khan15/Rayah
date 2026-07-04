'use client'

import { useActionState } from 'react'
import { setHijriOverride, clearHijriOverride, type HijriOverride } from '@/actions/admin'
import { AlertCircle, CheckCircle } from 'lucide-react'

const HIJRI_MONTHS = [
  'Muharram', 'Safar', "Rabi' al-Awwal", "Rabi' al-Thani",
  'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', "Sha'ban",
  'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah',
]

const inputClass = 'w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all'
const labelClass = 'block text-xs font-medium text-white/50 mb-1.5'

export function HijriOverrideForm({ currentOverride }: { currentOverride: HijriOverride | null }) {
  const [setResult, setAction, setIsPending] = useActionState(setHijriOverride, null)
  const [clearResult, clearAction, clearIsPending] = useActionState(clearHijriOverride, null)

  const result = setResult ?? clearResult

  return (
    <div className="space-y-4">
      {result && (
        <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs border ${
          'error' in result
            ? 'bg-red-500/10 border-red-500/20 text-red-400'
            : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
        }`}>
          {'error' in result
            ? <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            : <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />}
          {'error' in result ? result.error : result.success}
        </div>
      )}

      <form action={setAction} className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className={labelClass}>Day *</label>
            <input
              name="day"
              type="number"
              min={1}
              max={30}
              defaultValue={currentOverride?.day}
              placeholder="e.g. 1"
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className={labelClass}>Month *</label>
            <select
              name="month"
              defaultValue={currentOverride?.month ?? 1}
              className={inputClass}
              required
            >
              {HIJRI_MONTHS.map((m, i) => (
                <option key={m} value={i + 1} className="bg-[#1a1a1a]">{m}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Year (AH) *</label>
            <input
              name="year"
              type="number"
              min={1400}
              max={1600}
              defaultValue={currentOverride?.year ?? 1448}
              className={inputClass}
              required
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Auto-revert after</label>
          <select name="expires_in" defaultValue="24" className={inputClass}>
            <option value="24" className="bg-[#1a1a1a]">24 hours</option>
            <option value="48" className="bg-[#1a1a1a]">48 hours</option>
            <option value="72" className="bg-[#1a1a1a]">3 days</option>
            <option value="168" className="bg-[#1a1a1a]">1 week</option>
            <option value="manual" className="bg-[#1a1a1a]">Manual clear only</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Note <span className="text-white/25">(optional — reason for override)</span></label>
          <input
            name="note"
            type="text"
            defaultValue={currentOverride?.note}
            placeholder="e.g. Moon sighted in North America — 1 day ahead of calculation"
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={setIsPending}
          className="w-full py-2.5 rounded-xl bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors disabled:opacity-50"
        >
          {setIsPending ? 'Saving…' : 'Set Override'}
        </button>
      </form>

      {currentOverride && (
        <form action={clearAction}>
          <button
            type="submit"
            disabled={clearIsPending}
            className="w-full px-5 py-2.5 rounded-xl border border-red-500/20 text-red-400 text-sm font-medium hover:bg-red-500/10 transition-colors disabled:opacity-50"
          >
            {clearIsPending ? 'Clearing…' : 'Clear Override'}
          </button>
        </form>
      )}
    </div>
  )
}
