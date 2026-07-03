import type { Metadata } from 'next'
import Link from 'next/link'
import { Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy — Shia Connect',
  description:
    'Read the Shia Connect Privacy Policy. Learn how we collect, use, and protect your personal information in compliance with PIPEDA and applicable data protection laws.',
  openGraph: {
    title: 'Privacy Policy — Shia Connect',
    url: 'https://shiaconnect.ca/privacy',
  },
}

const sections = [
  {
    id: 'information-we-collect',
    title: '1. Information We Collect',
    content: `We collect information you provide directly to us when you create an account, submit a listing, or contact us. This includes:

**Account Information:** Full name, email address, and password when you register.

**Listing Information:** Business or organization name, address, city, country, phone number, website, description, and images when you submit a listing.

**Usage Data:** Pages visited, search queries entered, city preferences (stored as a browser cookie named selected_city), and device/browser information collected automatically via server logs and analytics.

**Communications:** Messages you send us through our contact form or via email.

We do not collect payment card details directly — all payments are processed by Stripe, which maintains its own privacy standards.`,
  },
  {
    id: 'how-we-use',
    title: '2. How We Use Your Information',
    content: `We use the information we collect to:

- Create and maintain your Shia Connect account
- Display your approved listings to community members
- Send transactional emails (email verification, listing approval/rejection notifications)
- Respond to support inquiries and contact form submissions
- Analyze platform usage to improve our services
- Enforce our Terms of Service and community standards
- Comply with legal obligations

We do not use your personal information for automated profiling or send unsolicited marketing emails without your consent.`,
  },
  {
    id: 'cookies',
    title: '3. Cookies & Local Storage',
    content: `Shia Connect uses a single first-party cookie:

**selected_city** — Stores your chosen city preference so the platform shows relevant local content on your next visit. This cookie does not track you across other websites and contains no personally identifiable information. You may clear it at any time through your browser settings.

We do not use third-party advertising cookies or behavioral tracking cookies. If we add analytics tools in the future, we will update this policy and provide opt-out options where required by law.`,
  },
  {
    id: 'sharing',
    title: '4. Information Sharing & Disclosure',
    content: `We do not sell, rent, or trade your personal information. We share information only in the following circumstances:

**Approved Listings:** Information submitted in your public listing (business name, address, phone, website) is displayed publicly to all platform visitors once approved. Do not include private information in listing descriptions.

**Service Providers:** We share data with trusted third-party services that help us operate the platform, including Supabase (database and authentication), Stripe (payments), and Vercel (hosting). Each provider is bound by their own privacy and security standards.

**Legal Requirements:** We may disclose information if required by law, court order, or to protect the rights, property, or safety of Shia Connect, our users, or the public.`,
  },
  {
    id: 'retention',
    title: '5. Data Retention',
    content: `We retain your account information for as long as your account is active. If you request deletion of your account, we will remove your personal data within 30 days, except where retention is required by law or legitimate business purposes (e.g., financial records related to subscription payments).

Listing data submitted by you may be retained in anonymized or aggregated form after account deletion for analytical purposes.`,
  },
  {
    id: 'security',
    title: '6. Security',
    content: `We implement industry-standard security measures to protect your information, including:

- Encrypted data transmission (HTTPS/TLS) for all platform traffic
- Passwords hashed using bcrypt via Supabase Auth — we never store plaintext passwords
- Row-Level Security (RLS) policies in our database ensuring users can only access their own data
- Regular security reviews of our infrastructure

No method of internet transmission or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.`,
  },
  {
    id: 'your-rights',
    title: '7. Your Rights',
    content: `Depending on your jurisdiction, you may have the following rights regarding your personal data:

**Access:** Request a copy of the personal information we hold about you.

**Correction:** Request correction of inaccurate or incomplete data.

**Deletion:** Request deletion of your personal data ("right to be forgotten"), subject to legal retention obligations.

**Portability:** Request your data in a structured, machine-readable format.

**Objection:** Object to certain types of processing, including direct marketing.

Canadian residents are protected by PIPEDA (Personal Information Protection and Electronic Documents Act). EU/UK residents are protected by GDPR/UK GDPR. To exercise any of these rights, contact us at hello@shiaconnect.ca.`,
  },
  {
    id: 'children',
    title: '8. Children\'s Privacy',
    content: `Shia Connect is not directed at children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe a child under 13 has provided us with personal information, please contact us immediately at hello@shiaconnect.ca and we will promptly delete such information.`,
  },
  {
    id: 'changes',
    title: '9. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. When we make material changes, we will update the "Last Updated" date at the top of this page and, where appropriate, notify registered users by email. Your continued use of Shia Connect after any changes indicates your acceptance of the updated policy.`,
  },
  {
    id: 'contact',
    title: '10. Contact Us',
    content: `If you have questions, concerns, or requests related to this Privacy Policy or our data practices, please contact us:

**Email:** hello@shiaconnect.ca
**Mailing Address:** Shia Connect, Toronto, Ontario, Canada

We aim to respond to all privacy-related requests within 30 days.`,
  },
]

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#080706]">
      {/* Hero */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/[0.04] via-transparent to-transparent pointer-events-none" />
        <div className="max-w-2xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 mb-6">
            <Shield className="w-3.5 h-3.5 text-gold" />
            <span className="text-[11px] tracking-widest text-gold uppercase font-semibold">Privacy Policy</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Your Privacy <span className="text-gold">Matters</span>
          </h1>
          <p className="text-white/50 text-base leading-relaxed">
            Shia Connect is committed to protecting your personal information and your right to privacy. This policy explains how we collect, use, and safeguard your data.
          </p>
          <p className="text-white/30 text-xs mt-4">Last Updated: July 2026</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          {/* TOC */}
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/6 mb-10">
            <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">Contents</p>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1">
              {sections.map(s => (
                <a key={s.id} href={`#${s.id}`} className="text-sm text-white/50 hover:text-gold transition-colors">
                  {s.title}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            {sections.map(s => (
              <div key={s.id} id={s.id} className="scroll-mt-20">
                <h2 className="text-lg font-bold text-white mb-4 pb-3 border-b border-white/6">{s.title}</h2>
                <div className="prose prose-invert prose-sm max-w-none">
                  {s.content.split('\n\n').map((para, i) => (
                    <p key={i} className="text-white/55 leading-relaxed mb-3 text-sm whitespace-pre-line">
                      {para.replace(/\*\*(.*?)\*\*/g, '$1')}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-2xl border border-gold/15 bg-gold/[0.04] text-center">
            <p className="text-sm text-white/60 mb-3">Questions about our privacy practices?</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-yellow-400 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
