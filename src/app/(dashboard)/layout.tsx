import Link from 'next/link'
import { LayoutDashboard, Building2, BarChart2, Settings, CreditCard, LogOut } from 'lucide-react'

const navItems = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Listings', href: '/dashboard/listings', icon: Building2 },
  { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart2 },
  { label: 'Billing', href: '/dashboard/billing', icon: CreditCard },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-56 bg-[#0d0c0a] border-r border-white/6 flex flex-col fixed top-16 bottom-0">
        <div className="px-4 py-5 border-b border-white/6">
          <div className="text-[10px] font-semibold tracking-widest text-white/30 uppercase">Dashboard</div>
        </div>
        <nav className="flex-1 p-3 space-y-0.5">
          {navItems.map(item => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:text-white hover:bg-white/5 transition-all"
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="p-3 border-t border-white/6">
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-sm font-medium text-white/35 hover:text-white/60 hover:bg-white/5 transition-all">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 ml-56 min-h-screen bg-[#090907] pt-6 px-6 pb-10">
        {children}
      </main>
    </div>
  )
}
