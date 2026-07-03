import type { Metadata } from 'next'
import Link from 'next/link'
import { FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Terms of Service — Shia Connect',
  description:
    'Read the Shia Connect Terms of Service. Understand the rules, responsibilities, and guidelines for using our community platform for Shia Muslims worldwide.',
  openGraph: {
    title: 'Terms of Service — Shia Connect',
    url: 'https://shiaconnect.ca/terms',
  },
}

const sections = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    content: `By accessing or using Shia Connect (shiaconnect.ca), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use our platform.

These Terms apply to all visitors, registered users, listing owners, and any other individuals who access or use any part of the Shia Connect platform.

We reserve the right to update these Terms at any time. Continued use of the platform after changes constitutes acceptance of the revised Terms. Material changes will be communicated to registered users via email.`,
  },
  {
    id: 'eligibility',
    title: '2. Eligibility & Accounts',
    content: `You must be at least 13 years old to use Shia Connect. By creating an account, you confirm that you are at least 13 years of age. If you are under 18, you represent that you have parental or guardian consent to use the platform.

You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately at hello@shiaconnect.ca if you suspect unauthorized access to your account.

You may not create multiple accounts, impersonate another person, or create an account on behalf of someone else without their permission.`,
  },
  {
    id: 'listings',
    title: '3. Listings & Content Submission',
    content: `Shia Connect allows registered users to submit listings for businesses, mosques, Islamic centers, niyaz providers, and events. By submitting a listing, you agree to the following:

**Accuracy:** All information submitted in your listing must be accurate, current, and not misleading. You must have the authority to submit information on behalf of the organization listed.

**Approval Process:** All listings are subject to review and approval by Shia Connect administrators. Submission does not guarantee publication. We reserve the right to reject, modify, or remove any listing that violates these Terms or our community standards.

**Community Standards:** Listings must be relevant to the Shia Muslim community and must not contain content that is defamatory, discriminatory, obscene, or promotes hatred or violence. Sectarian attacks or content disrespectful to other Islamic traditions will result in immediate removal.

**Prohibited Listings:** We do not accept listings for alcohol-related businesses, gambling services, adult content, or any services that violate Islamic ethical standards as understood within the Shia tradition.`,
  },
  {
    id: 'user-conduct',
    title: '4. User Conduct',
    content: `As a user of Shia Connect, you agree not to:

- Submit false, inaccurate, or misleading information
- Use the platform to harass, threaten, or harm other users or community members
- Scrape, crawl, or data-mine the platform without prior written permission
- Attempt to gain unauthorized access to any part of our systems
- Use the platform to send unsolicited commercial messages (spam)
- Post or transmit any content that infringes on the intellectual property rights of others
- Attempt to reverse engineer, modify, or create derivative works of the platform
- Use the platform in any manner that could damage, disable, or impair our servers or networks

Violations of these conduct standards may result in immediate account suspension or termination.`,
  },
  {
    id: 'subscriptions',
    title: '5. Subscriptions & Payments',
    content: `Shia Connect offers free and paid listing plans. Paid plans unlock enhanced visibility features, priority placement, and promotional tools.

**Billing:** Paid subscriptions are billed on a recurring monthly or annual basis via Stripe. By subscribing, you authorize us to charge your payment method on the specified billing cycle.

**Cancellation:** You may cancel your subscription at any time from your dashboard. Cancellation takes effect at the end of the current billing period. We do not offer prorated refunds for partial months unless required by applicable law.

**Refunds:** Refunds for paid subscriptions are issued at our discretion. If you believe you have been charged in error, contact us within 30 days at hello@shiaconnect.ca.

**Price Changes:** We reserve the right to modify subscription pricing with 30 days' notice. Continued use after the notice period constitutes acceptance of the new pricing.`,
  },
  {
    id: 'intellectual-property',
    title: '6. Intellectual Property',
    content: `The Shia Connect platform, including its design, code, branding, and content created by us, is owned by Shia Connect and is protected by copyright, trademark, and other intellectual property laws.

By submitting content to Shia Connect (including listing descriptions, images, and contact details), you grant us a non-exclusive, royalty-free, worldwide license to display, reproduce, and distribute that content as part of operating the platform.

You retain ownership of the content you submit. You represent that you have the rights to submit such content and that it does not infringe the intellectual property rights of any third party.`,
  },
  {
    id: 'disclaimer',
    title: '7. Disclaimer of Warranties',
    content: `Shia Connect is provided on an "as is" and "as available" basis without warranties of any kind, either express or implied. We do not warrant that:

- The platform will be uninterrupted, error-free, or secure
- Listings or information on the platform are accurate, complete, or up to date
- Any particular listing, business, mosque, or service meets your specific needs

Shia Connect does not endorse, verify, or guarantee any business, organization, or individual listed on the platform. Always exercise your own judgment when engaging with listed organizations or services.`,
  },
  {
    id: 'limitation',
    title: '8. Limitation of Liability',
    content: `To the maximum extent permitted by applicable law, Shia Connect and its operators, directors, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the platform, including but not limited to loss of data, revenue, or goodwill.

Our total liability to you for any claims arising from these Terms or your use of the platform shall not exceed the amount you paid to Shia Connect in the 12 months preceding the claim, or CAD $100, whichever is greater.`,
  },
  {
    id: 'termination',
    title: '9. Termination',
    content: `We reserve the right to suspend or terminate your account and access to the platform at any time, with or without notice, for conduct that violates these Terms, our community standards, or is harmful to other users, the platform, or third parties.

You may also terminate your account at any time by contacting us at hello@shiaconnect.ca. Upon termination, your right to use the platform ceases immediately.`,
  },
  {
    id: 'governing-law',
    title: '10. Governing Law',
    content: `These Terms are governed by and construed in accordance with the laws of the Province of Ontario and the federal laws of Canada applicable therein, without regard to conflict of law principles.

Any disputes arising from these Terms or your use of Shia Connect shall be resolved through binding arbitration in Toronto, Ontario, Canada, except where prohibited by law.`,
  },
  {
    id: 'contact',
    title: '11. Contact',
    content: `If you have questions about these Terms of Service, please contact us:

**Email:** hello@shiaconnect.ca
**Address:** Shia Connect, Toronto, Ontario, Canada`,
  },
]

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#080706]">
      {/* Hero */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/[0.04] via-transparent to-transparent pointer-events-none" />
        <div className="max-w-2xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 mb-6">
            <FileText className="w-3.5 h-3.5 text-gold" />
            <span className="text-[11px] tracking-widest text-gold uppercase font-semibold">Terms of Service</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Platform <span className="text-gold">Terms & Rules</span>
          </h1>
          <p className="text-white/50 text-base leading-relaxed">
            These Terms of Service govern your use of the Shia Connect platform. Please read them carefully before creating an account or submitting a listing.
          </p>
          <p className="text-white/30 text-xs mt-4">Last Updated: July 2026 · Effective: July 2026</p>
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
                <div className="space-y-3">
                  {s.content.split('\n\n').map((para, i) => (
                    <p key={i} className="text-white/55 leading-relaxed text-sm whitespace-pre-line">
                      {para.replace(/\*\*(.*?)\*\*/g, '$1')}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-2xl border border-gold/15 bg-gold/[0.04] text-center">
            <p className="text-sm text-white/60 mb-3">Questions about our Terms?</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gold text-black text-sm font-semibold hover:bg-yellow-400 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
