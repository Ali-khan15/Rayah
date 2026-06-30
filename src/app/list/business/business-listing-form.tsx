'use client'

import { useState, useTransition } from 'react'
import { Building2, MapPin, Phone, Globe, FileText, Tag, Check, AlertCircle, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { submitBusinessListing } from '@/actions/listings'

const CATEGORIES = [
  'Grocery Store', 'Restaurant', 'Real Estate', 'Law Office',
  'Medical Clinic', 'Pharmacy', 'Clothing Store', 'IT / Tech',
  'Financial Services', 'Education', 'Transportation', 'Other',
]

const STEPS = ['Basic Info', 'Location', 'Contact', 'Plan', 'Review']

const PLANS = [
  { id: 'starter' as const, label: 'Starter', price: 'Free', description: 'Basic listing, search visibility' },
  { id: 'standard' as const, label: 'Standard', price: '$29/mo', description: 'Full profile + analytics dashboard' },
  { id: 'premium' as const, label: 'Premium', price: '$49/mo', description: 'Featured badge + priority placement' },
]

type FormData = {
  name: string
  category: string
  description: string
  tags: string
  address: string
  city: string
  province: string
  postalCode: string
  phone: string
  whatsapp: string
  website: string
  email: string
  plan: 'starter' | 'standard' | 'premium' | 'spotlight'
}

const INITIAL: FormData = {
  name: '', category: '', description: '', tags: '',
  address: '', city: '', province: 'ON', postalCode: '',
  phone: '', whatsapp: '', website: '', email: '',
  plan: 'standard',
}

export function BusinessListingForm() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormData>(INITIAL)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isPending, startTransition] = useTransition()

  function set(field: keyof FormData, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleSubmit() {
    setError('')
    startTransition(async () => {
      const result = await submitBusinessListing(form)
      if ('error' in result) {
        setError(result.error)
      } else {
        setSuccess(result.success)
      }
    })
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
          <CheckCircle className="w-8 h-8 text-emerald-400" />
        </div>
        <h2 className="text-lg font-bold text-white">Listing Submitted!</h2>
        <p className="text-sm text-white/55 max-w-xs leading-relaxed">{success}</p>
        <Link href="/dashboard" className="mt-2 px-6 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors">
          Go to Dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Step indicator */}
      <div className="flex items-center">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                i < step ? 'bg-gold text-black' : i === step ? 'bg-gold/20 border border-gold/50 text-gold' : 'bg-white/5 border border-white/10 text-white/25'
              }`}>
                {i < step ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </div>
              <span className="text-[9px] text-white/30 mt-1 whitespace-nowrap">{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-px flex-1 mx-2 mb-4 ${i < step ? 'bg-gold/40' : 'bg-white/8'}`} />
            )}
          </div>
        ))}
      </div>

      {error && (
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-white/8 bg-[#141414] p-6">
        {/* Step 0 */}
        {step === 0 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white">Basic Information</h2>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Business Name *</label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input value={form.name} onChange={e => set('name', e.target.value)} type="text" placeholder="e.g. Al-Mustafa Halal Market" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-2">Category *</label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {CATEGORIES.map(cat => (
                  <button key={cat} type="button" onClick={() => set('category', cat)}
                    className={`px-3 py-2 rounded-lg text-[11px] font-medium border text-left transition-all ${
                      form.category === cat ? 'border-gold/30 bg-gold/[0.07] text-gold' : 'border-white/8 bg-white/[0.02] text-white/45 hover:border-white/15'
                    }`}
                  >{cat}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Description * (min 20 chars)</label>
              <div className="relative">
                <FileText className="absolute left-3.5 top-3 w-4 h-4 text-white/25" />
                <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={3} placeholder="Describe your business..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all resize-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Tags <span className="text-white/25">(optional)</span></label>
              <div className="relative">
                <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input value={form.tags} onChange={e => set('tags', e.target.value)} type="text" placeholder="halal, fresh produce, delivery" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
              <p className="text-[10px] text-white/25 mt-1">Separate with commas</p>
            </div>
          </div>
        )}

        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white">Location</h2>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Street Address *</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input value={form.address} onChange={e => set('address', e.target.value)} type="text" placeholder="123 Main Street" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5">City *</label>
                <input value={form.city} onChange={e => set('city', e.target.value)} type="text" placeholder="Mississauga" className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5">Province *</label>
                <select value={form.province} onChange={e => set('province', e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-[#141414] border border-white/8 text-sm text-white focus:outline-none focus:border-gold/30 transition-all">
                  <option value="ON">Ontario</option>
                  <option value="BC">British Columbia</option>
                  <option value="AB">Alberta</option>
                  <option value="QC">Quebec</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Postal Code</label>
              <input value={form.postalCode} onChange={e => set('postalCode', e.target.value)} type="text" placeholder="L5B 3J5" className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white">Contact Information</h2>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input value={form.phone} onChange={e => set('phone', e.target.value)} type="tel" placeholder="905-123-4567" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">WhatsApp <span className="text-white/25">(digits only)</span></label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)} type="tel" placeholder="9051234567" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Website</label>
              <div className="relative">
                <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input value={form.website} onChange={e => set('website', e.target.value)} type="url" placeholder="https://yourbusiness.com" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Business Email</label>
              <input value={form.email} onChange={e => set('email', e.target.value)} type="email" placeholder="owner@example.com" className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white">Choose Your Plan</h2>
            <div className="space-y-3">
              {PLANS.map(plan => (
                <button key={plan.id} type="button" onClick={() => set('plan', plan.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all ${
                    form.plan === plan.id ? 'border-gold/30 bg-gold/[0.06]' : 'border-white/8 bg-white/[0.02] hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${form.plan === plan.id ? 'border-gold' : 'border-white/20'}`}>
                      {form.plan === plan.id && <div className="w-2 h-2 rounded-full bg-gold" />}
                    </div>
                    <div>
                      <div className={`text-sm font-bold ${form.plan === plan.id ? 'text-white' : 'text-white/60'}`}>{plan.label}</div>
                      <div className="text-[11px] text-white/35">{plan.description}</div>
                    </div>
                  </div>
                  <span className={`text-sm font-bold ${form.plan === plan.id ? 'text-gold' : 'text-white/30'}`}>{plan.price}</span>
                </button>
              ))}
            </div>
            <Link href="/pricing" className="block text-center text-xs text-gold hover:text-gold-light transition-colors">
              Compare all plans →
            </Link>
          </div>
        )}

        {/* Step 4 */}
        {step === 4 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white">Review & Submit</h2>
            <div className="space-y-3 rounded-xl border border-white/6 p-4 bg-white/[0.02] text-xs text-white/60">
              <div><span className="text-white/35">Name:</span> <span className="text-white">{form.name}</span></div>
              <div><span className="text-white/35">Category:</span> {form.category}</div>
              <div><span className="text-white/35">Location:</span> {form.address}, {form.city}, {form.province}</div>
              <div><span className="text-white/35">Phone:</span> {form.phone || '—'}</div>
              <div><span className="text-white/35">Plan:</span> <span className="text-gold">{form.plan}</span></div>
            </div>
            <div className="rounded-xl border border-gold/15 bg-gold/[0.04] p-4">
              <p className="text-xs text-white/55 leading-relaxed">
                Your listing will be reviewed within <strong className="text-white">48 hours</strong>. You&apos;ll receive an email confirmation once it&apos;s approved and live.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep(v => Math.max(0, v - 1))}
          disabled={step === 0}
          className="px-5 py-2.5 rounded-xl border border-white/10 text-sm text-white/50 hover:text-white hover:border-white/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Back
        </button>
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={() => setStep(v => v + 1)}
            className="px-6 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors"
          >
            Continue
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isPending}
            className="px-6 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors shadow-[0_2px_12px_rgba(201,168,76,0.3)] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isPending ? 'Submitting…' : 'Submit Listing'}
          </button>
        )}
      </div>
    </div>
  )
}
