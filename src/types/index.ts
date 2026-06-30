export type EventType = 'MAJLIS' | 'LECTURE' | 'PROGRAM' | 'YOUTH' | 'LADIES'
export type BusinessCategory =
  | 'GROCERY'
  | 'REAL_ESTATE'
  | 'CLOTHING'
  | 'DOCTOR'
  | 'LAWYER'
  | 'RESTAURANT'
  | 'TECH'
  | 'FINANCE'
  | 'OTHER'
export type NiyazType = 'RESTAURANT' | 'HOME'
export type CenterType = 'IMAMBARGAH' | 'MOSQUE' | 'CENTER' | 'HUSAINIYA'

export interface Event {
  id: string
  title: string
  type: EventType
  center: string
  speaker?: string
  date: string
  time: string
  language: string
  isTonight: boolean
  isFeatured?: boolean
  description?: string
  location: string
  address: string
  badgeColor: 'purple' | 'green' | 'blue' | 'yellow' | 'red'
}

export interface Center {
  id: string
  name: string
  type: CenterType
  address: string
  city: string
  phone?: string
  website?: string
  description?: string
  eventCount: number
}

export interface Business {
  id: string
  name: string
  category: BusinessCategory
  description: string
  address: string
  city: string
  phone?: string
  website?: string
  whatsapp?: string
  isVerified: boolean
  isFeatured: boolean
}

export interface Niyaz {
  id: string
  name: string
  type: NiyazType
  description: string
  phone: string
  serviceArea: string
  pickup: boolean
  delivery: boolean
  categories: string[]
  isVerified: boolean
}

export interface Scholar {
  id: string
  name: string
  specialty: string
  city: string
  upcomingEvents: number
  bio: string
}

export interface ScheduleItem {
  time: string
  title: string
  speaker?: string
  location: string
  type: EventType
}

export interface NavItem {
  label: string
  href: string
  hasDropdown?: boolean
}

export interface Stat {
  label: string
  value: number
  suffix?: string
  icon: string
}
