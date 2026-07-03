'use client'

import { useState, useTransition, useRef } from 'react'
import { UtensilsCrossed, MapPin, Phone, FileText, Check, AlertCircle, CheckCircle, Mail, Globe, Upload, X } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { submitNiyazListing } from '@/actions/listings'
import { createClient } from '@/lib/supabase/client'

const STEPS = ['Details', 'Service', 'Contact', 'Plan', 'Review']

const FOOD_CATEGORIES = [
  'Biryani', 'Nihari', 'Haleem', 'Pulao', 'Kebabs',
  'Naan / Bread', 'Rice Dishes', 'Desserts', 'Beverages', 'Full Meals',
  'Snacks', 'Light Refreshments',
]

const PLANS = [
  { id: 'starter' as const, label: 'Starter', price: 'Free', description: 'Basic listing, search visibility' },
  { id: 'standard' as const, label: 'Standard', price: '$29/mo', description: 'Full profile + analytics dashboard' },
  { id: 'premium' as const, label: 'Premium', price: '$49/mo', description: 'Featured badge + priority placement' },
]

type FormData = {
  name: string
  type: 'home' | 'restaurant' | 'catering'
  description: string
  serviceArea: string
  categories: string
  pickup: boolean
  delivery: boolean
  city: string
  phone: string
  whatsapp: string
  email: string
  website: string
  logoUrl: string
  plan: 'starter' | 'standard' | 'premium' | 'spotlight'
}

const INITIAL: FormData = {
  name: '', type: 'home', description: '', serviceArea: '',
  categories: '', pickup: true, delivery: false,
  city: '', phone: '', whatsapp: '', email: '', website: '', logoUrl: '',
  plan: 'standard',
}

