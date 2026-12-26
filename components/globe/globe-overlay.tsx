'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { getDestination } from '@/lib/destinations'
import { getGlobeDestination, GLOBE_DESTINATIONS } from '@/lib/globe-destinations'
import { cn } from '@/lib/utils'
import type { GlobeProjectionMap } from './globe-canvas'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function GlobeOverlay({
  projectionsRef,
  highlightSlug,
  selectedSlug,
  activeSlug,
  onHighlight,
  onSelect,
}: {
  projectionsRef: RefObject<GlobeProjectionMap>
  highlightSlug: string | null
  selectedSlug: string | null
  activeSlug: string | null
  onHighlight: (slug: string | null) => void
  onSelect: (slug: string | null) => void
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const sizeRef = useRef({ width: 0, height: 0 })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const element = containerRef.current
    if (!element) return
    const updateSize = () => {
      sizeRef.current = { width: element.clientWidth, height: element.clientHeight }
    }
    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let frame = 0
    const tick = () => {
      const { width, height } = sizeRef.current
      for (const destination of GLOBE_DESTINATIONS) {
        const button = buttonRefs.current[destination.slug]
        const projection = projectionsRef.current[destination.slug]
        if (!button || !projection) continue

        const visible =
          projection.visibility > 0.08 &&
          projection.x > 2 &&
          projection.x < 98 &&
          projection.y > 2 &&
          projection.y < 98

        button.style.transform = `translate3d(${((projection.x / 100) * width).toFixed(1)}px, ${((projection.y / 100) * height).toFixed(1)}px, 0) translate(-50%, -50%)`
        button.style.opacity = projection.visibility.toFixed(2)
        button.style.pointerEvents = visible ? 'auto' : 'none'
        button.tabIndex = visible ? 0 : -1
        button.setAttribute('aria-hidden', visible ? 'false' : 'true')
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [projectionsRef])

  const selected = getGlobeDestination(selectedSlug)
  const destination = selected ? getDestination(selected.slug) : undefined
  const showPreview = Boolean(selected && destination)

  return (
    <>
      <div ref={containerRef} className="pointer-events-none absolute inset-0 z-10">
        {GLOBE_DESTINATIONS.map((marker) => {
          const showLabel = highlightSlug === marker.slug || selectedSlug === marker.slug
          const isActive = activeSlug === marker.slug
          return (
            <button
              key={marker.slug}
              ref={(node) => {
                buttonRefs.current[marker.slug] = node
              }}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              aria-label={`${marker.label} — open destination preview`}
              onMouseEnter={() => onHighlight(marker.slug)}
              onMouseLeave={() => {
                if (highlightSlug === marker.slug) onHighlight(null)
              }}
              onFocus={() => onHighlight(marker.slug)}
              onBlur={() => {
                if (highlightSlug === marker.slug) onHighlight(null)
              }}
              onClick={() => onSelect(selectedSlug === marker.slug ? null : marker.slug)}
              className="group pointer-events-none absolute left-0 top-0 flex size-10 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-highlight"
              style={{ opacity: 0 }}
            >
              <span
                className={cn(
                  'pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isActive ? 'size-5 border-highlight/80' : 'size-3 border-highlight/45',
                )}
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                aria-hidden="true"
              >
                <span className="pin-pulse block size-2 rounded-full bg-highlight/80" />
              </span>
              <span
                className={cn(
                  'pointer-events-none absolute bottom-[calc(100%-2px)] left-1/2 flex -translate-x-1/2 translate-y-1.5 flex-col items-center whitespace-nowrap rounded-xl border bg-surface/90 px-3 py-2 text-center opacity-0 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100',
                  isActive ? 'border-highlight/50' : 'border-foreground/15',
                  showLabel && 'translate-y-0 opacity-100',
                )}
              >
                <span className="text-xs font-semibold leading-none text-foreground">
                  {marker.label}
                </span>
                <span className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  {marker.place}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <div className="pointer-events-none fixed inset-x-4 bottom-4 z-40 mx-auto w-[calc(100%-2rem)] max-w-[360px] lg:inset-x-auto lg:bottom-auto lg:right-6 lg:top-1/2 lg:mx-0 lg:w-[336px] lg:max-w-none lg:-translate-y-1/2 xl:right-10">
            <AnimatePresence>
              {showPreview && selected && destination && (
                <motion.div
                  key={selected.slug}
                  role="dialog"
                  aria-label={`${selected.label} destination preview`}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="pointer-events-auto w-full overflow-hidden rounded-3xl border border-foreground/15 bg-surface/90 shadow-[0_32px_90px_-24px_rgba(2,8,24,0.95)] backdrop-blur-xl"
                >
                  <div className="relative h-32 w-full overflow-hidden">
                    <Image
                      src={destination.heroImage}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 336px, 360px"
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-surface via-surface/25 to-transparent"
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => onSelect(null)}
                      aria-label={`Close ${selected.label} preview`}
                      className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border border-foreground/20 bg-background/55 text-foreground backdrop-blur-md transition-colors duration-300 hover:border-highlight hover:bg-highlight hover:text-highlight-foreground"
                    >
                      <X className="size-4" />
                    </button>
                  </div>

                  <div className="p-5 pt-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-highlight">
                      {selected.place}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-medium leading-tight">
                      {selected.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                      {destination.tagline}
                    </p>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                      {destination.suggestedDuration}
                      {' · '}
                      {destination.bestTime}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <Link
                        href={`/destinations/${destination.slug}`}
                        onClick={() => onSelect(null)}
                        className="btn btn-highlight !px-4 !py-2.5 text-[13px]"
                      >
                        Explore {destination.name}
                        <ArrowRight className="size-4" />
                      </Link>
                      <Link
                        href="/plan"
                        onClick={() => onSelect(null)}
                        className="btn btn-outline !px-4 !py-2.5 text-[13px]"
                      >
                        Plan a trip
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>,
          document.body,
        )}
    </>
  )
}
