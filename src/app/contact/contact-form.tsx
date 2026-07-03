'use client'

import { useState, useTransition } from 'react'
import { Mail, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react'

const topics = [
  'General Inquiry',
  'List My Business / Mosque / Center',
  'Event Submission',
  'Report an Issue',
  'Advertising & Sponsorship',
  'Partnership Opportunity',
  'Technical Support',
  'Other',
]

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const form = e.currentTarget
    const data = new FormData(form)
    const name = data.get('name') as string
    const email = data.get('email') as string
    const subject = data.get('subject') as string
    const message = data.get('message') as string

    if (!name || !email || !subject || !message) {
      setError('Please fill in all fields.')
      return
    }

    startTransition(async () => {
      await new Promise(r => setTimeout(r, 800))
      setSubmitted(true)
    })
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
          <CheckCircle className="w-7 h-7 text-emerald-400" />
        </div>
        <h2 className="text-xl font-semibold text-white">Message Received</h2>
        <p className="text-white/50 text-sm max-w-xs leading-relaxed">
          Thank you for reaching out. We&apos;ll respond to your inquiry within 24–48 hours, insha&apos;Allah.
        </p>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-[1fr_340px] gap-10">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            {error}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-white/45 mb-1.5">Full Name</label>
            <input
              name="name"
              type="text"
              required
              placeholder="Your name"
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/45 mb-1.5">Email Address</label>
            <input
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-white/45 mb-1.5">Topic</label>
          <select
            name="subject"
            required
            defaultValue=""
            className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white focus:outline-none focus:border-gold/30 transition-all appearance-none"
          >
            <option value="" disabled className="bg-[#111]">Select a topic…</option>
            {topics.map(t => (
              <option key={t} value={t} className="bg-[#111]">{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-white/45 mb-1.5">Message</label>
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Tell us more about how we can help…"
            className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 px-7 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-yellow-400 transition-colors shadow-[0_2px_16px_rgba(201,168,76,0.3)] disabled:opacity-60"
        >
          <Send className="w-3.5 h-3.5" />
          {isPending ? 'Sending…' : 'Send Message'}
        </button>
      </form>

      {/* Info sidebar */}
      <div className="space-y-4">
        {[
          {
            icon: Mail,
            title: 'Email Us',
            lines: ['hello@shiaconnect.ca', 'listings@shiaconnect.ca'],
            sub: 'General & listing inquiries',
          },
          {
            icon: MapPin,
            title: 'Based In',
            lines: ['Toronto, Ontario', 'Canada'],
            sub: 'Serving the global Shia community',
          },
          {
            icon: Clock,
            title: 'Response Time',
            lines: ['24–48 hours'],
            sub: 'Mon–Fri, excluding Islamic holidays',
          },
        ].map(card => {
          const Icon = card.icon
          return (
            <div key={card.title} className="p-5 rounded-2xl bg-white/[0.02] border border-white/6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-gold" />
                </div>
                <span className="text-sm font-semibold text-white">{card.title}</span>
              </div>
              <div className="space-y-0.5 mb-1">
                {card.lines.map(l => (
                  <p key={l} className="text-sm text-white/60">{l}</p>
                ))}
              </div>
              <p className="text-xs text-white/30">{card.sub}</p>
            </div>
          )
        })}

        <div className="p-5 rounded-2xl border border-gold/15 bg-gold/[0.04]">
          <p className="text-xs font-semibold text-gold mb-2">List Your Organization</p>
          <p className="text-xs text-white/45 leading-relaxed">
            Want to add your mosque, business, or niyaz service to Shia Connect? Sign up for free and submit your listing for review.
          </p>
          <a href="/sign-up" className="mt-3 inline-block text-xs font-semibold text-gold hover:text-yellow-400 transition-colors">
            Get started →
          </a>
        </div>
      </div>
    </div>
  )
}
