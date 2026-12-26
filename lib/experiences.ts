export type Experience = {
  slug: string
  title: string
  eyebrow: string
  tagline: string
  description: string[]
  ideas: string[]
  image: string
  imageAlt: string
  destinationSlugs: string[]
}

export const EXPERIENCES: Experience[] = [
  {
    slug: 'family',
    title: 'Family Journeys',
    eyebrow: 'For every age',
    tagline: 'Big wonder, gentle pacing.',
    description: [
      'The best family holidays are the ones nobody has to recover from. We build each day around a clear highlight and plenty of slack — a morning of adventure, an afternoon by the pool, dinner somewhere that welcomes children without fuss.',
      'From Singapore’s gardens and Sentosa’s beaches to Queensland’s reefs, we choose destinations where transport is simple, hotels are effortless and wonder is built in.',
    ],
    ideas: [
      'Cities with something extraordinary around every corner',
      'Beaches with calm water and easy shade',
      'Wildlife and nature days with short transfers',
      'Trains, ferries and cable cars that become memories themselves',
    ],
    image: '/images/experiences/family.webp',
    imageAlt: 'A family standing on a tropical beach at sunset seen from behind',
    destinationSlugs: ['singapore', 'australia', 'southeast-asia', 'switzerland', 'japan'],
  },
  {
    slug: 'honeymoon',
    title: 'Honeymoon Escapes',
    eyebrow: 'Just the two of you',
    tagline: 'Slow mornings, unforgettable evenings.',
    description: [
      'A honeymoon should feel like a deep breath. We pair the right island or city with the right room, factor in transfer times and quietly arrange the little extras — a private dinner, a sunrise boat, a spa afternoon after the long flight.',
      'Choose one indulgent base, or combine two: a Maldives overwater villa with a few days in Singapore, or the rice terraces of Bali followed by a cliff-side resort.',
    ],
    ideas: [
      'Overwater villas with private decks and direct lagoon access',
      'Adults-only islands or boutique beach hideaways',
      'Private dinners, sandbank picnics and sunset cruises',
      'Two-centre escapes that pair calm with city energy',
    ],
    image: '/images/experiences/honeymoon.webp',
    imageAlt: 'A couple walking along an overwater jetty toward villas at sunset',
    destinationSlugs: ['maldives', 'southeast-asia', 'switzerland', 'japan'],
  },
  {
    slug: 'adventure',
    title: 'Adventure & Wild Places',
    eyebrow: 'For the restless',
    tagline: 'Go further than the guidebook.',
    description: [
      'This is travel with a little altitude: alpine ridges and glacier trains in Switzerland, reef dives and rainforest nights in Queensland, ridgelines and snow valleys in Japan and India’s Himalayan foothills.',
      'Adventure does not mean roughing it. Every route is graded to your comfort, led by local guides, and ends somewhere genuinely rewarding to sleep.',
    ],
    ideas: [
      'Mountain railways, cable cars and long ridge walks',
      'Snorkel and dive days on protected reefs',
      'Desert camps and sunrise summits',
      'Rainforest trails with naturalist guides',
    ],
    image: '/images/experiences/adventure.webp',
    imageAlt: 'Two hikers on a high mountain ridge at sunrise',
    destinationSlugs: ['switzerland', 'australia', 'southeast-asia', 'japan', 'india'],
  },
  {
    slug: 'luxury',
    title: 'Luxury & Slow Travel',
    eyebrow: 'Chosen with care',
    tagline: 'Fewer places. Deeper days.',
    description: [
      'True luxury is time. Our luxury journeys trade long checklists for longer stays: a lake-view suite in Switzerland, a villa in Ubud with a private cook, an overwater residence in the Maldives and a Paris hotel within walking distance of everything that matters.',
      'Every hotel is chosen for its sense of place, with private transfers, reserved tables and a local host available when you want one.',
    ],
    ideas: [
      'One-base stays with private guides and drivers',
      'Scenic rail and private boat transfers',
      'Tables at the restaurants locals actually book',
      'Spa and wellness days built into the route',
    ],
    image: '/images/experiences/luxury.webp',
    imageAlt: 'An infinity pool overlooking a deep blue sea at dusk',
    destinationSlugs: ['maldives', 'europe', 'switzerland', 'middle-east', 'singapore'],
  },
  {
    slug: 'spiritual',
    title: 'Spiritual & Cultural',
    eyebrow: 'Travel that stays with you',
    tagline: 'Ritual, silence and living tradition.',
    description: [
      'Some journeys are less about sightseeing and more about attention. Evening aarti on the Ganges, a dawn walk through Fushimi Inari’s gates, the quiet of a Kyoto garden or a blessing in a Balinese family temple.',
      'We take these moments seriously — timed properly, explained by people who live them, and framed with the respect they deserve.',
    ],
    ideas: [
      'Dawn and dusk rituals at the world’s sacred rivers',
      'Temple mornings with local scholars and guides',
      'Hands-on crafts with artisan families',
      'Quiet stays in monasteries, ryokans and courtyard homes',
    ],
    image: '/images/experiences/spiritual.webp',
    imageAlt: 'Floating oil lamps drifting on a sacred river at dusk',
    destinationSlugs: ['india', 'japan', 'southeast-asia'],
  },
  {
    slug: 'group',
    title: 'Group & Celebration Travel',
    eyebrow: 'Together, somewhere new',
    tagline: 'Milestones deserve somewhere extraordinary.',
    description: [
      'Family reunions, birthdays, anniversaries or a group of old friends finally making the trip happen — we choreograph the logistics so everyone can simply be present.',
      'From a European rail journey to a desert camp and a Sydney harbour sunset, each day is paced for a group, with rooms, transfers and shared moments organised for you.',
    ],
    ideas: [
      'Villas and private dining for larger parties',
      'Comfortable pacing with optional activities for all',
      'One organiser in your group, one planner on ours',
      'Connecting rooms, private coaches and timed group entry',
    ],
    image: '/images/experiences/group.webp',
    imageAlt: 'A group of friends watching the sunset over a mountain lake',
    destinationSlugs: ['middle-east', 'europe', 'australia', 'southeast-asia'],
  },
]

export const EXPERIENCE_HOLIDAY_TYPE: Record<string, string> = {
  family: 'Family',
  honeymoon: 'Honeymoon',
  adventure: 'Adventure',
  luxury: 'Luxury',
  spiritual: 'Spiritual',
  group: 'Group / Celebration',
}

export function getExperience(slug: string) {
  return EXPERIENCES.find((experience) => experience.slug === slug)
}
