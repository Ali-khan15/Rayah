import { getSelectedCity, getCityLabel } from '@/lib/city'
import { createClient } from '@/lib/supabase/server'
import { Navbar } from './navbar'

export async function NavbarServer() {
  const [cityValue, supabase] = await Promise.all([getSelectedCity(), createClient()])
  const cityLabel = getCityLabel(cityValue)
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <Navbar
      cityValue={cityValue}
      cityLabel={cityLabel}
      user={user ? { name: user.user_metadata?.full_name ?? null, email: user.email ?? '' } : null}
    />
  )
}
