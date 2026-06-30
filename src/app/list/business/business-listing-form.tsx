'use client'

import { useState } from 'react'
import { Building2, MapPin, Phone, Globe, FileText, Tag, Check } from 'lucide-react'
import Link from 'next/link'

const categories = [
  'Grocery Store', 'Restaurant', 'Real Estate', 'Law Office',
  'Medical Clinic', 'Pharmacy', 'Clothing Store', 'IT / Tech',
  'Financial Services', 'Education', 'Transportation', 'Other',
]

const steps = ['Basic Info', 'Location', 'Contact', 'Plan', 'Review']

export function BusinessListingForm() {
  const [step, setStep] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedPlan, setSelectedPlan] = useState('standard')

  const plans = [
    { id: 'starter', label: 'Starter', price: 'Free', description: 'Basic listing' },
    { id: 'standard', label: 'Standard', price: '$29/mo', description: 'Full profile + analytics' },
    { id: 'premium', label: 'Premium', price: '$49/mo', description: 'Featured badge + priority' },
  ]

  return (
    <div className="space-y-6">
      {/* Step indicator */}
      <div className="flex items-center gap-0">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                i < step ? 'bg-gold text-black' : i === step ? 'bg-gold/20 border border-gold/50 text-gold' : 'bg-white/5 border border-white/10 text-white/25'
              }`}>
                {i < step ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </div>
              <span className="text-[9px] text-white/30 mt-1 whitespace-nowrap">{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`h-px flex-1 mx-2 mb-4 ${i < step ? 'bg-gold/40' : 'bg-white/8'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-white/8 bg-[#141414] p-6">
        {/* Step 0: Basic Info */}
        {step === 0 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white mb-4">Basic Information</h2>

            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Business Name *</label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input type="text" placeholder="e.g. Al-Mustafa Halal Market" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Category *</label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-2 rounded-lg text-[11px] font-medium border text-left transition-all ${
                      selectedCategory === cat
                        ? 'border-gold/30 bg-gold/[0.07] text-gold'
                        : 'border-white/8 bg-white/[0.02] text-white/45 hover:border-white/15 hover:text-white/70'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Business Description *</label>
              <div className="relative">
                <FileText className="absolute left-3.5 top-3 w-4 h-4 text-white/25" />
                <textarea
                  rows={3}
                  placeholder="Describe your business, products/services, and what makes it unique..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all resize-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Tags (optional)</label>
              <div className="relative">
                <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input type="text" placeholder="e.g. halal, fresh produce, delivery" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
              <p className="text-[10px] text-white/25 mt-1">Separate tags with commas</p>
            </div>
          </div>
        )}

        {/* Step 1: Location */}
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white mb-4">Location</h2>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Street Address *</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input type="text" placeholder="123 Main Street" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5">City *</label>
                <input type="text" placeholder="Mississauga" className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5">Province *</label>
                <select className="w-full px-4 py-2.5 rounded-xl bg-[#141414] border border-white/8 text-sm text-white focus:outline-none focus:border-gold/30 transition-all">
                  <option value="ON">Ontario</option>
                  <option value="BC">British Columbia</option>
                  <option value="AB">Alberta</option>
                  <option value="QC">Quebec</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Postal Code</label>
              <input type="text" placeholder="L5B 3J5" className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
            </div>
          </div>
        )}

        {/* Step 2: Contact */}
        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white mb-4">Contact Information</h2>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Phone Number *</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input type="tel" placeholder="905-123-4567" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">WhatsApp (optional)</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input type="tel" placeholder="9051234567 (digits only)" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Website (optional)</label>
              <div className="relative">
                <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input type="url" placeholder="https://yourbusiness.com" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Email (for admin contact)</label>
              <input type="email" placeholder="owner@example.com" className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-gold/30 transition-all" />
            </div>
          </div>
        )}

        {/* Step 3: Plan */}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white mb-4">Choose Your Plan</h2>
            <div className="space-y-3">
              {plans.map(plan => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all ${
                    selectedPlan === plan.id
                      ? 'border-gold/30 bg-gold/[0.06]'
                      : 'border-white/8 bg-white/[0.02] hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedPlan === plan.id ? 'border-gold' : 'border-white/20'}`}>
                      {selectedPlan === plan.id && <div className="w-2 h-2 rounded-full bg-gold" />}
                    </div>
                    <div>
                      <div className={`text-sm font-bold ${selectedPlan === plan.id ? 'text-white' : 'text-white/60'}`}>{plan.label}</div>
                      <div className="text-[11px] text-white/35">{plan.description}</div>
                    </div>
                  </div>
                  <span className={`text-sm font-bold ${selectedPlan === plan.id ? 'text-gold' : 'text-white/30'}`}>{plan.price}</span>
                </button>
              ))}
            </div>
            <Link href="/pricing" className="block text-center text-xs text-gold hover:text-gold-light transition-colors">
              Compare all plans →
            </Link>
          </div>
        )}

        {/* Step 4: Review */}
        {step === 4 && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-white mb-4">Review & Submit</h2>
            <div className="rounded-xl border border-white/6 p-4 space-y-3 bg-white/[0.02]">
              <div className="flex items-center gap-2 text-xs">
                <Check className="w-3.5 h-3.5 text-gold" />
                <span className="text-white/60">Business information complete</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Check className="w-3.5 h-3.5 text-gold" />
                <span className="text-white/60">Location details added</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Check className="w-3.5 h-3.5 text-gold" />
                <span className="text-white/60">Contact information provided</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Check className="w-3.5 h-3.5 text-gold" />
                <span className="text-white/60">Plan selected: {plans.find(p => p.id === selectedPlan)?.label}</span>
              </div>
            </div>
            <div className="rounded-xl border border-gold/15 bg-gold/[0.04] p-4">
              <p className="text-xs text-white/55 leading-relaxed">
                Your listing will be reviewed by our team within <strong className="text-white">48 hours</strong>. You&apos;ll receive an email confirmation once it&apos;s live.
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
        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={() => setStep(v => v + 1)}
            className="px-6 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors"
          >
            Continue
          </button>
        ) : (
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-gold-light transition-colors shadow-[0_2px_12px_rgba(201,168,76,0.3)]"
          >
            Submit Listing
          </button>
        )}
      </div>
    </div>
  )
}
