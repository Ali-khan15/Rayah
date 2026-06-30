'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Events', href: '/events' },
  { label: 'Centers', href: '/centers' },
  { label: 'Mosques', href: '/mosques' },
  { label: 'Niyaz', href: '/niyaz' },
  { label: 'Businesses', href: '/businesses' },
  { label: 'Scholars', href: '/scholars' },
]

function HamsaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 54 54" className={className} fill="none">
      <circle cx="27" cy="27" r="25.5" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
      <path
        d="M27 44 C20 44 15 39 15 32 L15 24 C15 21.8 16.6 20 18.5 20 C20.4 20 22 21.8 22 24 L22 19 C22 16.8 23.6 15 25.5 15 C27.4 15 29 16.8 29 19 L29 17 C29 14.8 30.6 13 32.5 13 C34.4 13 36 14.8 36 17 L36 20 C36 17.8 37.6 16 39.5 16 C41.4 16 43 17.8 43 20 L43 32 C43 39 38 44 31 44 Z"
        fill="currentColor"
        opacity="0.95"
      />
      <ellipse cx="29" cy="32" rx="3.5" ry="2.5" stroke="#0a0a0a" strokeWidth="1" fill="none" />
      <circle cx="29" cy="32" r="1.2" fill="#0a0a0a" />
    </svg>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  return (
    <>
      <header className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#0a0908]/96 backdrop-blur-xl border-b border-gold/10 shadow-[0_2px_24px_rgba(0,0,0,0.6)]'
          : 'bg-[#0a0908]/90 backdrop-blur-md border-b border-white/5'
      )}>
        <div className="max-w-[1520px] mx-auto px-4 sm:px-5">
          <div className="flex items-center h-[62px] gap-6">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
              <div className="w-11 h-11 text-gold transition-transform group-hover:scale-105">
                <HamsaIcon className="w-full h-full" />
              </div>
              <div>
                <div className="text-[13px] font-bold tracking-[0.2em] text-gold uppercase leading-none">
                  Shia Connect
                </div>
                <div className="text-[8px] tracking-[0.18em] text-white/35 uppercase mt-[2px]">
                  Connecting the Shia Community
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden xl:flex items-center gap-0.5 flex-1">
              {navLinks.map(link => {
                const active = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'relative px-3.5 py-2 text-[13px] font-medium rounded-md transition-all duration-150',
                      active ? 'text-gold' : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute bottom-0 left-3.5 right-3.5 h-px bg-gold rounded-full"
                      />
                    )}
                  </Link>
                )
              })}
              <button className="flex items-center gap-1 px-3.5 py-2 text-[13px] font-medium text-white/60 hover:text-white hover:bg-white/[0.04] rounded-md transition-all">
                More <ChevronDown className="w-3 h-3" />
              </button>
            </nav>

            {/* Right side */}
            <div className="hidden xl:flex items-center gap-2 ml-auto">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] text-white/55 hover:text-white hover:bg-white/5 transition-all border border-white/8">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                Toronto, ON
                <ChevronDown className="w-3 h-3" />
              </button>
              <Link
                href="/sign-in"
                className="px-4 py-1.5 text-[13px] font-medium text-white/70 hover:text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="px-5 py-1.5 rounded-full bg-gold text-black text-[13px] font-semibold hover:bg-gold-light transition-colors shadow-[0_2px_12px_rgba(201,168,76,0.3)]"
              >
                Sign Up
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(v => !v)}
              className="xl:hidden ml-auto p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/70 xl:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-[300px] bg-[#0d0c0a] border-l border-white/8 flex flex-col xl:hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/6">
                <span className="text-xs tracking-widest text-gold uppercase font-semibold">Navigation</span>
                <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg hover:bg-white/5 text-white/50">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="flex-1 px-4 py-4 space-y-0.5 overflow-y-auto">
                {[...navLinks, { label: 'More', href: '#' }].map(link => {
                  const active = pathname === link.href
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        'flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-all',
                        active
                          ? 'bg-gold/10 text-gold border border-gold/20'
                          : 'text-white/60 hover:text-white hover:bg-white/5'
                      )}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </nav>
              <div className="p-4 space-y-2.5 border-t border-white/6">
                <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm text-white/55 border border-white/10 hover:border-gold/20 transition-all">
                  <MapPin className="w-3.5 h-3.5 text-gold" /> Toronto, ON <ChevronDown className="w-3 h-3" />
                </button>
                <Link href="/sign-in" className="block w-full text-center py-2.5 rounded-xl text-sm text-white/70 border border-white/10 hover:border-white/20 transition-all">
                  Sign In
                </Link>
                <Link href="/sign-up" className="block w-full text-center py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors">
                  Sign Up
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
