'use server'

import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'

export async function setCity(city: string) {
  const cookieStore = await cookies()
  cookieStore.set('selected_city', city, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })
  revalidatePath('/')
}
