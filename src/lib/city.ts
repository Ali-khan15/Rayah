import { cookies } from 'next/headers'
import { DEFAULT_CITY } from './city-config'

export { CITIES, DEFAULT_CITY, getCityLabel } from './city-config'

export async function getSelectedCity(): Promise<string> {
  const cookieStore = await cookies()
  return cookieStore.get('selected_city')?.value ?? DEFAULT_CITY
}
