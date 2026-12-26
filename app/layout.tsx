import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import WhatsAppButton from '@/components/whatsapp-button'
import { SITE } from '@/lib/site'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'TravelScape Holidays — Escape to Explore',
    template: '%s | TravelScape Holidays',
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    'TravelScape Holidays',
    'bespoke travel',
    'luxury holidays',
    'honeymoon destinations',
    'family holidays',
    'custom itineraries',
    'India tours',
    'Japan tours',
    'Switzerland holidays',
    'Maldives honeymoon',
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_US',
    title: 'TravelScape Holidays — Escape to Explore',
    description: SITE.description,
    images: [
      {
        url: '/images/destinations/japan-hero.webp',
        alt: 'Mount Fuji rising above a lake at dawn beside a red pagoda',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TravelScape Holidays — Escape to Explore',
    description: SITE.description,
    images: ['/images/destinations/japan-hero.webp'],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#050b1a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-highlight focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-highlight-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
