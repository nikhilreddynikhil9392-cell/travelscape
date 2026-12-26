import type { MetadataRoute } from 'next'
import { DESTINATIONS } from '@/lib/destinations'

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const staticRoutes = [
    { path: '', priority: 1 },
    { path: '/destinations', priority: 0.9 },
    { path: '/experiences', priority: 0.8 },
    { path: '/itineraries', priority: 0.8 },
    { path: '/plan', priority: 0.9 },
    { path: '/about', priority: 0.5 },
    { path: '/contact', priority: 0.6 },
  ]

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: route.priority,
    })),
    ...DESTINATIONS.map((destination) => ({
      url: `${baseUrl}/destinations/${destination.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
