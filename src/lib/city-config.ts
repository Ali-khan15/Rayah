export const CITIES = [
  // Canada
  { label: 'Toronto', value: 'Toronto', country: 'Canada' },
  { label: 'Mississauga', value: 'Mississauga', country: 'Canada' },
  { label: 'Brampton', value: 'Brampton', country: 'Canada' },
  { label: 'Vancouver', value: 'Vancouver', country: 'Canada' },
  { label: 'Calgary', value: 'Calgary', country: 'Canada' },
  { label: 'Edmonton', value: 'Edmonton', country: 'Canada' },
  { label: 'Ottawa', value: 'Ottawa', country: 'Canada' },
  { label: 'Montreal', value: 'Montreal', country: 'Canada' },
  { label: 'Hamilton', value: 'Hamilton', country: 'Canada' },
  // United States
  { label: 'New York', value: 'New York', country: 'USA' },
  { label: 'Los Angeles', value: 'Los Angeles', country: 'USA' },
  { label: 'Houston', value: 'Houston', country: 'USA' },
  { label: 'Detroit', value: 'Detroit', country: 'USA' },
  { label: 'Chicago', value: 'Chicago', country: 'USA' },
  { label: 'Dallas', value: 'Dallas', country: 'USA' },
  { label: 'Washington DC', value: 'Washington DC', country: 'USA' },
  { label: 'San Francisco', value: 'San Francisco', country: 'USA' },
  { label: 'Dearborn', value: 'Dearborn', country: 'USA' },
  // United Kingdom
  { label: 'London', value: 'London', country: 'UK' },
  { label: 'Birmingham', value: 'Birmingham', country: 'UK' },
  { label: 'Manchester', value: 'Manchester', country: 'UK' },
  { label: 'Bradford', value: 'Bradford', country: 'UK' },
  { label: 'Leicester', value: 'Leicester', country: 'UK' },
  // Europe
  { label: 'Hamburg', value: 'Hamburg', country: 'Germany' },
  { label: 'Berlin', value: 'Berlin', country: 'Germany' },
  { label: 'Frankfurt', value: 'Frankfurt', country: 'Germany' },
  { label: 'Stockholm', value: 'Stockholm', country: 'Sweden' },
  { label: 'Amsterdam', value: 'Amsterdam', country: 'Netherlands' },
  { label: 'Paris', value: 'Paris', country: 'France' },
  // Middle East
  { label: 'Dubai', value: 'Dubai', country: 'UAE' },
  { label: 'Abu Dhabi', value: 'Abu Dhabi', country: 'UAE' },
  { label: 'Kuwait City', value: 'Kuwait City', country: 'Kuwait' },
  { label: 'Manama', value: 'Manama', country: 'Bahrain' },
  { label: 'Doha', value: 'Doha', country: 'Qatar' },
  { label: 'Riyadh', value: 'Riyadh', country: 'Saudi Arabia' },
  { label: 'Baghdad', value: 'Baghdad', country: 'Iraq' },
  { label: 'Najaf', value: 'Najaf', country: 'Iraq' },
  { label: 'Karbala', value: 'Karbala', country: 'Iraq' },
  { label: 'Basra', value: 'Basra', country: 'Iraq' },
  { label: 'Tehran', value: 'Tehran', country: 'Iran' },
  { label: 'Mashhad', value: 'Mashhad', country: 'Iran' },
  { label: 'Qom', value: 'Qom', country: 'Iran' },
  { label: 'Isfahan', value: 'Isfahan', country: 'Iran' },
  { label: 'Beirut', value: 'Beirut', country: 'Lebanon' },
  { label: 'Damascus', value: 'Damascus', country: 'Syria' },
  // South Asia
  { label: 'Karachi', value: 'Karachi', country: 'Pakistan' },
  { label: 'Lahore', value: 'Lahore', country: 'Pakistan' },
  { label: 'Islamabad', value: 'Islamabad', country: 'Pakistan' },
  { label: 'Quetta', value: 'Quetta', country: 'Pakistan' },
  { label: 'Mumbai', value: 'Mumbai', country: 'India' },
  { label: 'Lucknow', value: 'Lucknow', country: 'India' },
  { label: 'Hyderabad', value: 'Hyderabad', country: 'India' },
  { label: 'Delhi', value: 'Delhi', country: 'India' },
  { label: 'Dhaka', value: 'Dhaka', country: 'Bangladesh' },
  // South Asia (more)
  { label: 'New Delhi', value: 'New Delhi', country: 'India' },
  { label: 'Colombo', value: 'Colombo', country: 'Sri Lanka' },
  // East Africa
  { label: 'Nairobi', value: 'Nairobi', country: 'Kenya' },
  { label: 'Dar es Salaam', value: 'Dar es Salaam', country: 'Tanzania' },
  // Oceania
  { label: 'Sydney', value: 'Sydney', country: 'Australia' },
  { label: 'Melbourne', value: 'Melbourne', country: 'Australia' },
]

export const DEFAULT_CITY = 'Toronto'

export function getCityLabel(value: string): string {
  if (!value) return 'All Cities'
  const match = CITIES.find(c => c.value === value)
  return match ? match.label : value
}
