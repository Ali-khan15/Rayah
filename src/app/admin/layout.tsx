'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, List, CheckCircle, Users, Settings } from 'lucide-react'

const navItems = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/admin/listings', label: 'All Listings', icon: List },
  { href: '/admin/pending', label: 'Pending Review', icon: CheckCircle },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
]

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 border-r border-white/8 bg-[#0e0e0e] flex flex-col gap-1 p-4 shrink-0">
        <div className="px-2 pb-4 mb-2 border-b border-white/8">
          <span className="text-[10px] font-bold tracking-widest text-white/30 uppercase">Admin Panel</span>
        </div>
        {navItems.map(item => {
          const Icon = item.icon
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                active
                  ? 'bg-gold/10 text-gold border border-gold/20'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </Link>
          )
        })}
        <div className="mt-auto pt-4 border-t border-white/8">
          <Link href="/dashboard" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-white/30 hover:text-white transition-all">
            ← Back to Dashboard
          </Link>
        </div>
      </aside>
      <main className="flex-1 overflow-auto p-6">{children}</main>
    </div>
  )
}
