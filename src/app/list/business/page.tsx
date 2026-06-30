import type { Metadata } from 'next'
import { BusinessListingForm } from './business-listing-form'

export const metadata: Metadata = {
  title: 'List Your Business',
  description: 'Submit your business to be listed on Shia Connect.',
}

export default function ListBusinessPage() {
  return (
    <div className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">List Your Business</h1>
        <p className="text-white/45 text-sm">
          Fill in your business details. Our team reviews all submissions within 48 hours.
        </p>
      </div>
      <BusinessListingForm />
    </div>
  )
}
