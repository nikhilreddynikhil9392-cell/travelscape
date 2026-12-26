'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { geoGraticule10, geoInterpolate, geoNaturalEarth1, geoPath } from 'd3-geo'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { feature } from 'topojson-client'
import worldTopology from 'world-atlas/countries-110m.json'
import { DestinationCard } from '@/components/destination-card'
import {
  DESTINATIONS,
  HUB,
  REGIONS,
  formatCoordinates,
  type Region,
} from '@/lib/destinations'
import { cn } from '@/lib/utils'

const MAP_WIDTH = 1000
const MAP_HEIGHT = 520
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const FILTERS: Array<'All' | Region> = ['All', ...REGIONS]

export default function DestinationsExplorer() {
  const router = useRouter()
  const [region, setRegion] = useState<'All' | Region>('All')
  const [activeSlug, setActiveSlug] = useState<string | null>(null)

  const { countryPaths, spherePath, graticulePath, projection } = useMemo(() => {
    const topology = worldTopology as any
    const world = feature(topology, topology.objects.countries) as any
    const projectionInstance = geoNaturalEarth1().fitExtent(
      [
        [18, 20],
        [MAP_WIDTH - 18, MAP_HEIGHT - 20],
      ],
      { type: 'Sphere' } as any,
    )
    const pathGenerator = geoPath(projectionInstance)
    const countries = (world.features as any[])
      .map((country: any) => pathGenerator(country))
      .filter((path: string | null): path is string => Boolean(path))

    return {
      projection: projectionInstance,
      countryPaths: countries,
      spherePath: pathGenerator({ type: 'Sphere' } as any) ?? '',
      graticulePath: pathGenerator(geoGraticule10()) ?? '',
    }
  }, [])

  const routes = useMemo(() => {
    const pathGenerator = geoPath(projection)
    return DESTINATIONS.filter((destination) => destination.slug !== 'india').map(
      (destination) => {
        const interpolate = geoInterpolate(
          [HUB.lng, HUB.lat],
          [destination.coordinates.lng, destination.coordinates.lat],
        )
        const coordinates = Array.from({ length: 26 }, (_, index) =>
          interpolate(index / 25),
        )
        return {
          slug: destination.slug,
          path: pathGenerator({ type: 'LineString', coordinates } as any) ?? '',
        }
      },
    )
  }, [projection])

  const points = useMemo(() => {
    const entries: Array<{ slug: string; x: number; y: number }> = []
    DESTINATIONS.forEach((destination) => {
      const projected = projection([
        destination.coordinates.lng,
        destination.coordinates.lat,
      ])
      if (projected) entries.push({ slug: destination.slug, x: projected[0], y: projected[1] })
    })
    return entries
  }, [projection])

  const filtered =
    region === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((destination) => destination.region === region)

  const activeDestination =
    DESTINATIONS.find((destination) => destination.slug === activeSlug) ?? filtered[0]

  return (
    <div>
      {/* Interactive map panel */}
      <div className="panel relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_75%_at_50%_25%,color-mix(in_oklab,var(--accent)_13%,transparent),transparent_65%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-grid opacity-25 [mask-image:radial-gradient(80%_70%_at_50%_40%,black,transparent)]"
          aria-hidden="true"
        />

        <div className="relative flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-8 sm:pt-7">
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            World explorer
          </p>
          <p className="hidden text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground sm:block">
            Hover a marker to preview · Click to open
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-1 pb-1 pt-3 sm:px-6 sm:pb-2">
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            className="h-auto w-full"
            role="group"
            aria-label="Stylised world map with TravelScape destination markers"
          >
            <path
              d={spherePath}
              fill="var(--surface)"
              fillOpacity={0.55}
              stroke="var(--line)"
              strokeWidth={1}
            />
            <path
              d={graticulePath}
              fill="none"
              stroke="var(--accent)"
              strokeOpacity={0.13}
              strokeWidth={0.6}
            />
            {countryPaths.map((path, index) => (
              <path
                key={index}
                d={path}
                fill="var(--accent)"
                fillOpacity={0.085}
                stroke="var(--accent)"
                strokeOpacity={0.3}
                strokeWidth={0.55}
                strokeLinejoin="round"
              />
            ))}

            {routes.map((route) => {
              const isRouteActive = activeDestination?.slug === route.slug
              const visible = filtered.some((destination) => destination.slug === route.slug)
              if (!visible) return null
              return (
                <path
                  key={route.slug}
                  d={route.path}
                  fill="none"
                  stroke="var(--accent)"
                  strokeOpacity={isRouteActive ? 0.95 : 0.3}
                  strokeWidth={isRouteActive ? 1.7 : 1}
                  strokeLinecap="round"
                  strokeDasharray={isRouteActive ? undefined : '2 6'}
                  className="transition-all duration-500"
                />
              )
            })}

            {filtered.map((destination) => {
              const point = points.find((entry) => entry.slug === destination.slug)
              if (!point) return null
              const isActive = activeDestination?.slug === destination.slug
              const labelWidth = destination.name.length * 6.4 + 22
              return (
                <g
                  key={destination.slug}
                  data-destination={destination.slug}
                  transform={`translate(${point.x} ${point.y})`}
                  role="link"
                  tabIndex={0}
                  aria-label={`Explore ${destination.name}`}
                  className="group cursor-pointer focus:outline-none"
                  onMouseEnter={() => setActiveSlug(destination.slug)}
                  onMouseLeave={() => setActiveSlug(null)}
                  onFocus={() => setActiveSlug(destination.slug)}
                  onBlur={() => setActiveSlug(null)}
                  onClick={() => router.push(`/destinations/${destination.slug}`)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      router.push(`/destinations/${destination.slug}`)
                    }
                  }}
                >
                  <circle r={22} fill="transparent" />
                  <circle
                    r={20}
                    fill="none"
                    stroke="var(--foreground)"
                    strokeWidth={1.4}
                    className="opacity-0 transition-opacity group-focus-visible:opacity-90"
                  />
                  <circle
                    r={13}
                    fill="var(--highlight)"
                    fillOpacity={isActive ? 0.25 : 0.12}
                    className="pin-pulse"
                    style={{ animationDelay: `${(destination.name.length % 5) * 0.3}s` }}
                  />
                  <circle
                    r={isActive ? 5.4 : 4}
                    fill={isActive ? 'var(--foreground)' : 'var(--highlight)'}
                    stroke="var(--highlight)"
                    strokeWidth={isActive ? 2 : 1}
                    className="transition-all duration-300"
                  />
                  <circle
                    r={isActive ? 10 : 8}
                    fill="none"
                    stroke="var(--highlight)"
                    strokeOpacity={isActive ? 0.95 : 0.4}
                    strokeWidth={1}
                  />
                  <g
                    transform="translate(0 -18)"
                    className={cn(
                      'pointer-events-none transition-opacity duration-300',
                      isActive ? 'opacity-100' : 'opacity-0',
                    )}
                  >
                    <rect
                      x={-labelWidth / 2}
                      y={-22}
                      width={labelWidth}
                      height={24}
                      rx={12}
                      fill="var(--surface)"
                      stroke="var(--line)"
                    />
                    <text
                      textAnchor="middle"
                      y={-6}
                      fontSize={11}
                      fontWeight={600}
                      fill="var(--foreground)"
                    >
                      {destination.name}
                    </text>
                  </g>
                </g>
              )
            })}
          </svg>
        </div>

        {/* Active destination preview */}
        <div className="relative min-h-[132px] border-t border-line px-5 py-5 sm:px-8">
          <AnimatePresence mode="wait" initial={false}>
            {activeDestination && (
              <motion.div
                key={activeDestination.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="flex flex-col gap-5 sm:flex-row sm:items-center"
              >
                <div className="relative hidden h-24 w-36 shrink-0 overflow-hidden rounded-2xl border border-line sm:block">
                  <Image
                    src={activeDestination.heroImage}
                    alt=""
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                    {activeDestination.region} ·{' '}
                    {formatCoordinates(activeDestination.coordinates)}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-medium sm:text-2xl">
                    {activeDestination.name}{' '}
                    <span className="font-normal text-muted-foreground">
                      — {activeDestination.tagline}
                    </span>
                  </h3>
                  <p className="mt-1.5 line-clamp-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {activeDestination.summary}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <span className="text-sm text-muted-foreground">
                    {activeDestination.suggestedDuration}
                  </span>
                  <Link
                    href={`/destinations/${activeDestination.slug}`}
                    className="btn btn-outline !px-5 !py-2.5 text-[13px]"
                  >
                    Explore
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-10 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter destinations by continent or region"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={region === filter}
                onClick={() => {
                  setRegion(filter)
                  setActiveSlug(null)
                }}
                className={cn(
                  'rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300',
                  region === filter
                    ? 'border-highlight bg-highlight text-highlight-foreground'
                    : 'border-line bg-surface/40 text-muted-foreground hover:border-foreground/35 hover:text-foreground',
                )}
              >
                {filter}
              </button>
            ))}
          </div>
          <p
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground"
            aria-live="polite"
          >
            {filtered.length} {filtered.length === 1 ? 'destination' : 'destinations'}
          </p>
        </div>

        <motion.ul layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((destination) => (
              <motion.li
                key={destination.slug}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <DestinationCard destination={destination} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </div>
  )
}
