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
  // Julian Day Number from Gregorian date
  const y = date.getFullYear()
  const m = date.getMonth() + 1
  const d = date.getDate()

  const jd = Math.floor((1461 * (y + 4800 + Math.floor((m - 14) / 12))) / 4)
    + Math.floor((367 * (m - 2 - 12 * Math.floor((m - 14) / 12))) / 12)
    - Math.floor((3 * Math.floor((y + 4900 + Math.floor((m - 14) / 12)) / 100)) / 4)
    + d - 32075

  // Convert JD to Hijri
  let l = jd - 1948440 + 10632
  const n = Math.floor((l - 1) / 10631)
  l = l - 10631 * n + 354
  const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719)
    + Math.floor(l / 5670) * Math.floor((43 * l) / 15238)
  l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50)
    - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29
  const hijriYear = 30 * n + j - 30
  const hijriMonth = Math.floor((24 * (l - 1)) / 709)
  const hijriDay = l - Math.floor((709 * hijriMonth + 1) / 24)

  const monthName = HIJRI_MONTHS[hijriMonth] ?? 'Unknown'

  return {
    day: hijriDay,
    month: monthName,
    monthArabic: HIJRI_MONTHS_ARABIC[hijriMonth] ?? '',
    year: hijriYear,
    gregorian: date.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' }),
    significance: MONTH_SIGNIFICANCE[monthName] ?? 'Islamic lunar calendar month',
  }
}
