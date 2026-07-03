import type { Metadata } from 'next'
import Link from 'next/link'
import { Globe, Users, Building2, Calendar, UtensilsCrossed, Star } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Shia Connect — The Global Shia Muslim Community Platform',
  description:
    'Learn about Shia Connect — the premier digital platform connecting Shia Muslims worldwide with local events, mosques, centers, businesses, and niyaz providers.',
  openGraph: {
    title: 'About Shia Connect',
    description:
      'Discover how Shia Connect bridges the global Shia Muslim community through technology, culture, and faith.',
    url: 'https://shiaconnect.ca/about',
  },
}

const pillars = [
  {
    icon: Calendar,
    title: 'Events & Majalis',
    desc: 'Discover Muharram processions, Arbaeen gatherings, weekly majalis, youth programs, and community announcements — all in one place.',
  },
  {
    icon: Building2,
    title: 'Mosques & Centers',
    desc: 'Find imambargahs, husainiyas, Islamic centers, and mosques near you with prayer times, contact details, and upcoming events.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Niyaz & Caterers',
    desc: 'Connect with trusted niyaz providers and halal caterers who serve the community with authentic, faith-driven hospitality.',
  },
  {
    icon: Users,
    title: 'Business Directory',
    desc: 'Support Shia-owned businesses and find community-trusted services — from halal grocers and lawyers to doctors and real estate professionals.',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#080706]">
      {/* Hero */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/[0.04] via-transparent to-transparent pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 mb-6">
            <Globe className="w-3.5 h-3.5 text-gold" />
            <span className="text-[11px] tracking-widest text-gold uppercase font-semibold">Our Story</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
            Connecting the Global<br />
            <span className="text-gold">Shia Muslim Community</span>
          </h1>
          <p className="text-white/55 text-lg leading-relaxed max-w-2xl mx-auto">
            Shia Connect was born from a simple belief: every member of the Shia Muslim community, wherever they live in the world, deserves effortless access to the events, institutions, businesses, and services that reflect their faith and culture.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-4 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-white/55 leading-relaxed mb-4">
                We built Shia Connect to be the digital home of the Shia Muslim community worldwide. Whether you are a student arriving in a new city, a business owner wanting to reach your community, or a mosque coordinator sharing upcoming programs — Shia Connect gives you the tools to be found and to connect.
              </p>
              <p className="text-white/55 leading-relaxed">
                Our platform is fully self-service. Businesses, niyaz providers, mosques, and community centers can list themselves directly — no middlemen, no delays. Every listing goes through a brief review to maintain quality, then becomes discoverable to Shia Muslims in your city and around the world.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Cities Worldwide', value: '60+' },
                { label: 'Listing Categories', value: '4' },
                { label: 'Community Members', value: 'Growing' },
                { label: 'Languages Supported', value: 'Multi' },
              ].map(stat => (
                <div key={stat.label} className="flex items-center justify-between px-5 py-3.5 rounded-xl bg-white/[0.03] border border-white/6">
                  <span className="text-sm text-white/50">{stat.label}</span>
                  <span className="text-lg font-bold text-gold">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 px-4 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white mb-3">What Shia Connect Offers</h2>
            <p className="text-white/45 text-sm max-w-xl mx-auto">Everything the Shia Muslim community needs — events, prayer spaces, food, and trusted businesses — unified under one roof.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {pillars.map(p => {
              const Icon = p.icon
              return (
                <div key={p.title} className="p-6 rounded-2xl bg-white/[0.02] border border-white/6 hover:border-gold/15 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{p.title}</h3>
                  <p className="text-sm text-white/45 leading-relaxed">{p.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 px-4 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <div className="relative p-8 sm:p-10 rounded-3xl border border-gold/15 bg-gradient-to-br from-gold/[0.05] to-transparent">
            <Star className="w-5 h-5 text-gold mb-5" />
            <h2 className="text-2xl font-bold text-white mb-4">Our Vision for the Community</h2>
            <p className="text-white/55 leading-relaxed mb-4">
              We envision a world where no Shia Muslim feels disconnected from their community — whether they are in Toronto, London, Lahore, or Lagos. Shia Connect is being built to scale globally, with city-level filtering so local content surfaces first, and a community-first moderation model that keeps the directory trustworthy.
            </p>
            <p className="text-white/55 leading-relaxed">
              Our platform grows stronger with every mosque that registers, every business that lists, and every community member that joins. We are grateful to every contributor who has helped build what Shia Connect is today.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sign-up" className="px-6 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-yellow-400 transition-colors">
                Join the Community
              </Link>
              <Link href="/contact" className="px-6 py-2.5 rounded-full border border-white/15 text-white/70 text-sm font-medium hover:border-gold/30 hover:text-white transition-all">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
