import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, Zap, Star, Crown } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Choose a plan to list your business, mosque, niyaz service, or event on Shia Connect.',
}

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    period: 'Free forever',
    icon: Zap,
    description: 'Perfect for getting started and testing the platform.',
    features: [
      'Basic listing (name, address, phone)',
      'Show up in search results',
      '1 listing per account',
      'Community support',
    ],
    cta: 'Get Started Free',
    href: '/sign-up',
    highlight: false,
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 29,
    period: 'per month',
    icon: Star,
    description: 'For businesses and niyaz providers ready to grow.',
    features: [
      'Full business profile with photos',
      'Phone, WhatsApp & website links',
      'Up to 3 listings',
      'Event announcements',
      'Analytics dashboard',
      'Priority support',
    ],
    cta: 'Start Standard',
    href: '/sign-up?plan=standard',
    highlight: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 49,
    period: 'per month',
    icon: Crown,
    description: 'Maximum visibility for community centers and established businesses.',
    features: [
      'Everything in Standard',
      'Featured badge on listing',
      'Up to 10 listings',
      'Homepage rotation',
      'Category page priority',
      'Dedicated account manager',
      'Custom analytics reports',
    ],
    cta: 'Start Premium',
    href: '/sign-up?plan=premium',
    highlight: false,
  },
  {
    id: 'spotlight',
    name: 'Spotlight',
    price: 99,
    period: 'per month',
    icon: Crown,
    description: 'Maximum reach — featured everywhere, first in every search.',
    features: [
      'Everything in Premium',
      'Pinned top position in category',
      'Hero banner placement',
      'Social media promotion',
      'Unlimited listings',
      'White-glove onboarding',
      'Monthly performance report',
    ],
    cta: 'Get Spotlight',
    href: '/sign-up?plan=spotlight',
    highlight: false,
  },
]

export default function PricingPage() {
  return (
    <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Header */}
      <div className="text-center mb-14">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[11px] font-semibold tracking-widest uppercase mb-4">
          <Zap className="w-3 h-3" /> Pricing
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
          Simple, Transparent Pricing
        </h1>
        <p className="text-white/45 text-base max-w-xl mx-auto leading-relaxed">
          List your business, niyaz service, mosque, or community center and reach thousands of Shia Muslims in Toronto.
        </p>
      </div>

      {/* Plans grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {plans.map(plan => {
          const Icon = plan.icon
          return (
            <div
              key={plan.id}
              className={`relative rounded-2xl border p-6 flex flex-col transition-all ${
                plan.highlight
                  ? 'border-gold/35 bg-gradient-to-b from-gold/[0.06] to-transparent shadow-[0_0_40px_rgba(201,168,76,0.08)]'
                  : 'border-white/8 bg-[#141414]'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-gold text-black text-[10px] font-bold tracking-widest uppercase">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${plan.highlight ? 'bg-gold/15 border border-gold/25' : 'bg-white/5 border border-white/8'}`}>
                    <Icon className={`w-4 h-4 ${plan.highlight ? 'text-gold' : 'text-white/50'}`} />
                  </div>
                  <span className="text-sm font-bold text-white">{plan.name}</span>
                </div>
                <div className="mb-2">
                  {plan.price === 0 ? (
                    <span className="text-4xl font-bold text-white">Free</span>
                  ) : (
                    <>
                      <span className="text-4xl font-bold text-white">${plan.price}</span>
                      <span className="text-white/35 text-sm ml-1">/mo</span>
                    </>
                  )}
                </div>
                <p className="text-xs text-white/40 leading-relaxed">{plan.description}</p>
              </div>

              <ul className="space-y-2.5 mb-7 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-xs text-white/60">
                    <Check className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-[1px]" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`block text-center py-2.5 rounded-full text-sm font-semibold transition-all ${
                  plan.highlight
                    ? 'bg-gold text-black hover:bg-gold-light shadow-[0_2px_12px_rgba(201,168,76,0.3)]'
                    : 'border border-white/12 text-white hover:border-gold/30 hover:text-gold hover:bg-gold/5'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          )
        })}
      </div>

      {/* Footer note */}
      <p className="text-center text-xs text-white/25 mt-10">
        All plans include a 14-day free trial. No credit card required for Starter. Cancel anytime.
      </p>
    </div>
  )
}
