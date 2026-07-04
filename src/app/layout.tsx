import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { NavbarServer } from '@/components/layout/navbar-server'
import { ConditionalFooter } from '@/components/layout/conditional-footer'
import { TimezoneDetector } from '@/components/timezone-detector'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: "Shia Connect | Toronto's Shia Muslim Community Platform",
    template: '%s | Shia Connect',
  },
  description:
    "Discover Toronto's Shia Muslim community. Find events, majalis, community centres, halal businesses, niyaz providers, and visiting scholars — all in one premium platform.",
  keywords: [
    'Shia',
    'Muslim',
    'Toronto',
    'Community',
    'Events',
    'Majalis',
    'Niyaz',
    'Islamic',
    'Imambargah',
    'Halal',
    'GTA',
    'Ontario',
  ],
  authors: [{ name: 'Shia Connect' }],
  creator: 'Shia Connect',
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://shiaconnect.ca',
    siteName: 'Shia Connect',
    title: "Shia Connect | Toronto's Shia Muslim Community Platform",
    description:
      "Your premium gateway to discover Toronto's Shia community — events, centres, businesses & niyaz.",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shia Connect',
    description: "Toronto's Shia Muslim Community Platform",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-[#0a0a0a] text-white min-h-screen flex flex-col antialiased">
        <TimezoneDetector />
        <NavbarServer />
        <main className="flex-1 pt-16">
          {children}
        </main>
        <ConditionalFooter />
      </body>
    </html>
  )
}
