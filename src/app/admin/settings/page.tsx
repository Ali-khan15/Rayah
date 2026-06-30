export default function AdminSettingsPage() {
  return (
    <div className="max-w-[600px] space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
        <p className="text-white/40 text-sm">Platform configuration and admin preferences</p>
      </div>

      <div className="rounded-2xl border border-white/8 bg-[#141414] p-6">
        <h2 className="text-sm font-bold text-white mb-4">Platform Settings</h2>
        <div className="space-y-4">
          {[
            { label: 'Auto-approve starter listings', description: 'Automatically approve free tier listings without manual review' },
            { label: 'Email notifications on new submissions', description: 'Receive an email when a new listing is submitted for review' },
            { label: 'Allow niyaz listings', description: 'Enable niyaz providers to submit listings' },
            { label: 'Maintenance mode', description: 'Show a maintenance page to public visitors' },
          ].map(setting => (
            <div key={setting.label} className="flex items-start justify-between gap-4 py-3 border-b border-white/5 last:border-0">
              <div>
                <p className="text-sm font-medium text-white">{setting.label}</p>
                <p className="text-xs text-white/35 mt-0.5">{setting.description}</p>
              </div>
              <div className="w-10 h-5 rounded-full bg-white/10 border border-white/10 flex-shrink-0 mt-0.5 cursor-pointer" />
            </div>
          ))}
        </div>
      </div>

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
