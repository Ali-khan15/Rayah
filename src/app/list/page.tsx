import type { Metadata } from 'next'
import Link from 'next/link'
import { Building2, UtensilsCrossed, Building, GraduationCap, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'List Your Business',
  description: 'List your business, niyaz service, mosque, or community center on Shia Connect.',
}

const listingTypes = [
  {
    id: 'business',
    icon: Building2,
    title: 'Business',
    description: 'Grocery stores, restaurants, lawyers, doctors, real estate, clothing, and more.',
    href: '/list/business',
    examples: ['Halal Grocery', 'Law Office', 'Medical Clinic', 'Real Estate'],
  },
  {
    id: 'niyaz',
    icon: UtensilsCrossed,
    title: 'Niyaz Provider',
    description: 'Home-based niyaz cooks, catering services, and restaurants offering niyaz.',
    href: '/list/niyaz',
    examples: ['Home Niyaz', 'Catering', 'Restaurant Niyaz'],
  },
  {
    id: 'center',
    icon: Building,
    title: 'Mosque / Center',
    description: 'Mosques, imambargahs, husainiyas, and community centers.',
    href: '/list/center',
    examples: ['Imambargah', 'Mosque', 'Community Centre'],
  },
  {
    id: 'scholar',
    icon: GraduationCap,
    title: 'Scholar / Event',
    description: 'Scholars, speakers, and organizers listing programs and lectures.',
    href: '/list/scholar',
    examples: ['Lecture Series', 'Visiting Scholar', 'Program'],
  },
]

export default function ListPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[11px] font-semibold tracking-widest uppercase mb-4">
          Self-Service Listings
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
          Reach the Community
        </h1>
        <p className="text-white/45 text-base max-w-lg mx-auto leading-relaxed">
          List your business, niyaz service, mosque, or event on Shia Connect and connect with thousands of community members.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        {listingTypes.map(type => {
          const Icon = type.icon
          return (
            <Link
              key={type.id}
              href={type.href}
              className="group flex items-start gap-5 p-6 rounded-2xl border border-white/8 bg-[#141414] hover:border-gold/25 hover:bg-gold/[0.03] transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/8 border border-gold/15 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/15 transition-colors">
                <Icon className="w-6 h-6 text-gold" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-base font-bold text-white group-hover:text-gold transition-colors">{type.title}</h2>
                  <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-gold transition-colors flex-shrink-0" />
                </div>
                <p className="text-sm text-white/45 leading-relaxed mb-3">{type.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {type.examples.map(ex => (
                    <span key={ex} className="text-[10px] px-2 py-0.5 rounded-full bg-white/4 border border-white/8 text-white/35">
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      <div className="text-center">
        <div className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl border border-gold/15 bg-gold/[0.04]">
          <div className="text-sm text-white/60">
            Already listed?{' '}
            <Link href="/sign-in" className="text-gold hover:text-gold-light transition-colors font-medium">
              Sign in to manage your listings
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
