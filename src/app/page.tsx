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
    <div className="max-w-[1600px] mx-auto px-3 sm:px-4 py-4">
      {/*
        3-column layout:
        Left  ~55% → Hero, Stats, Search, Highlights, Explore Categories
        Center ~27% → Everything in One Place, Global Vision
        Right  ~18% → Today Schedule, Islamic Calendar, Quran Verse
      */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px_220px] gap-4">

        {/* ── LEFT COLUMN ── */}
        <div className="min-w-0 space-y-5">
          <Hero />
          <StatsBar />
          <SearchBar />
          <Highlights />
          <ExploreCategories />
        </div>

        {/* ── CENTER COLUMN ── */}
        <div className="min-w-0 space-y-5">
          <EverythingInOne />
          <GlobalVision />
        </div>

        {/* ── RIGHT SIDEBAR ── */}
        <div className="min-w-0 space-y-4">
          <SidebarSchedule />
          <IslamicCalendar />
          <QuranVerse />
        </div>

      </div>
    </div>
  )
}
