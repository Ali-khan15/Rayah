import { getSelectedCity, getCityLabel } from '@/lib/city'
import { getCentersForCity } from '@/actions/places'
import { CentersClient } from './centers-client'

export const dynamic = 'force-dynamic'

export default async function CentersPage() {
  const selectedCity = await getSelectedCity()

  const centers = selectedCity ? await getCentersForCity(selectedCity) : []

  return (
    <CentersClient
      centers={centers}
      selectedCity={selectedCity}
      cityLabel={getCityLabel(selectedCity)}
    />
  )
}
