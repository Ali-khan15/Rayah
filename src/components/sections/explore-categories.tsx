import Link from 'next/link'
import {
  Building, Building2, Users, UtensilsCrossed, ShoppingCart,
  Home, Shirt, Stethoscope, Scale, ArrowRight,
} from 'lucide-react'
import { exploreCategories } from '@/lib/data'

const iconMap: Record<string, React.ElementType> = {
  Building, Building2, Users, UtensilsCrossed, ShoppingCart,
  Home, Shirt, Stethoscope, Scale,
}

export function ExploreCategories() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-white">Explore by Category</h2>
        <Link href="/businesses" className="text-[11px] text-gold hover:text-gold-light flex items-center gap-0.5 transition-colors">
          View All <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {exploreCategories.map((cat) => {
          const Icon = iconMap[cat.icon] ?? Building
          return (
            <Link
              key={cat.id}
              href={cat.href}
              className="flex flex-col items-center gap-2 p-3 rounded-xl border border-white/6 bg-[#141414] hover:border-gold/25 hover:bg-gold/[0.04] transition-all group text-center"
            >
              <div className="w-9 h-9 rounded-lg bg-white/4 border border-white/8 flex items-center justify-center group-hover:border-gold/20 group-hover:bg-gold/8 transition-all">
                <Icon className="w-4 h-4 text-white/50 group-hover:text-gold transition-colors" />
              </div>
              <span className="text-[10px] font-medium text-white/55 group-hover:text-white leading-tight transition-colors line-clamp-2">
                {cat.label}
              </span>
            </Link>
          )
        })}

        {/* View All tile */}
        <Link
          href="/businesses"
          className="flex flex-col items-center gap-2 p-3 rounded-xl border border-gold/15 bg-gold/[0.04] hover:bg-gold/[0.08] transition-all group text-center"
        >
          <div className="w-9 h-9 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center">
            <ArrowRight className="w-4 h-4 text-gold" />
          </div>
          <span className="text-[10px] font-medium text-gold leading-tight">View All</span>
        </Link>
      </div>
    </div>
  )
}
