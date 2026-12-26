export const SITE = {
  name: 'TravelScape Holidays',
  tagline: 'Escape to Explore',
  description:
    'TravelScape Holidays designs immersive journeys across Asia, Europe, the Middle East and Oceania — from first idea to final boarding pass.',
  whatsappUrl: 'https://wa.me/message/2TEVHBUZMXX3C1',
  email: 'hello@travelscapeholidays.com',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/travelscapeholidays' },
    { label: 'Facebook', href: 'https://www.facebook.com/travelscapeholidays' },
    { label: 'YouTube', href: 'https://www.youtube.com/@travelscapeholidays' },
  ],
} as const

export const NAV_LINKS = [
  { href: '/destinations', label: 'Destinations' },
  { href: '/experiences', label: 'Experiences' },
  { href: '/itineraries', label: 'Itineraries' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const

export const BUDGET_RANGES = [
  'Under $1,000 per person',
  '$1,000 – $2,500 per person',
  '$2,500 – $5,000 per person',
  '$5,000+ per person',
  'Not sure yet — help me decide',
] as const

export const HOLIDAY_TYPES = [
  'Family',
  'Honeymoon',
  'Adventure',
  'Luxury',
  'Spiritual',
  'Group / Celebration',
] as const

export type EnquiryDetails = {
  name: string
  destination: string
  dates: string
  travellers: string
  holidayType: string
  budget: string
  notes?: string
  extra?: string
}

export function buildEnquiryMessage(details: EnquiryDetails) {
  const lines = [
    'Hello TravelScape Holidays! I would like to plan a journey.',
    '',
    `Name: ${details.name || '—'}`,
    `Destination: ${details.destination || '—'}`,
    `Travel dates: ${details.dates || '—'}`,
    `Travellers: ${details.travellers || '—'}`,
    `Holiday type: ${details.holidayType || '—'}`,
    `Budget range: ${details.budget || '—'}`,
    `Additional requests: ${details.notes?.trim() ? details.notes.trim() : 'None'}`,
  ]

  if (details.extra) {
    lines.push('', details.extra)
  }

  lines.push('', 'Sent from the TravelScape Holidays website.')
  return lines.join('\n')
}

export function whatsappLink(message?: string) {
  if (!message) return SITE.whatsappUrl
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`
}

export function destinationEnquiryMessage(destinationName: string) {
  return buildEnquiryMessage({
    name: '',
    destination: destinationName,
    dates: '',
    travellers: '',
    holidayType: '',
    budget: '',
    notes: `I'm interested in a journey to ${destinationName}. Please share itinerary ideas and next steps.`,
  }).replace('Name: —', 'Name: (please add your name)')
}
