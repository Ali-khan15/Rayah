import Link from 'next/link'
import { Mail, MapPin } from 'lucide-react'

const footerLinks = {
  Discover: [
    { label: 'Events & Majalis', href: '/events' },
    { label: 'Mosques / Centers', href: '/centers' },
    { label: 'Businesses', href: '/businesses' },
    { label: 'Niyaz / Caterers', href: '/niyaz' },
  ],
  Platform: [
    { label: 'List Your Business', href: '/list/business' },
    { label: 'Niyaz Provider', href: '/list/niyaz' },
    { label: 'Submit an Event', href: '/list/event' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Advertise', href: '/advertise' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Help Center', href: '/help' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
}

const legalLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Help Center', href: '/help' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
]

function HamsaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 54 54" className={className} fill="none">
      <circle cx="27" cy="27" r="25.5" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
      <path d="M27 44 C20 44 15 39 15 32 L15 24 C15 21.8 16.6 20 18.5 20 C20.4 20 22 21.8 22 24 L22 19 C22 16.8 23.6 15 25.5 15 C27.4 15 29 16.8 29 19 L29 17 C29 14.8 30.6 13 32.5 13 C34.4 13 36 14.8 36 17 L36 20 C36 17.8 37.6 16 39.5 16 C41.4 16 43 17.8 43 20 L43 32 C43 39 38 44 31 44 Z" fill="currentColor" opacity="0.95" />
      <ellipse cx="29" cy="32" rx="3.5" ry="2.5" stroke="#0a0a0a" strokeWidth="1" fill="none" />
      <circle cx="29" cy="32" r="1.2" fill="#0a0a0a" />
    </svg>
  )
}

const socialLinks = [
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.41 19.1C5.12 19.56 12 19.56 12 19.56s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95 29 29 0 00.46-5.33 29 29 0 00-.46-5.4z" />
        <polygon points="9.75,15.02 15.5,11.75 9.75,8.48" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'X (Twitter)',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#080706]">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-5 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 text-gold">
                <HamsaIcon className="w-full h-full" />
              </div>
              <div>
                <div className="text-sm font-bold tracking-[0.18em] text-gold uppercase leading-none">Shia Connect</div>
                <div className="text-[9px] text-white/30 tracking-widest mt-[2px]">CONNECTING THE SHIA COMMUNITY</div>
              </div>
            </Link>

            <p className="text-sm text-white/45 leading-relaxed max-w-xs mb-5">
              Your premium gateway to discover the global Shia Muslim community — events, mosques, centers, businesses, and more.
            </p>

            <div className="space-y-1.5 text-xs text-white/35 mb-6">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold/50" />
                Toronto, Ontario, Canada
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gold/50" />
                hello@shiaconnect.ca
              </div>
            </div>

            <div className="flex items-center gap-2">
              {socialLinks.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-white/45 hover:text-gold hover:border-gold/25 hover:bg-gold/5 transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-[10px] font-semibold tracking-[0.15em] text-white/35 uppercase mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/50 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-5 border-t border-white/5">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mb-4">
            {legalLinks.map(link => (
              <Link key={link.href} href={link.href} className="text-[11px] text-white/30 hover:text-white/60 transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-[11px] text-white/20">© {new Date().getFullYear()} Shia Connect. All rights reserved.</p>
            <p className="text-[11px] text-white/20">Built with care for the global Shia community</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
