import { Hero } from '@/components/sections/hero'
import { Highlights } from '@/components/sections/highlights'
import { EverythingInOne } from '@/components/sections/everything-in-one'
import { IslamicCalendar } from '@/components/sections/islamic-calendar'
import { QuranVerse } from '@/components/sections/quran-verse'
import { FeaturedBanner } from '@/components/sections/featured-banner'
import { getSelectedCity, getCityLabel } from '@/lib/city'

export default async function HomePage() {
  const cityValue = await getSelectedCity()
  const cityLabel = getCityLabel(cityValue)

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-4 py-4">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_560px] gap-4 items-start">

        {/* ── LEFT: Hero + Search + Highlights + Categories ── */}
        <div className="min-w-0 space-y-5">
          <Hero cityLabel={cityLabel} />
          <Highlights />
        </div>

        {/* ── RIGHT: Banner on top, then Everything + Calendar below ── */}
        <div className="min-w-0 space-y-4">
          <FeaturedBanner />

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_210px] gap-4 items-start">
            <div className="min-w-0 mt-10">
              <EverythingInOne />
            </div>
            <div className="min-w-0">
              <IslamicCalendar />
            </div>
          </div>

          <QuranVerse />
        </div>

      </div>
    </div>
  )
}
