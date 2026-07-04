import { getHijriOverride } from '@/actions/admin'
import { HijriOverrideForm } from './hijri-override-form'
import { Moon } from 'lucide-react'

const HIJRI_MONTHS = [
  'Muharram', 'Safar', "Rabi' al-Awwal", "Rabi' al-Thani",
  'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', "Sha'ban",
  'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah',
]

export default async function AdminSettingsPage() {
  const override = await getHijriOverride()

  return (
    <div className="max-w-[600px] space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
        <p className="text-white/40 text-sm">Platform configuration and admin preferences</p>
      </div>

      {/* Hijri Date Override */}
      <div className="rounded-2xl border border-gold/20 bg-[#141414] p-6">
        <div className="flex items-center gap-2 mb-1">
          <Moon className="w-4 h-4 text-gold" />
          <h2 className="text-sm font-bold text-white">Hijri Date Override</h2>
        </div>
        <p className="text-xs text-white/35 mb-5">
          Override the auto-calculated Islamic date in case of moon sighting conflicts. Set an expiry so it reverts automatically.
        </p>

        {override && (
          <div className="mb-5 p-3 rounded-xl border border-gold/20 bg-gold/[0.05]">
            <p className="text-xs text-gold font-semibold mb-0.5">Active Override</p>
            <p className="text-sm text-white font-bold">
              {override.day} {HIJRI_MONTHS[override.month - 1]} {override.year} AH
            </p>
            {override.note && <p className="text-xs text-white/40 mt-1">{override.note}</p>}
            {override.expires_at && (
              <p className="text-[10px] text-white/30 mt-1">
                Expires: {new Date(override.expires_at).toLocaleString()}
              </p>
            )}
            {!override.expires_at && (
              <p className="text-[10px] text-amber-400/60 mt-1">Manual clear required</p>
            )}
          </div>
        )}

        <HijriOverrideForm currentOverride={override} />
      </div>

      {/* Database */}
      <div className="rounded-2xl border border-white/8 bg-[#141414] p-6">
        <h2 className="text-sm font-bold text-white mb-2">Database</h2>
        <p className="text-xs text-white/35 mb-4">Connected to Supabase — manage via Supabase Table Editor for advanced operations.</p>
        <a
          href="https://supabase.com/dashboard"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-xs text-white/60 hover:text-white hover:border-white/20 transition-all"
        >
          Open Supabase Dashboard →
        </a>
      </div>
    </div>
  )
}
