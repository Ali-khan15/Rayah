'use client'

import { useState, useTransition } from 'react'
import { Calendar, MapPin, Clock, FileText, AlertCircle, CheckCircle, Moon, BookOpen, Users, BookMarked, Globe, Flame, Heart, MoreHorizontal, User, Sparkles } from 'lucide-react'
import { submitEvent } from '@/actions/events'

const EVENT_TYPES = [
  { label: 'Majlis', icon: Moon },
  { label: 'Lecture', icon: BookOpen },
  { label: 'Youth Program', icon: Users },
  { label: 'Quran Class', icon: BookMarked },
  { label: 'Community Program', icon: Globe },
  { label: 'Ashura / Muharram', icon: Flame },
  { label: 'Arbaeen', icon: Heart },
  { label: 'Other', icon: MoreHorizontal },
]
const AUDIENCE = [
  { label: 'Gents', icon: User },
  { label: 'Ladies', icon: Sparkles },
  { label: 'Co-ed', icon: Users },
]
const LANGUAGES = ['English', 'Urdu', 'Arabic', 'Punjabi', 'Farsi', 'Gujarati', 'Other']
const STEPS = ['Details', 'Date & Time', 'Location', 'Review']

type FormData = {
  title: string
  type: string
  audience: string
  language: string
  speaker: string
  description: string
  date: string
  time: string
  address: string
  city: string
  country: string
}

const EMPTY: FormData = {
  title: '', type: '', audience: '', language: 'English', speaker: '',
  description: '', date: '', time: '', address: '', city: '', country: '',
}

