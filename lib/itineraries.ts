export type ItineraryDay = {
  day: number
  title: string
  description: string
}

export type Itinerary = {
  slug: string
  title: string
  destinationSlug: string
  destinationName: string
  region: string
  days: number
  durationLabel: string
  styles: string[]
  summary: string
  highlights: string[]
  itinerary: ItineraryDay[]
}

export const ITINERARIES: Itinerary[] = [
  {
    slug: 'golden-triangle-sacred-rivers',
    title: 'Golden Triangle & Sacred Rivers',
    destinationSlug: 'india',
    destinationName: 'India',
    region: 'Asia',
    days: 8,
    durationLabel: '8 days / 7 nights',
    styles: ['Spiritual', 'Cultural', 'Family'],
    summary:
      'India’s classic first journey: Mughal marble, Rajput forts and the timeless ghats of Varanasi, linked by private transfers and short domestic flights.',
    highlights: [
      'Taj Mahal at first light with a licensed guide',
      'Amber Fort and the Pink City’s bazaars',
      'Evening Ganga Aarti from a private boat',
      'Hands-on block-printing workshop in Jaipur',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Delhi', description: 'Land at Indira Gandhi International, meet your driver and ease in with an evening at leisure in the leafy avenues of New Delhi.' },
      { day: 2, title: 'Old Delhi & New Delhi', description: 'Cycle-rickshaw lanes around Chandni Chowk and Jama Masjid, then the wide boulevards and India Gate of New Delhi.' },
      { day: 3, title: 'Delhi to Agra', description: 'Travel by express train or private car, explore Agra Fort and the riverside gardens of Mehtab Bagh at sunset.' },
      { day: 4, title: 'Taj Mahal at dawn', description: 'Enter at first light, return for breakfast, then visit the marble inlay workshops of the old city.' },
      { day: 5, title: 'Agra to Jaipur', description: 'Drive via the red sandstone courts of Fatehpur Sikri and arrive in the Pink City by evening.' },
      { day: 6, title: 'Jaipur, the Pink City', description: 'Climb Amber Fort, wander the City Palace and watch the honeycomb facade of Hawa Mahal catch the late sun.' },
      { day: 7, title: 'Fly to Varanasi', description: 'Morning flight to Varanasi, then a private boat for the evening Ganga Aarti along the ghats.' },
      { day: 8, title: 'Sunrise on the Ganges', description: 'A quiet dawn boat ride past the temples and bathers before your onward flight from Varanasi.' },
    ],
  },
  {
    slug: 'alpine-summit-and-lakes',
    title: 'Alpine Summits & Lakes',
    destinationSlug: 'switzerland',
    destinationName: 'Switzerland',
    region: 'Europe',
    days: 6,
    durationLabel: '6 days / 5 nights',
    styles: ['Luxury', 'Adventure', 'Family'],
    summary:
      'Switzerland at its most cinematic — lake towns, cogwheel railways, the Jungfrau glaciers and the Matterhorn, all by scenic train.',
    highlights: [
      'Lake Lucerne cruise and Mount Pilatus cogwheel railway',
      'Two nights in the Jungfrau region',
      'Glacier views from Jungfraujoch or First',
      'Matterhorn views from Zermatt',
    ],
    itinerary: [
      { day: 1, title: 'Arrive Zurich, transfer to Lucerne', description: 'Rail to Lucerne and a lakeside evening walk across the Chapel Bridge.' },
      { day: 2, title: 'Mount Pilatus', description: 'Cruise Lake Lucerne, ride the steep cogwheel railway and return by panoramic gondola.' },
      { day: 3, title: 'Lucerne to Interlaken', description: 'Scenic rail through the Brünig Pass to lakeside Interlaken, with afternoon free by the water.' },
      { day: 4, title: 'Jungfrau region', description: 'A mountain day to Jungfraujoch or Grindelwald First, then waterfalls at Lauterbrunnen.' },
      { day: 5, title: 'Interlaken to Zermatt', description: 'Panoramic rail through the Alps to car-free Zermatt for sunset Matterhorn views.' },
      { day: 6, title: 'Zermatt to Zurich', description: 'Optional sunrise on the Gornergrat, then rail back to Zurich for your departure.' },
    ],
  },
  {
    slug: 'japan-in-bloom',
    title: 'Japan in Bloom',
    destinationSlug: 'japan',
    destinationName: 'Japan',
    region: 'Asia',
    days: 9,
    durationLabel: '9 days / 8 nights',
    styles: ['Spiritual', 'Cultural', 'Family'],
    summary:
      'A first-timer’s loop through Tokyo, Hakone, Kyoto, Nara and Osaka — neon districts, hot-spring nights, temple mornings and bullet trains.',
    highlights: [
      'Tokyo’s neighbourhoods with a local guide',
      'Ryokan night with kaiseki dinner and onsen',
      'Fushimi Inari at sunrise',
      'Bullet train between Tokyo and Kyoto',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Tokyo', description: 'Meet your guide at the airport and settle into the city with an easy orientation walk.' },
      { day: 2, title: 'Tokyo: old and new', description: 'Senso-ji temple in Asakusa, the Meiji Shrine forest and the neon crossing at Shibuya.' },
      { day: 3, title: 'Hakone hot springs', description: 'Ride the Romancecar to Hakone for a ropeway over volcanic valleys and a night in a ryokan.' },
      { day: 4, title: 'Hakone to Kyoto', description: 'Bullet train to Kyoto, then an afternoon exploring the lanes of Higashiyama.' },
      { day: 5, title: 'Kyoto temples & Gion', description: 'Fushimi Inari before the crowds, Kiyomizu-dera and a guided evening walk through Gion.' },
      { day: 6, title: 'Nara day trip', description: 'Deer park, Todai-ji’s great Buddha and quiet garden walks on a day trip from Kyoto.' },
      { day: 7, title: 'Kyoto to Osaka', description: 'Morning at Arashiyama bamboo grove, then a short train to Osaka for street food at Dotonbori.' },
      { day: 8, title: 'Miyajima or free day', description: 'Choose a day trip to Miyajima’s floating shrine or an extra day in Osaka and its castle.' },
      { day: 9, title: 'Departure from Osaka', description: 'Last bowl of ramen and transfer to Kansai airport for your flight home.' },
    ],
  },
  {
    slug: 'bali-and-island-escapes',
    title: 'Bali & Island Escapes',
    destinationSlug: 'southeast-asia',
    destinationName: 'Southeast Asia',
    region: 'Asia',
    days: 7,
    durationLabel: '7 days / 6 nights',
    styles: ['Honeymoon', 'Family', 'Adventure'],
    summary:
      'Rice terraces and temple mornings in Ubud, cliff-backed beaches in the south and a private island-hopping day to Nusa Penida.',
    highlights: [
      'Tegalalang rice terraces and Tirta Empul temple',
      'Private boat day to Nusa Penida',
      'Uluwatu’s cliff temple and Kecak performance',
      'Balinese cooking class in a village kitchen',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Bali', description: 'Private transfer to a courtyard hotel in Ubud, with the afternoon to unwind.' },
      { day: 2, title: 'Ubud rice terraces & temples', description: 'Morning in the Tegalalang terraces, a temple visit and the Monkey Forest at golden hour.' },
      { day: 3, title: 'Waterfalls & villages', description: 'Chase two jungle waterfalls and share lunch in a family home before a leisurely spa evening.' },
      { day: 4, title: 'Nusa Penida island day', description: 'High-speed boat to Nusa Penida for cliff viewpoints like Kelingking Beach and clear-water snorkelling.' },
      { day: 5, title: 'Ubud to the south coast', description: 'Transfer to a beach hotel, stopping at Tanah Lot or a market en route.' },
      { day: 6, title: 'Uluwatu & the southern cliffs', description: 'Beach morning, then Uluwatu Temple for sunset and a fire-lit Kecak dance.' },
      { day: 7, title: 'Departure', description: 'Slow breakfast by the pool before your private transfer to Denpasar airport.' },
    ],
  },
  {
    slug: 'maldives-lagoon-reset',
    title: 'Maldives Lagoon Reset',
    destinationSlug: 'maldives',
    destinationName: 'Maldives',
    region: 'Asia',
    days: 5,
    durationLabel: '5 days / 4 nights',
    styles: ['Honeymoon', 'Luxury'],
    summary:
      'A short, deliberately slow escape: seaplane arrival, an overwater villa, reef mornings and a private sandbank evening.',
    highlights: [
      'Seaplane transfer over the atolls',
      'Overwater villa with direct lagoon access',
      'House-reef snorkelling with a resort guide',
      'Private sandbank picnic and sunset cruise',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Malé', description: 'Meet the resort team at the airport and take the seaplane over turquoise atolls to your island.' },
      { day: 2, title: 'Reef morning, lagoon afternoon', description: 'Guided house-reef snorkel followed by a long lunch and hammock time over the water.' },
      { day: 3, title: 'Sandbank & dolphins', description: 'A private sandbank picnic for two and a sunset cruise watching spinner dolphins.' },
      { day: 4, title: 'Spa & overwater dinner', description: 'Morning yoga or a dive, then a spa ritual and dinner at an overwater restaurant.' },
      { day: 5, title: 'Seaplane back to Malé', description: 'One last swim after breakfast before your seaplane transfer and flight home.' },
    ],
  },
  {
    slug: 'skylines-and-ancient-wonders',
    title: 'Skylines & Ancient Wonders',
    destinationSlug: 'middle-east',
    destinationName: 'Middle East',
    region: 'Middle East',
    days: 6,
    durationLabel: '6 days / 5 nights',
    styles: ['Luxury', 'Family', 'Adventure'],
    summary:
      'Dubai’s glass towers and spice lanes paired with Jordan’s rose-red Petra and a night under the stars in Wadi Rum.',
    highlights: [
      'Burj Khalifa and the old souks of Dubai',
      'A desert camp dinner under the stars',
      'Petra at first light with a local guide',
      'Bedouin night in Wadi Rum',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Dubai', description: 'Private arrival transfer and an easy first evening by the water.' },
      { day: 2, title: 'Dubai: skyline & souks', description: 'The Burj Khalifa observation deck, the gold and spice souks and an abra ride across the creek.' },
      { day: 3, title: 'Dubai to Petra', description: 'Morning flight to Amman and a scenic drive south to Wadi Musa, home of Petra.' },
      { day: 4, title: 'Petra full day', description: 'Walk the Siq at opening time for the Treasury, then climb to the Monastery with your guide.' },
      { day: 5, title: 'Wadi Rum desert camp', description: '4x4 through the red valleys, a camel ride at sunset and dinner in a private desert camp.' },
      { day: 6, title: 'Departure from Amman', description: 'Sunrise over the desert before returning to Amman for your flight home.' },
    ],
  },
  {
    slug: 'singapore-city-and-gardens',
    title: 'Singapore: City & Gardens',
    destinationSlug: 'singapore',
    destinationName: 'Singapore',
    region: 'Asia',
    days: 4,
    durationLabel: '4 days / 3 nights',
    styles: ['Family', 'Luxury'],
    summary:
      'A perfectly paced short break — futuristic gardens, a skyline dinner, Sentosa’s beaches and the city’s best hawker stalls.',
    highlights: [
      'Gardens by the Bay and Supertree light show',
      'Marina Bay Sands SkyPark views',
      'Sentosa beaches and cable car',
      'Guided hawker food evening',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Singapore', description: 'Airport transfer to your Marina Bay hotel and an evening stroll around the waterfront.' },
      { day: 2, title: 'Gardens by the Bay', description: 'Cloud Forest and Flower Dome by day, the Supertree light show after dark, then a skyline dinner.' },
      { day: 3, title: 'Sentosa Island', description: 'Cable car to Sentosa for the beaches, Aquarium or cable-car rides, with the afternoon to relax.' },
      { day: 4, title: 'Neighbourhoods & departure', description: 'Morning in Kampong Glam and Little India, a last hawker lunch, then transfer to Changi airport.' },
    ],
  },
  {
    slug: 'australia-coast-and-outback',
    title: 'Australia: Coast & Outback',
    destinationSlug: 'australia',
    destinationName: 'Australia',
    region: 'Oceania',
    days: 9,
    durationLabel: '9 days / 8 nights',
    styles: ['Adventure', 'Family'],
    summary:
      'Three chapters, one continent: Sydney’s harbour, the tropical reef and rainforest of Queensland, and the red heart around Uluru.',
    highlights: [
      'Sydney Harbour ferry morning and coastal walk',
      'Outer Great Barrier Reef cruise',
      'Daintree rainforest day',
      'Uluru sunrise and sunset',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Sydney', description: 'Check in with harbour views and take a gentle evening walk around Circular Quay.' },
      { day: 2, title: 'Sydney icons', description: 'Opera House tour, a ferry to Manly and the Bondi to Coogee coastal walk.' },
      { day: 3, title: 'Blue Mountains day trip', description: 'Three Sisters lookouts, quiet bush tracks and a scenic railway ride.' },
      { day: 4, title: 'Fly to Cairns', description: 'Morning flight north to tropical Queensland and a free afternoon on the Esplanade.' },
      { day: 5, title: 'Great Barrier Reef', description: 'Catamaran to the outer reef for snorkelling or an introductory dive with a marine guide.' },
      { day: 6, title: 'Daintree rainforest', description: 'Rainforest boardwalks, a river cruise through crocodile country and time on Cape Tribulation’s beach.' },
      { day: 7, title: 'Fly to Uluru', description: 'Travel to the Red Centre and settle into your desert lodge.' },
      { day: 8, title: 'Uluru sunrise & sunset', description: 'Sunrise at the rock, a base walk with an Anangu guide and a plane-glow dinner under the stars.' },
      { day: 9, title: 'Departure', description: 'Morning at leisure before your flight out of Alice Springs or Uluru.' },
    ],
  },
  {
    slug: 'paris-alps-and-italy',
    title: 'Paris, the Alps & Italy',
    destinationSlug: 'europe',
    destinationName: 'Europe',
    region: 'Europe',
    days: 10,
    durationLabel: '10 days / 9 nights',
    styles: ['Luxury', 'Family', 'Group'],
    summary:
      'A first-class rail loop from Paris through the Swiss Alps to Venice, Florence and Rome — art, mountains and Italian evenings.',
    highlights: [
      'Paris’s icons by morning and the Seine at night',
      'Jungfrau region day in the Alps',
      'Venice at dusk and a private lagoon cruise',
      'Florence galleries and a Tuscan vineyard lunch',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Paris', description: 'Private transfer from the airport and an evening walk along the Seine.' },
      { day: 2, title: 'Paris icons', description: 'Louvre highlights or Orsay, then Montmartre and a bistro dinner in Saint-Germain.' },
      { day: 3, title: 'Paris to the Swiss Alps', description: 'High-speed rail to Interlaken, arriving with time for a lakeside stroll.' },
      { day: 4, title: 'Jungfrau region', description: 'Cable car and cogwheel train to the Jungfraujoch or Grindelwald First for glacier views.' },
      { day: 5, title: 'Swiss Alps to Venice', description: 'Scenic rail journey through Milan to Venice for a first evening on the canals.' },
      { day: 6, title: 'Venice', description: 'St Mark’s Square, the Doge’s Palace and a private evening lagoon cruise.' },
      { day: 7, title: 'Venice to Florence', description: 'High-speed train to Florence and sunset at Piazzale Michelangelo.' },
      { day: 8, title: 'Florence & Tuscany', description: 'Uffizi or Accademia in the morning and a chauffeured vineyard lunch in Tuscany.' },
      { day: 9, title: 'Florence to Rome', description: 'Train to Rome for the Colosseum, Trevi Fountain and a Trastevere dinner.' },
      { day: 10, title: 'Rome & departure', description: 'Vatican Museums early entry, then transfer to Rome airport for your flight home.' },
    ],
  },
]

export function getItinerary(slug: string) {
  return ITINERARIES.find((itinerary) => itinerary.slug === slug)
}
