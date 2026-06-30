'use client'

import { usePathname } from 'next/navigation'
import { Footer } from './footer'

export function ConditionalFooter() {
  const pathname = usePathname()
  const hidden = pathname.startsWith('/dashboard') || pathname.startsWith('/admin')
  if (hidden) return null
  return <Footer />
}
