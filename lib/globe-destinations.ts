export type GlobeDestination = {
  slug: string
  label: string
  place: string
  shortPlace: string
  lat: number
  lng: number
}

/**
 * Markers and flight routes rendered on the globe. Labels use the city that
 * best represents each destination on the map, while `slug` still points at
 * the full destination page in lib/destinations.ts.
 */
export const GLOBE_DESTINATIONS: GlobeDestination[] = [
  { slug: 'india', label: 'India', place: 'South Asia', shortPlace: 'South Asia', lat: 22.0, lng: 78.0 },
  {
    slug: 'middle-east',
    label: 'Dubai',
    place: 'United Arab Emirates',
    shortPlace: 'UAE',
    lat: 25.2048,
    lng: 55.2708,
  },
  { slug: 'singapore', label: 'Singapore', place: 'Singapore', shortPlace: 'Singapore', lat: 1.35, lng: 103.82 },
  { slug: 'maldives', label: 'Maldives', place: 'Indian Ocean', shortPlace: 'Indian Ocean', lat: 3.5, lng: 73.5 },
  { slug: 'europe', label: 'Paris', place: 'France', shortPlace: 'France', lat: 48.8566, lng: 2.3522 },
  { slug: 'switzerland', label: 'Switzerland', place: 'The Alps', shortPlace: 'The Alps', lat: 46.82, lng: 8.23 },
  { slug: 'japan', label: 'Japan', place: 'East Asia', shortPlace: 'East Asia', lat: 36.5, lng: 138.5 },
  { slug: 'australia', label: 'Australia', place: 'Oceania', shortPlace: 'Oceania', lat: -25.3, lng: 133.8 },
  {
    slug: 'southeast-asia',
    label: 'Southeast Asia',
    place: 'Thailand & beyond',
    shortPlace: 'Thailand',
    lat: 13.5,
    lng: 104.0,
  },
]

/** Routes that depart from the India hub and are highlighted on the globe. */
export const ROUTABLE_DESTINATIONS = GLOBE_DESTINATIONS.filter(
  (destination) => destination.slug !== 'india',
)

/** Ordered stops for the scroll journey, following the featured flight path. */
export const JOURNEY_STOPS = GLOBE_DESTINATIONS.filter(
  (destination) => destination.slug !== 'southeast-asia',
)

export function getGlobeDestination(slug: string | null) {
  if (!slug) return undefined
  return GLOBE_DESTINATIONS.find((destination) => destination.slug === slug)
}
