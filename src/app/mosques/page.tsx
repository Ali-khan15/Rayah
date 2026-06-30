import type { Metadata } from 'next'
import { Building, MapPin, Phone, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Mosques',
  description: 'Find Shia mosques and imambargahs in Toronto and the GTA.',
}

const mosques = [
  {
    id: '1',
    name: 'Jaffari Community Centre',
    type: 'Imambargah & Mosque',
    address: '9000 Bathurst St, Thornhill, ON',
    phone: '905-889-6400',
    website: 'https://jaffari.org',
    description: 'The largest Shia Muslim imambargah in Canada, serving the GTA community since 1988.',
    facilities: ['Prayer Hall', 'Ladies Section', 'Parking', 'Hall Rental'],
  },
  {
    id: '2',
    name: 'ISIJ of Toronto — Mosque',
    type: 'Mosque & Community Centre',
    address: '9000 Bathurst St, North York, ON',
    phone: '416-745-7799',
    description: 'Islamic Shia Ithna-Asheri Jamaat mosque serving North York and surrounding areas.',
    facilities: ['Daily Prayers', 'Jumu\'ah', 'Wudu Area', 'Classes'],
  },
  {
    id: '3',
    name: 'Al Mahdi Mosque',
    type: 'Mosque',
    address: '1900 Wilson Ave, North York, ON',
    phone: '416-745-0000',
    description: 'Community mosque offering daily prayers, Jumu\'ah, and Islamic education.',
    facilities: ['Daily Prayers', 'Jumu\'ah', 'Quran Classes'],
  },
  {
    id: '4',
    name: 'Dar-E-Abbas Mosque',
    type: 'Mosque & Husainiya',
    address: '1710 Ellesmere Rd, Scarborough, ON',
    description: 'Serving the Scarborough community with daily prayers and weekly programs.',
    facilities: ['Daily Prayers', 'Majalis Hall', 'Parking'],
  },
]

export default function MosquesPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Building className="w-5 h-5 text-gold" />
          <h1 className="text-3xl font-bold text-white">Mosques & Imambargahs</h1>
        </div>
        <p className="text-white/45 text-sm">Find Shia mosques, imambargahs, and husainiyas across Toronto and the GTA.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mosques.map(mosque => (
          <div
            key={mosque.id}
            className="rounded-2xl border border-white/8 bg-[#141414] p-5 hover:border-gold/20 transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h2 className="text-base font-semibold text-white mb-1">{mosque.name}</h2>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-gold/10 text-gold border border-gold/15 font-medium">
                  {mosque.type}
                </span>
              </div>
            </div>

            <p className="text-xs text-white/45 leading-relaxed mb-4">{mosque.description}</p>

            <div className="space-y-1.5 mb-4">
              <div className="flex items-center gap-2 text-xs text-white/40">
                <MapPin className="w-3.5 h-3.5 text-gold/50 flex-shrink-0" />
                {mosque.address}
              </div>
              {mosque.phone && (
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <Phone className="w-3.5 h-3.5 text-gold/50 flex-shrink-0" />
                  {mosque.phone}
                </div>
              )}
              {mosque.website && (
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <Globe className="w-3.5 h-3.5 text-gold/50 flex-shrink-0" />
                  <span>{mosque.website}</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {mosque.facilities.map(f => (
                <span key={f} className="text-[10px] px-2 py-0.5 rounded-full bg-white/4 border border-white/8 text-white/40">
                  {f}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
