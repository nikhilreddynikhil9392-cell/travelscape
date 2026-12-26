export type Region = 'Asia' | 'Europe' | 'Middle East' | 'Oceania'

export type GalleryImage = {
  src: string
  alt: string
}

export type Destination = {
  slug: string
  name: string
  region: Region
  coordinates: { lat: number; lng: number }
  tagline: string
  summary: string
  overview: string[]
  highlights: string[]
  bestExperiences: { title: string; description: string }[]
  suggestedDuration: string
  bestTime: string
  idealFor: string[]
  heroImage: string
  detailImage: string
  gallery: GalleryImage[]
  itinerarySlug: string
  relatedExperiences: string[]
}

export const REGIONS: Region[] = ['Asia', 'Europe', 'Middle East', 'Oceania']

export const HUB = { name: 'India', lat: 28.6, lng: 77.2 }

export const DESTINATIONS: Destination[] = [
  {
    slug: 'india',
    name: 'India',
    region: 'Asia',
    coordinates: { lat: 22.0, lng: 78.0 },
    tagline: 'Timeless wonders, vivid contrasts.',
    summary:
      'Marble monuments at dawn, palace cities in the desert and slow houseboat days in the tropics — India packs a lifetime of travel into one journey.',
    overview: [
      'Few places shift your sense of scale like India. One morning you are watching the Taj Mahal emerge from the mist over the Yamuna; the next you are winding through Rajasthan’s fort-topped cities or drifting past coconut palms on a Kerala backwater.',
      'Because the country is so vast, the art is in editing. We design India trips around a single arc — a classic north, a slow south, or a Himalayan escape — with enough breathing room to actually take it in.',
    ],
    highlights: [
      'Taj Mahal at first light, before the crowds arrive',
      'Amber Fort and the bazaars of Jaipur',
      'Sunrise boat ride along the ghats of Varanasi',
      'Houseboat nights on the Kerala backwaters',
      'Tea estates and mountain air in the Himalayan foothills',
    ],
    bestExperiences: [
      {
        title: 'Golden Triangle, unhurried',
        description:
          'Delhi, Agra and Jaipur connected by private driver or express trains, with early entry at the Taj and a local guide who reads the walled city like a book.',
      },
      {
        title: 'Sacred rivers & rituals',
        description:
          'Evening aarti in Varanasi from a private boat and a quiet dawn on the ghats — one of travel’s great and humbling spectacles.',
      },
      {
        title: 'Southern slow lane',
        description:
          'Forts, spice towns and backwater houseboats in Kerala and Karnataka, paced for warm evenings and long meals.',
      },
    ],
    suggestedDuration: '7–10 days',
    bestTime: 'October – March',
    idealFor: ['First-time visitors', 'Families', 'Cultural explorers'],
    heroImage: '/images/destinations/india-hero.webp',
    detailImage: '/images/destinations/india-detail.webp',
    gallery: [
      { src: '/images/destinations/india-hero.webp', alt: 'The Taj Mahal at sunrise seen across misty water' },
      { src: '/images/destinations/india-detail.webp', alt: 'A wooden houseboat gliding through palm-lined Kerala backwaters at sunset' },
      { src: '/images/experiences/spiritual.webp', alt: 'Floating oil lamps drifting on a sacred river at dusk' },
    ],
    itinerarySlug: 'golden-triangle-sacred-rivers',
    relatedExperiences: ['spiritual', 'family', 'luxury'],
  },
  {
    slug: 'europe',
    name: 'Europe',
    region: 'Europe',
    coordinates: { lat: 44.5, lng: 12.5 },
    tagline: 'Old-world romance, new horizons.',
    summary:
      'Alpine lakes, Mediterranean coves, art capitals and slow rail journeys — Europe is best taken in rhythm, one region at a time.',
    overview: [
      'Europe rewards the traveller who lingers. A week can hold a Paris morning, a cogwheel train into the Alps and a Venice evening — if the connections are planned with a little care.',
      'We build Europe around rail and road: two nights here, three there, with the right seat on the right train and a dinner table booked for the evening you arrive.',
    ],
    highlights: [
      'Paris mornings along the Seine',
      'Swiss Alps by panoramic rail',
      'Venice canals at dusk',
      'Florence’s galleries and Tuscan hill towns',
      'Rome’s ancient streets and piazzas',
    ],
    bestExperiences: [
      {
        title: 'By rail, city to city',
        description:
          'High-speed trains and scenic routes joined into one seamless itinerary, with hotels within walking distance of the station.',
      },
      {
        title: 'Alpine interludes',
        description:
          'Two or three nights in a lakeside village, a mountain day out and an unhurried dinner overlooking snowfields.',
      },
      {
        title: 'Art & table',
        description:
          'Museum mornings paired with market afternoons, cellar visits and long dinners in the regions that made them famous.',
      },
    ],
    suggestedDuration: '10–14 days',
    bestTime: 'April – October',
    idealFor: ['Couples', 'Families', 'Rail travellers'],
    heroImage: '/images/destinations/europe-hero.webp',
    detailImage: '/images/destinations/europe-detail.webp',
    gallery: [
      { src: '/images/destinations/europe-hero.webp', alt: 'An alpine lake town glowing at blue hour beneath snow-capped peaks' },
      { src: '/images/destinations/europe-detail.webp', alt: 'Pastel cliffside houses above a deep blue Mediterranean bay at dusk' },
      { src: '/images/experiences/luxury.webp', alt: 'An infinity pool overlooking a deep blue sea at dusk' },
    ],
    itinerarySlug: 'paris-alps-and-italy',
    relatedExperiences: ['luxury', 'family', 'group'],
  },
  {
    slug: 'southeast-asia',
    name: 'Southeast Asia',
    region: 'Asia',
    coordinates: { lat: 13.5, lng: 104.0 },
    tagline: 'Islands, lanterns and slow sunsets.',
    summary:
      'Emerald bays, lantern-lit old towns and reef-filled seas — Southeast Asia is the art of the easy, sun-warmed escape.',
    overview: [
      'It’s the region people return to: longtail boats between limestone islands, breakfast in a Balinese courtyard, ancient lantern towns that come alive after dark.',
      'Trips here are built around one or two bases, so transfers stay short and the rhythm stays slow. Add an island chapter and a city chapter, and let the rest of the plan breathe.',
    ],
    highlights: [
      'Karst island bays and longtail boat days',
      'Bali’s rice terraces and temple mornings',
      'Lantern-lit riverside lanes in Hoi An',
      'Reef snorkelling over clear coral gardens',
      'Street food tours after dark',
    ],
    bestExperiences: [
      {
        title: 'Island hopping',
        description:
          'A private boat through limestone cliffs and lagoons, with snorkelling stops and lunch on a quiet beach.',
      },
      {
        title: 'Old towns after dark',
        description:
          'Lantern markets, riverside cafés and heritage shophouses in towns like Hoi An and Luang Prabang.',
      },
      {
        title: 'Wellness & slow food',
        description: 'Ubud’s studios and spa mornings, cooking classes and farm-to-table dinners.',
      },
    ],
    suggestedDuration: '6–9 days',
    bestTime: 'November – April',
    idealFor: ['Honeymooners', 'Families', 'Slow travellers'],
    heroImage: '/images/destinations/southeast-asia-hero.webp',
    detailImage: '/images/destinations/southeast-asia-detail.webp',
    gallery: [
      { src: '/images/destinations/southeast-asia-hero.webp', alt: 'Aerial view of emerald karst island bays at golden hour' },
      { src: '/images/destinations/southeast-asia-detail.webp', alt: 'Lanterns glowing over a riverside town at blue hour' },
      { src: '/images/destinations/southeast-asia-gallery.webp', alt: 'Terraced rice fields on a Balinese hillside at sunrise' },
    ],
    itinerarySlug: 'bali-and-island-escapes',
    relatedExperiences: ['honeymoon', 'family', 'adventure'],
  },
  {
    slug: 'middle-east',
    name: 'Middle East',
    region: 'Middle East',
    coordinates: { lat: 25.2, lng: 55.3 },
    tagline: 'Deserts, skylines and ancient wonders.',
    summary:
      'Golden dunes, record-breaking skylines and rock-cut cities older than memory — the Middle East is a study in contrast.',
    overview: [
      'One day you are riding up a glass tower above the clouds; the next you are watching the light change on a rose-red canyon carved by an ancient people. The Middle East is a region of bold contrasts that fit beautifully into one trip.',
      'Cooler months make exploration comfortable, and short flights link the Gulf’s cities with the deserts and heritage sites of the wider region.',
    ],
    highlights: [
      'Dune drives and desert camps under the stars',
      'Dubai’s skyline and the old souks',
      'The rock-cut Treasury of Petra',
      'Abu Dhabi’s grand mosques and museums',
      'Wadi Rum’s otherworldly valleys',
    ],
    bestExperiences: [
      {
        title: 'Skyline & souks',
        description:
          'Observation decks and museums balanced with the spice lanes and gold markets of old Dubai.',
      },
      {
        title: 'Desert nights',
        description: 'A sunset dune drive to a private camp, dinner over live coals and a sky thick with stars.',
      },
      {
        title: 'Ancient routes',
        description: 'A short hop to Jordan for Petra at first light and a night in a Wadi Rum camp.',
      },
    ],
    suggestedDuration: '5–7 days',
    bestTime: 'November – March',
    idealFor: ['Families', 'Luxury travellers', 'First-time visitors'],
    heroImage: '/images/destinations/middle-east-hero.webp',
    detailImage: '/images/destinations/middle-east-detail.webp',
    gallery: [
      { src: '/images/destinations/middle-east-hero.webp', alt: 'Rolling desert dunes at dusk with a distant skyline glowing' },
      { src: '/images/destinations/middle-east-detail.webp', alt: 'A rose-red rock-cut facade glowing in warm morning light' },
      { src: '/images/destinations/middle-east-gallery.webp', alt: 'A glowing futuristic skyline rising from the desert at blue hour' },
    ],
    itinerarySlug: 'skylines-and-ancient-wonders',
    relatedExperiences: ['luxury', 'family', 'group'],
  },
  {
    slug: 'maldives',
    name: 'Maldives',
    region: 'Asia',
    coordinates: { lat: 3.5, lng: 73.5 },
    tagline: 'Barefoot luxury, endless blue.',
    summary:
      'One island, one resort, one horizon — the Maldives is the rare destination designed purely for doing beautifully little.',
    overview: [
      'In the Maldives, the itinerary is simple: wake over water, swim the house reef, eat something fresh, repeat. What varies is the setting — an overwater villa with a private deck, a garden beach hideaway, or a resort built around a protected reef.',
      'Choosing the right island for your pace (and the season) is the whole game. We match you to a resort by reef quality, transfer method and mood.',
    ],
    highlights: [
      'Overwater villas with private decks',
      'House-reef snorkelling with manta rays and turtles',
      'Sandbank picnics for two',
      'Sunset dolphin cruises',
      'Spa rituals over the lagoon',
    ],
    bestExperiences: [
      {
        title: 'House-reef days',
        description: 'Step off your deck into a living coral garden — snorkel or dive it with a resort guide.',
      },
      {
        title: 'Adults-only calm or family ease',
        description: 'We steer honeymooners and families to different islands, each with the right atmosphere.',
      },
      {
        title: 'Seaplane arrivals',
        description: 'A short flight over the atolls’ turquoise rings — the arrival is half the experience.',
      },
    ],
    suggestedDuration: '4–6 nights',
    bestTime: 'November – April',
    idealFor: ['Honeymooners', 'Couples', 'Families'],
    heroImage: '/images/destinations/maldives-hero.webp',
    detailImage: '/images/destinations/maldives-detail.webp',
    gallery: [
      { src: '/images/destinations/maldives-hero.webp', alt: 'Aerial view of overwater villas curving over a turquoise lagoon' },
      { src: '/images/destinations/maldives-detail.webp', alt: 'A manta ray gliding over a coral reef in clear water' },
      { src: '/images/experiences/honeymoon.webp', alt: 'A couple walking along an overwater jetty at sunset' },
    ],
    itinerarySlug: 'maldives-lagoon-reset',
    relatedExperiences: ['honeymoon', 'luxury', 'family'],
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    region: 'Asia',
    coordinates: { lat: 1.35, lng: 103.82 },
    tagline: 'A city of gardens and skyline glow.',
    summary:
      'Compact, immaculate and endlessly surprising — Singapore blends futuristic gardens, hawker food and tropical islands in one easy city break.',
    overview: [
      'Singapore might be the most effortless first stop in Asia. Efficient transport, world-class food and attractions that consistently surprise make it ideal for families and couples alike.',
      'Four days is enough for the icons, with time left over for the neighbourhoods — Kampong Glam’s murals, Little India’s spice shops, Tiong Bahru’s cafés and an evening at a hawker centre with a local host.',
    ],
    highlights: [
      'Gardens by the Bay light show',
      'Marina Bay skyline at blue hour',
      'Sentosa beaches and attractions',
      'Hawker centre food crawl',
      'Kampong Glam and Little India walks',
    ],
    bestExperiences: [
      {
        title: 'Gardens after dark',
        description: 'The Supertree Grove’s light and sound show, followed by a walk along the water to Marina Bay.',
      },
      {
        title: 'Hawker table-hop',
        description: 'A guided evening of small plates that locals actually queue for.',
      },
      {
        title: 'Island resort pace',
        description: 'Sentosa’s beaches and gentle attractions for families; cable cars and sunset drinks for the rest.',
      },
    ],
    suggestedDuration: '3–5 days',
    bestTime: 'February – April',
    idealFor: ['Families', 'First-time Asia travellers', 'Short breaks'],
    heroImage: '/images/destinations/singapore-hero.webp',
    detailImage: '/images/destinations/singapore-detail.webp',
    gallery: [
      { src: '/images/destinations/singapore-hero.webp', alt: 'Singapore skyline and illuminated gardens reflected on the bay at blue hour' },
      { src: '/images/destinations/singapore-detail.webp', alt: 'Glowing vertical garden towers lit by violet and blue light at night' },
      { src: '/images/experiences/family.webp', alt: 'A family on a tropical beach at sunset seen from behind' },
    ],
    itinerarySlug: 'singapore-city-and-gardens',
    relatedExperiences: ['family', 'luxury', 'spiritual'],
  },
  {
    slug: 'switzerland',
    name: 'Switzerland',
    region: 'Europe',
    coordinates: { lat: 46.82, lng: 8.23 },
    tagline: 'Alpine air, lakeside calm.',
    summary:
      'Snow-bright peaks, turquoise lakes and trains that take you into postcards — Switzerland is precision-engineered wonder.',
    overview: [
      'No country makes travel feel this seamless. Switzerland is woven together by trains, boats and cable cars, so a single week can hold Lucerne’s lake, the Jungfrau’s glaciers and Zermatt’s Matterhorn views.',
      'We plan the mountain days around the weather and leave afternoons free for lakeside lunches, spa time and slow strolls through car-free villages.',
    ],
    highlights: [
      'Jungfraujoch — the Top of Europe',
      'Panoramic trains through the Alps',
      'Zermatt and the Matterhorn',
      'Lake Lucerne boat rides',
      'Lauterbrunnen’s waterfalls and valleys',
    ],
    bestExperiences: [
      {
        title: 'Mountain railways',
        description: 'Cogwheel trains, cable cars and glacier vistas, with seats booked and routes timed.',
      },
      {
        title: 'Lake & village days',
        description: 'Boat rides and lakeside promenades in Lucerne and Interlaken, unhurried and family-friendly.',
      },
      {
        title: 'Alpine wellness',
        description: 'Spa residences and quiet chalet hotels, with saunas looking out at the snow line.',
      },
    ],
    suggestedDuration: '5–7 days',
    bestTime: 'June – September; December – March for snow',
    idealFor: ['Families', 'Couples', 'Rail and hiking lovers'],
    heroImage: '/images/destinations/switzerland-hero.webp',
    detailImage: '/images/destinations/switzerland-detail.webp',
    gallery: [
      { src: '/images/destinations/switzerland-hero.webp', alt: 'A red panoramic train crossing a stone viaduct in the Swiss Alps' },
      { src: '/images/destinations/switzerland-detail.webp', alt: 'A snow-covered chalet village beside a turquoise alpine lake at sunset' },
      { src: '/images/experiences/adventure.webp', alt: 'Hikers on a high mountain ridge at sunrise' },
    ],
    itinerarySlug: 'alpine-summit-and-lakes',
    relatedExperiences: ['adventure', 'luxury', 'family'],
  },
  {
    slug: 'japan',
    name: 'Japan',
    region: 'Asia',
    coordinates: { lat: 36.5, lng: 138.5 },
    tagline: 'Neon nights and quiet temples.',
    summary:
      'A country where bullet trains stitch neon cities to mossy temples, and every meal is an event — Japan is travel in high definition.',
    overview: [
      'Japan balances extremes better than anywhere. Rush-hour Shibuya and the hush of Kyoto’s stone gardens; a bowl of ramen at a counter and a kaiseki dinner; cherry blossom corridors and snow monkeys in hot springs.',
      'Trains make it all simple. We build a loop — typically Tokyo, Hakone, Kyoto, Nara and Osaka — with rail passes sorted, ryokan nights booked and the right temples saved for early mornings.',
    ],
    highlights: [
      'Cherry blossom season in Kyoto and Tokyo',
      'Fushimi Inari’s thousand torii gates',
      'Bullet-train travel between cities',
      'Nara’s free-roaming deer park',
      'Hakone onsen with Fuji views',
    ],
    bestExperiences: [
      {
        title: 'Temples at first light',
        description: 'Beat the crowds to Fushimi Inari and Kyoto’s eastern temples, then slow down over matcha.',
      },
      {
        title: 'Ryokan night',
        description: 'A traditional inn with in-room kaiseki dinner and a private hot-spring bath.',
      },
      {
        title: 'City energy',
        description: 'Tokyo’s neighbourhoods with a local guide, from Asakusa to Shibuya’s night streets.',
      },
    ],
    suggestedDuration: '8–11 days',
    bestTime: 'March – May; October – November',
    idealFor: ['First-time visitors', 'Couples', 'Food lovers'],
    heroImage: '/images/destinations/japan-hero.webp',
    detailImage: '/images/destinations/japan-detail.webp',
    gallery: [
      { src: '/images/destinations/japan-hero.webp', alt: 'Mount Fuji rising above a lake at dawn behind a red pagoda' },
      { src: '/images/destinations/japan-detail.webp', alt: 'A lantern-lit wooden laneway in Kyoto at night' },
      { src: '/images/destinations/japan-gallery.webp', alt: 'A neon-lit Tokyo street at night with rain reflections' },
    ],
    itinerarySlug: 'japan-in-bloom',
    relatedExperiences: ['spiritual', 'family', 'luxury'],
  },
  {
    slug: 'australia',
    name: 'Australia',
    region: 'Oceania',
    coordinates: { lat: -25.3, lng: 133.8 },
    tagline: 'Reefs, red earth and harbour light.',
    summary:
      'From Sydney’s famous harbour to coral gardens and the red heart of the outback, Australia is a continent-sized adventure.',
    overview: [
      'Australia is big, so the smart itineraries pick two or three chapters: Sydney’s harbour and Blue Mountains, tropical Queensland and the Great Barrier Reef, and the outback’s vast plains around Uluru.',
      'Internal flights tie it together, and we build in buffer days around reefs and flights so weather never steals the highlight.',
    ],
    highlights: [
      'Sydney Harbour and the Opera House',
      'Great Barrier Reef snorkel or dive',
      'Daintree rainforest and Cape Tribulation',
      'Uluru at sunrise and sunset',
      'Blue Mountains lookouts and trails',
    ],
    bestExperiences: [
      {
        title: 'Reef day',
        description:
          'A high-speed catamaran to the outer reef for snorkelling or an intro dive with marine biologists.',
      },
      {
        title: 'Harbour city',
        description: 'Ferries, coastal walks and sunset at Manly — Sydney’s icons with local shortcuts.',
      },
      {
        title: 'Red centre',
        description: 'Base walks, an artist-led cultural experience and dinner under a field of desert stars.',
      },
    ],
    suggestedDuration: '9–12 days',
    bestTime: 'September – November; March – May',
    idealFor: ['Families', 'Adventure seekers', 'Nature lovers'],
    heroImage: '/images/destinations/australia-hero.webp',
    detailImage: '/images/destinations/australia-detail.webp',
    gallery: [
      { src: '/images/destinations/australia-hero.webp', alt: 'Sydney Opera House and harbour bridge glowing at twilight' },
      { src: '/images/destinations/australia-detail.webp', alt: 'A red sandstone monolith glowing orange at sunset in the outback' },
      { src: '/images/experiences/adventure.webp', alt: 'Hikers on a high mountain ridge at sunrise' },
    ],
    itinerarySlug: 'australia-coast-and-outback',
    relatedExperiences: ['adventure', 'family', 'group'],
  },
]

export function getDestination(slug: string) {
  return DESTINATIONS.find((destination) => destination.slug === slug)
}

export function getDestinationName(slug: string) {
  return getDestination(slug)?.name ?? 'Not sure yet — help me choose'
}

export function formatCoordinates({ lat, lng }: { lat: number; lng: number }) {
  const latLabel = `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? 'N' : 'S'}`
  const lngLabel = `${Math.abs(lng).toFixed(1)}°${lng >= 0 ? 'E' : 'W'}`
  return `${latLabel} · ${lngLabel}`
}
