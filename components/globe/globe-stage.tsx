'use client'

import type { MotionValue } from 'framer-motion'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { GLOBE_DESTINATIONS, ROUTABLE_DESTINATIONS } from '@/lib/globe-destinations'
import { cn } from '@/lib/utils'
import type { GlobeProjectionMap, GlobeQuality } from './globe-canvas'
import GlobeOverlay from './globe-overlay'

const GlobeCanvas = dynamic(() => import('./globe-canvas'), { ssr: false })

const AUTO_ROUTE_INTERVAL = 8000

class GlobeErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

function GlobeFallback({ animated }: { animated: boolean }) {
  return (
    <div className="flex items-center justify-center">
      <div className="relative aspect-square w-[min(92vw,540px)] md:w-[min(68vw,640px)] lg:w-[min(54vw,780px)]">
        <div className={cn('relative h-full w-full', animated && 'animate-float-soft')}>
          <div
            className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_50%_45%,color-mix(in_oklab,var(--accent)_33%,transparent),transparent_68%)] blur-2xl"
            aria-hidden="true"
          />
          <Image
            src="/images/globe-fallback.webp"
            alt="Planet Earth seen from orbit, glowing blue as it turns through space"
            fill
            priority
            sizes="(min-width: 1024px) 780px, (min-width: 768px) 640px, 540px"
            className="rounded-full object-cover"
          />
          {animated && (
            <div
              className="globe-sheen pointer-events-none absolute inset-0 rounded-full"
              aria-hidden="true"
            />
          )}
          <div
            className="absolute inset-0 rounded-full ring-1 ring-inset ring-foreground/10"
            aria-hidden="true"
          />
          {animated && (
            <div className="pointer-events-none absolute -inset-6" aria-hidden="true">
              <svg
                viewBox="0 0 200 200"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <ellipse
                  cx="100"
                  cy="100"
                  rx="82"
                  ry="29"
                  fill="none"
                  stroke="var(--accent)"
                  strokeOpacity="0.35"
                  strokeWidth="0.4"
                  transform="rotate(-22 100 100)"
                />
              </svg>
              <div className="globe-orbit absolute inset-0">
                <span className="absolute left-1/2 top-[7.5%] size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-highlight shadow-[0_0_16px_5px_color-mix(in_oklab,var(--highlight)_60%,transparent)]" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function GlobeStage({
  activeSlug,
  highlightSlug,
  selectedSlug,
  onHighlight,
  onSelect,
  onAutoSlug,
  scrollProgress,
}: {
  activeSlug: string | null
  highlightSlug: string | null
  selectedSlug: string | null
  onHighlight: (slug: string | null) => void
  onSelect: (slug: string | null) => void
  onAutoSlug: (slug: string) => void
  scrollProgress?: MotionValue<number>
}) {
  const [tier, setTier] = useState<GlobeQuality | 'fallback' | 'pending'>('pending')
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [ready, setReady] = useState(false)
  const [inView, setInView] = useState(true)
  const stageRef = useRef<HTMLDivElement>(null)
  const autoIndex = useRef(0)

  const projectionsRef = useRef<GlobeProjectionMap>(
    Object.fromEntries(
      GLOBE_DESTINATIONS.map((destination) => [
        destination.slug,
        { x: 50, y: 50, visibility: 0 },
      ]),
    ),
  )

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPrefersReducedMotion(true)
      setTier('fallback')
      return
    }

    const canvas = document.createElement('canvas')
    // three.js r163+ requires WebGL 2, so test for it explicitly before loading the scene.
    const hasWebGL2 = Boolean(canvas.getContext('webgl2'))
    if (!hasWebGL2) {
      setTier('fallback')
      return
    }

    const cores = navigator.hardwareConcurrency ?? 4
    const memory =
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
    const wideScreen = window.matchMedia('(min-width: 1024px)').matches

    if (wideScreen && cores >= 4 && memory >= 4) {
      setTier('high')
    } else if (cores >= 2 && memory >= 2) {
      setTier('medium')
    } else {
      setTier('fallback')
    }
  }, [])

  useEffect(() => {
    const node = stageRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const quality: GlobeQuality | null =
    tier === 'high' || tier === 'medium' ? tier : null
  const show3d = quality !== null

  useEffect(() => {
    if (!show3d || ready) return
    const timeout = window.setTimeout(() => {
      setTier('fallback')
      setReady(false)
    }, 12000)
    return () => window.clearTimeout(timeout)
  }, [show3d, ready])

  // Cycle the highlighted route while idle so the globe keeps telling a story.
  useEffect(() => {
    if (!show3d || !inView || selectedSlug || highlightSlug) return
    onAutoSlug(ROUTABLE_DESTINATIONS[autoIndex.current].slug)
    const timer = window.setInterval(() => {
      autoIndex.current = (autoIndex.current + 1) % ROUTABLE_DESTINATIONS.length
      onAutoSlug(ROUTABLE_DESTINATIONS[autoIndex.current].slug)
    }, AUTO_ROUTE_INTERVAL)
    return () => window.clearInterval(timer)
  }, [show3d, inView, selectedSlug, highlightSlug, onAutoSlug])

  useEffect(() => {
    if (!selectedSlug) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onSelect(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedSlug, onSelect])

  const handleReady = useCallback(() => setReady(true), [])
  const handleFail = useCallback(() => {
    setTier('fallback')
    setReady(false)
  }, [])
  const handleClearSelection = useCallback(() => {
    if (selectedSlug) onSelect(null)
  }, [selectedSlug, onSelect])

  const placeholderVisible = !(show3d && ready)

  return (
    <div ref={stageRef} className="relative h-full w-full">
      <div
        className={cn(
          'absolute inset-0 flex items-center justify-center transition-opacity duration-1000',
          placeholderVisible ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        aria-hidden={!placeholderVisible}
      >
        <GlobeFallback animated={tier === 'fallback' && !prefersReducedMotion} />
      </div>

      {quality && (
        <div
          className={cn(
            'absolute inset-0 transition-opacity duration-1000',
            ready ? 'opacity-100' : 'opacity-0',
          )}
        >
          <GlobeErrorBoundary onError={handleFail}>
            <GlobeCanvas
              activeSlug={activeSlug}
              quality={quality}
              active={inView}
              onReady={handleReady}
              onFail={handleFail}
              onClearSelection={handleClearSelection}
              projectionsRef={projectionsRef}
              scrollProgress={scrollProgress}
            />
          </GlobeErrorBoundary>

          <GlobeOverlay
            projectionsRef={projectionsRef}
            highlightSlug={highlightSlug}
            selectedSlug={selectedSlug}
            activeSlug={activeSlug}
            onHighlight={onHighlight}
            onSelect={onSelect}
          />
        </div>
      )}
    </div>
  )
}
