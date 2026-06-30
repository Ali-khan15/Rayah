import { Hero } from '@/components/sections/hero'
import { StatsBar } from '@/components/sections/stats-bar'
import { SearchBar } from '@/components/sections/search-bar'
import { Highlights } from '@/components/sections/highlights'
import { EverythingInOne } from '@/components/sections/everything-in-one'
import { ExploreCategories } from '@/components/sections/explore-categories'
import { SidebarSchedule } from '@/components/sections/sidebar-schedule'
import { IslamicCalendar } from '@/components/sections/islamic-calendar'
import { QuranVerse } from '@/components/sections/quran-verse'
import { GlobalVision } from '@/components/sections/global-vision'

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <SearchBar />
      <Highlights />

      {/* Two-column content area */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main content (left) */}
          <div className="flex-1 min-w-0">
            <EverythingInOne />
          </div>

          {/* Sidebar (right) */}
          <aside className="w-full lg:w-80 xl:w-96 flex-shrink-0 space-y-4">
            <SidebarSchedule />
            <IslamicCalendar />
            <QuranVerse />
          </aside>
        </div>
      </div>

      <ExploreCategories />
      <GlobalVision />
    </>
  )
}
