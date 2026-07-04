import { cookies } from 'next/headers'

export async function getUserTimezone(): Promise<string> {
  const store = await cookies()
  return store.get('user_timezone')?.value ?? 'UTC'
}

export function getLocalDate(tz: string): Date {
  const now = new Date()
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)

  const y = parseInt(parts.find(p => p.type === 'year')!.value)
  const m = parseInt(parts.find(p => p.type === 'month')!.value)
  const d = parseInt(parts.find(p => p.type === 'day')!.value)
  return new Date(y, m - 1, d)
}