export function EventListingForm() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormData>(EMPTY)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [isPending, startTransition] = useTransition()

  function set(field: keyof FormData, value: string) {
    setForm(f => ({ ...f, [field]: value }))
  }

  function next() { setError(''); setStep(s => s + 1) }
  function back() { setStep(s => s - 1) }

  function validate(): string {
    if (step === 0) {
      if (!form.title.trim()) return 'Event title is required.'
      if (!form.type) return 'Please select an event type.'
      if (!form.audience) return 'Please select the audience (Gents, Ladies, or Co-ed).'
    }
    if (step === 1) {
      if (!form.date) return 'Date is required.'
      if (!form.time) return 'Time is required.'
    }
    if (step === 2) {
      if (!form.address.trim()) return 'Address is required.'
      if (!form.city.trim()) return 'City is required.'
      if (!form.country.trim()) return 'Country is required.'
    }
    return ''
  }

  function handleNext() {
    const err = validate()
    if (err) { setError(err); return }
    next()
  }

  function handleSubmit() {
    const err = validate()
    if (err) { setError(err); return }
    setError('')
    startTransition(async () => {
      const result = await submitEvent(form)
      if ('error' in result) { setError(result.error); return }
      setDone(true)
    })
  }

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
          <CheckCircle className="w-7 h-7 text-emerald-400" />
        </div>
        <h2 className="text-xl font-semibold text-white">Event Submitted!</h2>
        <p className="text-white/50 text-sm max-w-xs leading-relaxed">
          Your event is under review. We typically approve within 24 hours. It will appear on the events page once approved.
        </p>
      </div>
    )
  }

  return (
    <div>
      {/* Step indicators */}
      <div className="flex items-center gap-0 mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className={`flex items-center gap-2 ${i <= step ? 'text-gold' : 'text-white/25'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold border transition-all ${
                i < step ? 'bg-gold border-gold text-black' :
                i === step ? 'border-gold text-gold' :
                'border-white/15 text-white/25'
              }`}>
                {i < step ? '✓' : i + 1}
              </div>
              <span className="text-[11px] font-medium hidden sm:block">{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-px mx-3 ${i < step ? 'bg-gold/40' : 'bg-white/8'}`} />
            )}
          </div>
        ))}
      </div>

      {error && (
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs mb-5">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Step 0 — Details */}
      {step === 0 && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-white/45 mb-1.5">Event Title *</label>
            <div className="relative">
              <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
              <input value={form.title} onChange={e => set('title', e.target.value)}
                placeholder="e.g. Weekly Majlis — Imam Hussein (AS)"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-white/45 mb-2">Event Type *</label>
            <div className="grid grid-cols-3 gap-2">
              {EVENT_TYPES.map(({ label, icon: Icon }) => {
                const active = form.type === label
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => set('type', label)}
                    className={`flex flex-col items-start gap-1.5 p-3 rounded-xl border text-left transition-all ${
                      active
                        ? 'border-gold/35 bg-gold/[0.08]'
                        : 'border-white/8 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-gold' : 'text-white/30'}`} />
                    <span className={`text-[11px] font-semibold leading-tight ${active ? 'text-white' : 'text-white/45'}`}>
                      {label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-white/45 mb-2">Audience *</label>
            <div className="grid grid-cols-3 gap-2">
              {AUDIENCE.map(({ label, icon: Icon }) => {
                const active = form.audience === label
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => set('audience', label)}
                    className={`flex flex-col items-start gap-1.5 p-3 rounded-xl border text-left transition-all ${
                      active ? 'border-gold/35 bg-gold/[0.08]' : 'border-white/8 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-gold' : 'text-white/30'}`} />
                    <span className={`text-[11px] font-semibold leading-tight ${active ? 'text-white' : 'text-white/45'}`}>
                      {label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-white/45 mb-1.5">Language</label>
            <select value={form.language} onChange={e => set('language', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white focus:outline-none focus:border-gold/30 transition-all appearance-none"
            >
              {LANGUAGES.map(l => <option key={l} value={l} className="bg-[#111]">{l}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-white/45 mb-1.5">Speaker / Scholar <span className="text-white/25">(optional)</span></label>
            <input value={form.speaker} onChange={e => set('speaker', e.target.value)}
              placeholder="e.g. Maulana Ali Hussain"
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-white/45 mb-1.5">Description <span className="text-white/25">(optional)</span></label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)}
              rows={3} placeholder="Brief description of the event…"
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all resize-none"
            />
          </div>
        </div>
      )}

      {/* Step 1 — Date & Time */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-white/45 mb-1.5">Date *</label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25 pointer-events-none" />
                <input type="date" value={form.date} onChange={e => set('date', e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white focus:outline-none focus:border-gold/30 transition-all [color-scheme:dark]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/45 mb-1.5">Time *</label>
              <div className="relative">
                <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25 pointer-events-none" />
                <input type="time" value={form.time} onChange={e => set('time', e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white focus:outline-none focus:border-gold/30 transition-all [color-scheme:dark]"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 2 — Location */}
      {step === 2 && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-white/45 mb-1.5">Address *</label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
              <input value={form.address} onChange={e => set('address', e.target.value)}
                placeholder="Street address or venue name"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
              />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-white/45 mb-1.5">City *</label>
              <input value={form.city} onChange={e => set('city', e.target.value)}
                placeholder="e.g. Toronto"
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white/45 mb-1.5">Country *</label>
              <input value={form.country} onChange={e => set('country', e.target.value)}
                placeholder="e.g. Canada"
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 3 — Review */}
      {step === 3 && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white">Review & Submit</h2>
          <div className="rounded-xl border border-white/6 p-4 bg-white/[0.02] space-y-3 text-xs text-white/60">
            <div><span className="text-white/35">Title: </span><span className="text-white">{form.title}</span></div>
            <div><span className="text-white/35">Type: </span>{form.type}</div>
            <div><span className="text-white/35">Audience: </span>{form.audience}</div>
            <div><span className="text-white/35">Language: </span>{form.language}</div>
            {form.speaker && <div><span className="text-white/35">Speaker: </span>{form.speaker}</div>}
            <div><span className="text-white/35">Date: </span>{form.date} at {form.time}</div>
            <div><span className="text-white/35">Location: </span>{form.address}, {form.city}, {form.country}</div>
          </div>
          <div className="rounded-xl border border-gold/15 bg-gold/[0.04] p-4">
            <p className="text-xs text-white/55 leading-relaxed">
              Your event will be reviewed within <strong className="text-white">24 hours</strong>. You&apos;ll receive an email once it&apos;s approved and live on the events page.
            </p>
          </div>
        </div>
      )}

      {/* Nav buttons */}
      <div className="flex items-center justify-between mt-8 pt-5 border-t border-white/6">
        {step > 0 ? (
          <button onClick={back} className="px-5 py-2 rounded-xl text-sm text-white/50 border border-white/10 hover:border-white/20 transition-all">
            Back
          </button>
        ) : <div />}

        {step < STEPS.length - 1 ? (
          <button onClick={handleNext} className="px-6 py-2 rounded-full bg-gold text-black text-sm font-semibold hover:bg-yellow-400 transition-colors">
            Continue
          </button>
        ) : (
          <button onClick={handleSubmit} disabled={isPending}
            className="px-6 py-2 rounded-full bg-gold text-black text-sm font-semibold hover:bg-yellow-400 transition-colors disabled:opacity-60"
          >
            {isPending ? 'Submitting…' : 'Submit Event'}
          </button>
        )}
      </div>
    </div>
  )
}
