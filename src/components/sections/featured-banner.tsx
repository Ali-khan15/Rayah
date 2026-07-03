'use client'

import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

const slides = [
  {
    id: 1,
    src: '',
    alt: 'Shia Connect Community',
    title: 'Welcome to Shia Connect',
    subtitle: 'Connecting the global Shia Muslim community',
  },
  {
    id: 2,
    src: '',
    alt: 'Events & Programs',
    title: 'Find Events Near You',
    subtitle: 'Majalis, lectures, and community programs',
  },
  {
    id: 3,
    src: '',
    alt: 'Community',
    title: 'Your Community, One Place',
    subtitle: 'Businesses, niyaz, mosques, and more',
  },
]

export function FeaturedBanner() {
  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length)
  }, [])

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length)

  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(next, 4000)
    return () => clearInterval(timer)
  }, [isPlaying, next])

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden border border-white/8 bg-card"
      style={{ height: '460px' }}
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {slide.src ? (
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={i === 0}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#1a1408] via-[#0d0d0d] to-[#0a0a0a] flex items-center justify-center">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 30% 50%, #C9A84C 0%, transparent 60%), radial-gradient(circle at 80% 30%, #C9A84C 0%, transparent 50%)',
                }}
              />
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage:
                    'linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10 flex flex-col justify-end p-5">
            <p className="text-[10px] text-gold tracking-widest uppercase mb-1 font-medium">
              Featured
            </p>
            <h2 className="text-lg font-bold text-white mb-0.5 leading-snug">{slide.title}</h2>
            <p className="text-xs text-white/55">{slide.subtitle}</p>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-all"
      >
        <ChevronLeft className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={next}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-all"
      >
        <ChevronRight className="w-3.5 h-3.5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all ${
              i === current
                ? 'w-4 h-1.5 bg-gold'
                : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Label */}
      <div className="absolute top-3 right-3 z-20 px-2 py-0.5 rounded-full bg-black/50 border border-white/10 text-[10px] text-white/40">
        Community Showcase
      </div>
    </div>
  )
}
