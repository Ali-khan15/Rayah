'use client'

import { useEffect } from 'react'

export function TimezoneDetector() {
  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (tz && !document.cookie.includes('user_timezone=')) {
      document.cookie = `user_timezone=${encodeURIComponent(tz)};path=/;max-age=${60 * 60 * 24 * 365};SameSite=Lax`
    }
  }, [])
  return null
}
