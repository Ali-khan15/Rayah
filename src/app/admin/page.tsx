import { getAdminStats } from '@/actions/admin'
import { Users, CheckCircle, Clock, XCircle } from 'lucide-react'
import Link from 'next/link'

export default async function AdminPage() {
  const stats = await getAdminStats()

  const cards = [
    { label: 'Pending Review', value: stats.pending, icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/20', href: '/admin/pending' },
    { label: 'Approved', value: stats.approved, icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10 border-emerald-400/20', href: '/admin/listings?status=approved' },
    { label: 'Rejected', value: stats.rejected, icon: XCircle, color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/20', href: '/admin/listings?status=rejected' },
    { label: 'Total Users', value: stats.users, icon: Users, color: 'text-gold', bg: 'bg-gold/10 border-gold/20', href: '/admin/users' },
  ]

  return (
    <div className="space-y-8 max-w-[1100px]">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Admin Overview</h1>
        <p className="text-white/40 text-sm">Manage listings, users, and platform settings</p>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map(card => {
          const Icon = card.icon
          return (
            <Link key={card.label} href={card.href}
              className={`p-5 rounded-2xl border ${card.bg} hover:scale-[1.01] transition-transform group`}
            >
              <div className={`w-9 h-9 rounded-xl border ${card.bg} flex items-center justify-center mb-4`}>
                <Icon className={`w-4.5 h-4.5 ${card.color}`} />
              </div>
              <div className={`text-3xl font-bold ${card.color} mb-1`}>{card.value}</div>
              <div className="text-xs text-white/40">{card.label}</div>
            </Link>
          )
        })}
      </div>

      {stats.pending > 0 && (
        <div className="rounded-2xl border border-yellow-400/20 bg-yellow-400/[0.04] p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-yellow-300">
              {stats.pending} listing{stats.pending !== 1 ? 's' : ''} awaiting review
            </p>
            <p className="text-xs text-white/40 mt-0.5">Review and approve or reject submissions</p>
          </div>
          <Link href="/admin/pending" className="px-4 py-2 rounded-full bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 text-xs font-semibold hover:bg-yellow-400/20 transition-colors">
            Review Now
          </Link>
        </div>
      )}
    </div>
  )
}
