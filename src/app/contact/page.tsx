import type { Metadata } from 'next'
import { Mail } from 'lucide-react'
import { ContactForm } from './contact-form'

export const metadata: Metadata = {
  title: 'Contact Shia Connect — Get in Touch With Our Team',
  description:
    'Reach out to the Shia Connect team for listing inquiries, event submissions, advertising, partnerships, or general support. We respond within 24–48 hours.',
  openGraph: {
    title: 'Contact Shia Connect',
    description: 'Get in touch with the Shia Connect team.',
    url: 'https://shiaconnect.ca/contact',
  },
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#080706]">
      {/* Hero */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/[0.04] via-transparent to-transparent pointer-events-none" />
        <div className="max-w-2xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 mb-6">
            <Mail className="w-3.5 h-3.5 text-gold" />
            <span className="text-[11px] tracking-widest text-gold uppercase font-semibold">Contact Us</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            We&apos;d Love to <span className="text-gold">Hear from You</span>
          </h1>
          <p className="text-white/50 text-base leading-relaxed">
            Whether you want to list your business, have a question about an event, or simply want to say Salam — reach out and we will get back to you within 24–48 hours.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <ContactForm />
        </div>
      </section>
    </main>
  )
}
