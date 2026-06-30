import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Billing | Shia Connect' }

export default function BillingPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Billing</h1>
        <p className="text-sm text-white/40 mt-1">Manage your subscription</p>
      </div>

      <div className="rounded-2xl border border-white/8 bg-[#141414] p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-bold text-white">Current Plan</p>
            <p className="text-xs text-white/35 mt-0.5">Free — Starter</p>
          </div>
          <span className="px-3 py-1 rounded-full border border-white/10 text-xs text-white/40">Free</span>
        </div>
        <Link href="/pricing" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors">
          Upgrade Plan
        </Link>
      </div>

      <div className="rounded-2xl border border-white/8 bg-[#141414] p-6">
        <h2 className="text-sm font-bold text-white mb-3">Payment Method</h2>
        <p className="text-xs text-white/30">No payment method on file. Add one when upgrading your plan.</p>
      </div>

      <div className="rounded-2xl border border-white/8 bg-[#141414] p-6">
        <h2 className="text-sm font-bold text-white mb-3">Invoices</h2>
        <p className="text-xs text-white/30">No invoices yet.</p>
      </div>
    </div>
  )
}
