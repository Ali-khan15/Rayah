import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { default: 'Account', template: '%s | Shia Connect' },
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#080706] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {children}
      </div>
    </div>
  )
}
