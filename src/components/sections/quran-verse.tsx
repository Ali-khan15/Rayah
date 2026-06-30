import { BookOpen } from 'lucide-react'

export function QuranVerse() {
  return (
    <div className="rounded-2xl border border-white/8 bg-[#141414] p-4">
      <div className="flex items-center gap-2 mb-3">
        <BookOpen className="w-3.5 h-3.5 text-gold" />
        <span className="text-[10px] font-semibold text-white/40 tracking-widest uppercase">Verse of the Day</span>
      </div>

      <p
        dir="rtl"
        className="text-base text-white/85 leading-[2.2] mb-3 font-light text-right"
        style={{ fontFamily: 'serif' }}
      >
        إِنَّمَا يُرِيدُ اللَّهُ لِيُذْهِبَ عَنكُمُ الرِّجْسَ أَهْلَ الْبَيْتِ وَيُطَهِّرَكُمْ تَطْهِيرًا
      </p>

      <div className="h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent mb-3" />

      <p className="text-[11px] text-white/50 leading-relaxed italic mb-2.5">
        &ldquo;Indeed, Allah only intends to remove from you, O People of the House, all impurity and to purify you completely.&rdquo;
      </p>

      <p className="text-[11px] text-gold/55 font-semibold">Surah Al-Ahzab · 33:33</p>
    </div>
  )
}
