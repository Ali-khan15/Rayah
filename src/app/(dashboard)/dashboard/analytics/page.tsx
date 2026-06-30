import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Analytics | Shia Connect' }

export default function AnalyticsPage() {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-sm text-white/40 mt-1">Track your listing performance</p>
      </div>
      <div className="rounded-2xl border border-white/8 bg-[#141414] p-12 text-center">
        <p className="text-white/30 text-sm mb-1">Analytics dashboard</p>
        <p className="text-white/20 text-xs">Coming soon — upgrade to Standard or higher to unlock detailed analytics.</p>
      </div>
    </div>
  )
}
