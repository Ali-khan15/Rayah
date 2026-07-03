import type { Metadata } from 'next'
import Link from 'next/link'
import { HelpCircle, Search, Building2, Calendar, User, CreditCard, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Help Center — Shia Connect',
  description:
    'Find answers to common questions about Shia Connect — how to list your mosque or business, submit events, manage your account, and more.',
  openGraph: {
    title: 'Help Center — Shia Connect',
    url: 'https://shiaconnect.ca/help',
  },
}

const categories = [
  { icon: Search, label: 'Getting Started', id: 'getting-started' },
  { icon: Building2, label: 'Listings', id: 'listings' },
  { icon: Calendar, label: 'Events', id: 'events' },
  { icon: User, label: 'Accounts', id: 'accounts' },
  { icon: CreditCard, label: 'Billing', id: 'billing' },
]

const faqs: Record<string, { q: string; a: string }[]> = {
  'getting-started': [
    {
      q: 'What is Shia Connect?',
      a: 'Shia Connect is a community platform that helps Shia Muslims worldwide discover local events, find mosques and Islamic centers, connect with halal businesses, and locate niyaz providers — all filtered by city.',
    },
    {
      q: 'Is Shia Connect free to use?',
      a: 'Yes. Browsing Shia Connect is completely free. You can discover events, mosques, businesses, and niyaz providers without creating an account. Creating an account and submitting a basic listing is also free. Premium listing plans with enhanced visibility are available for a monthly fee.',
    },
    {
      q: 'What cities does Shia Connect cover?',
      a: 'Shia Connect supports 60+ cities worldwide including Toronto, London, Houston, Karachi, Lahore, Baghdad, Karbala, Dubai, Dearborn, Birmingham, and many more. If your city is not listed, you can type it manually in the city selector or contact us to have it added.',
    },
    {
      q: 'How do I change my city?',
      a: 'Click the city selector in the top navigation bar (it shows your current city with a globe icon). Search for or select your city from the list, and the platform will immediately show content relevant to your chosen location.',
    },
  ],
  listings: [
    {
      q: 'How do I list my mosque, business, or niyaz service?',
      a: 'Create a free account, then visit the relevant listing form: /list/business for businesses, /list/center for mosques and Islamic centers, or /list/niyaz for niyaz providers. Fill out the form and submit — an administrator will review your listing, typically within 24–48 hours.',
    },
    {
      q: 'How long does listing approval take?',
      a: 'Our team reviews all submitted listings within 24–48 hours, insha\'Allah. You will receive an email notification when your listing is approved or if we need additional information.',
    },
    {
      q: 'What information should I include in my listing?',
      a: 'Include your organization name, full address, phone number, a clear description of what you offer, your website (if available), and high-quality images. The more complete your listing, the more trust it builds with community members.',
    },
    {
      q: 'Can I update my listing after it is approved?',
      a: 'Yes. Log in to your dashboard and navigate to your listing to make edits. Significant changes may trigger a brief re-review to ensure accuracy.',
    },
    {
      q: 'Why was my listing rejected?',
      a: 'Listings are rejected if they contain inaccurate information, do not serve the Shia Muslim community, violate our community standards, or fall into prohibited categories (alcohol, gambling, adult content). You will receive an email explaining the reason, and you are welcome to resubmit after addressing the issue.',
    },
    {
      q: 'Is my listing visible internationally?',
      a: 'Yes. Once approved, your listing is discoverable by all Shia Connect users worldwide. It will appear prominently to users who have selected your city, and is also searchable globally.',
    },
  ],
  events: [
    {
      q: 'How do I submit an event?',
      a: 'From your dashboard, select "Add Event." Provide the event title, date, time, location, type (majlis, lecture, program, etc.), language, and any speaker details. Events go through the same approval process as listings.',
    },
    {
      q: 'What types of events can I submit?',
      a: 'You can submit Muharram majalis, Arbaeen programs, Islamic lectures, youth programs, ladies events, Quran classes, community gatherings, and other Shia Islamic programs. Events must be open to the community or at minimum relevant to community members.',
    },
    {
      q: 'How far in advance should I submit an event?',
      a: 'We recommend submitting events at least 72 hours before they begin to allow time for review and maximum visibility. For major events like Ashura or Arbaeen programs, submit 1–2 weeks in advance.',
    },
    {
      q: 'Can I edit an event after submission?',
      a: 'Yes. You can update event details from your dashboard at any time. Changes to time, date, or location of an approved event will trigger a quick re-review.',
    },
  ],
  accounts: [
    {
      q: 'How do I create an account?',
      a: 'Click "Sign Up" in the navigation bar. Enter your name, email, and a strong password, then select your account type (Community Member, Business Owner, Niyaz Provider, or Mosque/Center). You will receive a confirmation email — click the link to activate your account.',
    },
    {
      q: 'I did not receive my confirmation email. What should I do?',
      a: 'Check your spam or junk folder first. If it is not there, wait 5 minutes and check again. If you still have not received it, contact us at hello@shiaconnect.ca with your registered email address and we will resend it.',
    },
    {
      q: 'How do I reset my password?',
      a: 'Click "Sign In" and then "Forgot password?" Enter your registered email address and we will send a password reset link. The link expires after 1 hour for security.',
    },
    {
      q: 'How do I delete my account?',
      a: 'Contact us at hello@shiaconnect.ca with the subject line "Account Deletion Request" from your registered email. We will process your request within 30 days and confirm deletion once complete.',
    },
  ],
  billing: [
    {
      q: 'What are the paid listing plans?',
      a: 'Shia Connect offers Standard, Premium, and Spotlight plans for businesses and organizations that want enhanced visibility, priority placement, and promotional features. Visit the Pricing page for current plan details and pricing.',
    },
    {
      q: 'How is payment processed?',
      a: 'All payments are processed securely via Stripe. We accept major credit and debit cards. We do not store your payment card details on our servers.',
    },
    {
      q: 'Can I cancel my subscription?',
      a: 'Yes. You can cancel your subscription at any time from your account dashboard. Your listing will remain on the paid plan until the end of the current billing period, then revert to the free tier.',
    },
    {
      q: 'Do you offer discounts for mosques and non-profits?',
      a: 'Yes. Registered mosques, imambargahs, and non-profit Islamic organizations may be eligible for reduced or waived subscription fees. Contact us at hello@shiaconnect.ca with your organization details to discuss.',
    },
  ],
}

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-[#080706]">
      {/* Hero */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/[0.04] via-transparent to-transparent pointer-events-none" />
        <div className="max-w-2xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 mb-6">
            <HelpCircle className="w-3.5 h-3.5 text-gold" />
            <span className="text-[11px] tracking-widest text-gold uppercase font-semibold">Help Center</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            How Can We <span className="text-gold">Help You?</span>
          </h1>
          <p className="text-white/50 text-base leading-relaxed">
            Find answers to common questions about using Shia Connect, submitting listings, managing events, and more.
          </p>
        </div>
      </section>

      {/* Category nav */}
      <section className="py-8 px-4 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => {
              const Icon = cat.icon
              return (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-sm text-white/55 hover:text-gold hover:border-gold/25 hover:bg-gold/5 transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.label}
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ sections */}
      <section className="py-10 px-4 border-t border-white/5">
        <div className="max-w-3xl mx-auto space-y-14">
          {categories.map(cat => {
            const Icon = cat.icon
            const items = faqs[cat.id] ?? []
            return (
              <div key={cat.id} id={cat.id} className="scroll-mt-24">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-gold" />
                  </div>
                  <h2 className="text-lg font-bold text-white">{cat.label}</h2>
                </div>
                <div className="space-y-3">
                  {items.map((item, i) => (
                    <details key={i} className="group rounded-xl border border-white/8 bg-white/[0.02] overflow-hidden">
                      <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none text-sm font-medium text-white/75 group-open:text-white transition-colors">
                        {item.q}
                        <ChevronRight className="w-4 h-4 text-white/30 flex-shrink-0 transition-transform group-open:rotate-90" />
                      </summary>
                      <div className="px-5 pb-4 pt-1">
                        <p className="text-sm text-white/50 leading-relaxed">{item.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Still need help */}
      <section className="py-12 px-4 border-t border-white/5">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-xl font-bold text-white mb-3">Still Need Help?</h2>
          <p className="text-white/45 text-sm mb-6 leading-relaxed">
            If you could not find the answer you were looking for, our team is happy to assist. Reach out and we will get back to you within 24–48 hours, insha&apos;Allah.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-yellow-400 transition-colors shadow-[0_2px_16px_rgba(201,168,76,0.3)]">
            Contact Support
          </Link>
        </div>
      </section>
    </main>
  )
}
