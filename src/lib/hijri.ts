// Hijri date calculation based on the Umm al-Qura algorithm
const HIJRI_MONTHS = [
  'Muharram', 'Safar', "Rabi' al-Awwal", "Rabi' al-Thani",
  'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', "Sha'ban",
  'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah',
]

const HIJRI_MONTHS_ARABIC = [
  'مُحَرَّم', 'صَفَر', 'رَبِيعُ ٱلْأَوَّل', 'رَبِيعُ ٱلْآخِر',
  'جُمَادَىٰ ٱلْأُولَىٰ', 'جُمَادَىٰ ٱلْآخِرَة', 'رَجَب', 'شَعْبَان',
  'رَمَضَان', 'شَوَّال', 'ذُو ٱلْقَعْدَة', 'ذُو ٱلْحِجَّة',
]

const MONTH_SIGNIFICANCE: Record<string, string> = {
  'Muharram': 'The sacred month of mourning — Ashura on the 10th',
  'Safar': 'Month of reflection and remembrance',
  "Rabi' al-Awwal": 'Birth month of the Prophet Muhammad (PBUH)',
  "Rabi' al-Thani": 'Month of continued blessings',
  'Jumada al-Awwal': 'Month of frozen water',
  'Jumada al-Thani': 'Month of remembrance',
  'Rajab': 'Sacred month — birth of Imam Ali (AS) on the 13th',
  "Sha'ban": 'Month of the Prophet — birth of Imam Hussain (AS)',
  'Ramadan': 'The holy month of fasting and revelation of the Quran',
  'Shawwal': 'Month of Eid al-Fitr celebrations',
  "Dhu al-Qi'dah": 'Month of Sacred Pilgrimage Preparation',
  'Dhu al-Hijjah': 'Month of Hajj — Eid al-Adha on the 10th',
}

export interface HijriDate {
  day: number
  month: string
  monthArabic: string
  year: number
  gregorian: string
  significance: string
}

export function getHijriDate(date: Date = new Date()): HijriDate {
  // Use Intl with the Umm al-Qura calendar (official Islamic calendar)
  const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(date)

  const year = parseInt(parts.find(p => p.type === 'year')!.value)
  const month = parseInt(parts.find(p => p.type === 'month')!.value) // 1-indexed
  const day = parseInt(parts.find(p => p.type === 'day')!.value)

  const monthIdx = month - 1
  const monthName = HIJRI_MONTHS[monthIdx] ?? 'Unknown'

  return {
    day,
    month: monthName,
    monthArabic: HIJRI_MONTHS_ARABIC[monthIdx] ?? '',
    year,
    gregorian: date.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' }),
    significance: MONTH_SIGNIFICANCE[monthName] ?? 'Islamic lunar calendar month',
  }
}
