import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      {/* Gold accent */}
      <div className="text-8xl font-bold text-gradient-gold mb-4">404</div>

      {/* Decorative line */}
      <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent mb-6" />

      <h1 className="text-2xl font-bold text-white mb-3">Page Not Found</h1>
      <p className="text-white/45 text-sm max-w-sm mb-8 leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let&apos;s get you back to the community.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link href="/">
          <Button variant="primary" size="md">
            Back to Home
          </Button>
        </Link>
        <Link href="/events">
          <Button variant="outline" size="md">
            View Events
          </Button>
        </Link>
      </div>
    </div>
  )
}