export function NiyazListingForm() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormData>(INITIAL)
  const [selectedFoods, setSelectedFoods] = useState<string[]>([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [logoUploading, setLogoUploading] = useState(false)
  const [isPending, startTransition] = useTransition()
  const fileInputRef = useRef<HTMLInputElement>(null)

  function set<K extends keyof FormData>(field: K, value: FormData[K]) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function toggleFood(food: string) {
    const updated = selectedFoods.includes(food)
      ? selectedFoods.filter(f => f !== food)
      : [...selectedFoods, food]
    setSelectedFoods(updated)
    set('categories', updated.join(', '))
  }

  async function handleLogoUpload(file: File) {
    if (!file) return
    if (file.size > 2 * 1024 * 1024) { setError('Logo must be under 2 MB.'); return }
    setLogoUploading(true)
    setError('')
    const supabase = createClient()
    const ext = file.name.split('.').pop()
    const path = `niyaz/${Date.now()}.${ext}`
    const { error: uploadError } = await supabase.storage.from('logos').upload(path, file, { upsert: true })
    if (uploadError) { setError('Logo upload failed. Please try again.'); setLogoUploading(false); return }
    const { data } = supabase.storage.from('logos').getPublicUrl(path)
    set('logoUrl', data.publicUrl)
    setLogoUploading(false)
  }

  function handleSubmit() {
    setError('')
    startTransition(async () => {
      const result = await submitNiyazListing({ ...form, images: form.logoUrl ? [form.logoUrl] : [] })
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
        <h2 className="text-lg font-bold text-white">Niyaz Listing Submitted!</h2>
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

        {/* Step 0 — Details */}
        {step === 0 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white">Niyaz Details</h2>

            {/* Logo upload */}
            <div>
              <label className="block text-xs font-medium text-white/50 mb-2">Logo / Profile Photo <span className="text-white/25">(optional)</span></label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {form.logoUrl ? (
                    <Image src={form.logoUrl} alt="Logo" width={64} height={64} className="w-full h-full object-cover" />
                  ) : (
                    <UtensilsCrossed className="w-6 h-6 text-white/20" />
                  )}
                </div>
                <div className="flex-1">
                  <input ref={fileInputRef} type="file" accept="image/*" className="hidden"
                    onChange={e => { const f = e.target.files?.[0]; if (f) handleLogoUpload(f) }}
                  />
                  <div className="flex gap-2">
                    <button type="button" onClick={() => fileInputRef.current?.click()}
                      disabled={logoUploading}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 text-xs text-white/50 hover:border-white/20 hover:text-white transition-all disabled:opacity-40"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      {logoUploading ? 'Uploading…' : 'Upload Logo'}
                    </button>
                    {form.logoUrl && (
                      <button type="button" onClick={() => set('logoUrl', '')}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-500/20 text-xs text-red-400 hover:bg-red-500/10 transition-all"
                      >
                        <X className="w-3 h-3" /> Remove
                      </button>
                    )}
                  </div>
                  <p className="text-[10px] text-white/25 mt-1.5">PNG, JPG up to 2 MB. Shows on your listing card.</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Provider Name *</label>
              <div className="relative">
                <UtensilsCrossed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input value={form.name} onChange={e => set('name', e.target.value)} type="text" placeholder="e.g. Fatima's Home Niyaz"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/50 mb-2">Niyaz Type *</label>
              <div className="grid grid-cols-3 gap-2">
                {(['home', 'restaurant', 'catering'] as const).map(t => (
                  <button key={t} type="button" onClick={() => set('type', t)}
                    className={`px-3 py-2.5 rounded-lg text-xs font-medium border transition-all capitalize ${
                      form.type === t ? 'border-gold/30 bg-gold/[0.07] text-gold' : 'border-white/8 bg-white/[0.02] text-white/45 hover:border-white/15'
                    }`}
                  >{t === 'home' ? 'Home-based' : t}</button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Description * <span className="text-white/25">(min 20 chars)</span></label>
              <div className="relative">
                <FileText className="absolute left-3.5 top-3 w-4 h-4 text-white/25" />
                <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={3}
                  placeholder="Describe your niyaz service, specialties, and occasion types..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all resize-none" />
              </div>
            </div>
          </div>
        )}

        {/* Step 1 — Service */}
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white">Service Details</h2>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-2">Food Categories *</label>
              <p className="text-[10px] text-white/30 mb-2">Select all that apply</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {FOOD_CATEGORIES.map(food => (
                  <button key={food} type="button" onClick={() => toggleFood(food)}
                    className={`px-3 py-2 rounded-lg text-[11px] font-medium border text-left flex items-center gap-2 transition-all ${
                      selectedFoods.includes(food) ? 'border-gold/30 bg-gold/[0.07] text-gold' : 'border-white/8 bg-white/[0.02] text-white/45 hover:border-white/15'
                    }`}
                  >
                    {selectedFoods.includes(food) && <Check className="w-3 h-3 flex-shrink-0" />}
                    {food}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-2">Service Options *</label>
              <div className="grid grid-cols-2 gap-3">
                {(['pickup', 'delivery'] as const).map(opt => (
                  <button key={opt} type="button" onClick={() => set(opt, !form[opt])}
                    className={`p-3 rounded-xl border text-xs font-medium capitalize flex items-center gap-2 transition-all ${
                      form[opt] ? 'border-gold/30 bg-gold/[0.07] text-gold' : 'border-white/8 bg-white/[0.02] text-white/40 hover:border-white/15'
                    }`}
                  >
                    {form[opt] && <Check className="w-3 h-3" />}
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5">City *</label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                  <input value={form.city} onChange={e => set('city', e.target.value)} type="text" placeholder="Mississauga"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5">Service Area *</label>
                <input value={form.serviceArea} onChange={e => set('serviceArea', e.target.value)} type="text" placeholder="GTA, Brampton..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
          </div>
        )}

        {/* Step 2 — Contact */}
        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white">Contact Information</h2>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Phone Number *</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input value={form.phone} onChange={e => set('phone', e.target.value)} type="tel" placeholder="905-123-4567"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">WhatsApp <span className="text-white/25">(digits only, optional)</span></label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)} type="tel" placeholder="9051234567"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Email <span className="text-white/25">(optional)</span></label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input value={form.email} onChange={e => set('email', e.target.value)} type="email" placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Website <span className="text-white/25">(optional)</span></label>
              <div className="relative">
                <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input value={form.website} onChange={e => set('website', e.target.value)} type="url" placeholder="https://yourservice.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
          </div>
        )}

        {/* Step 3 — Plan */}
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

        {/* Step 4 — Review */}
        {step === 4 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white">Review & Submit</h2>

            {form.logoUrl && (
              <div className="flex items-center gap-3 p-3 rounded-xl border border-white/8 bg-white/[0.02]">
                <Image src={form.logoUrl} alt="Logo" width={40} height={40} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                <span className="text-xs text-white/50">Logo uploaded</span>
              </div>
            )}

            <div className="space-y-3 rounded-xl border border-white/6 p-4 bg-white/[0.02] text-xs text-white/60">
              <div><span className="text-white/35">Name: </span><span className="text-white">{form.name}</span></div>
              <div><span className="text-white/35">Type: </span>{form.type}</div>
              <div><span className="text-white/35">City: </span>{form.city}</div>
              <div><span className="text-white/35">Service Area: </span>{form.serviceArea}</div>
              <div><span className="text-white/35">Foods: </span>{form.categories || '—'}</div>
              <div><span className="text-white/35">Phone: </span>{form.phone}</div>
              {form.email && <div><span className="text-white/35">Email: </span>{form.email}</div>}
              {form.website && <div><span className="text-white/35">Website: </span>{form.website}</div>}
              <div><span className="text-white/35">Plan: </span><span className="text-gold">{form.plan}</span></div>
            </div>
            <div className="rounded-xl border border-gold/15 bg-gold/[0.04] p-4">
              <p className="text-xs text-white/55 leading-relaxed">
                Your listing will be reviewed within <strong className="text-white">48 hours</strong> and emailed once approved.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <button type="button" onClick={() => setStep(v => Math.max(0, v - 1))} disabled={step === 0}
          className="px-5 py-2.5 rounded-xl border border-white/10 text-sm text-white/50 hover:text-white hover:border-white/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >Back</button>
        {step < STEPS.length - 1 ? (
          <button type="button" onClick={() => setStep(v => v + 1)}
            className="px-6 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors"
          >Continue</button>
        ) : (
          <button type="button" onClick={handleSubmit} disabled={isPending || logoUploading}
            className="px-6 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors shadow-[0_2px_12px_rgba(201,168,76,0.3)] disabled:opacity-60 disabled:cursor-not-allowed"
          >{isPending ? 'Submitting…' : 'Submit Listing'}</button>
        )}
      </div>
    </div>
  )
}
