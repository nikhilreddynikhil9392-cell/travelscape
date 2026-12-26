'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { Component, useCallback, useEffect, useState, type ReactNode } from 'react'

const GlobeCanvas = dynamic(() => import('./globe-canvas'), { ssr: false })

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

export default function GlobeStage({ activeSlug }: { activeSlug: string | null }) {
  const [mode, setMode] = useState<'fallback' | '3d'>('fallback')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desktop = window.matchMedia('(min-width: 1024px)').matches
    const cores = navigator.hardwareConcurrency ?? 4
    const memory =
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
    const canvas = document.createElement('canvas')
    // three.js r163+ requires WebGL 2, so test for it explicitly before loading the scene.
    const hasWebGL2 = Boolean(canvas.getContext('webgl2'))

    if (!reduceMotion && desktop && hasWebGL2 && cores >= 4 && memory >= 4) {
      setMode('3d')
    }
  }, [])

  useEffect(() => {
    if (mode !== '3d' || ready) return
    const timeout = window.setTimeout(() => {
      setMode('fallback')
    }, 12000)
    return () => window.clearTimeout(timeout)
  }, [mode, ready])

  const handleReady = useCallback(() => setReady(true), [])
  const handleFail = useCallback(() => {
    setMode('fallback')
    setReady(false)
  }, [])

  return (
    <div className="relative h-full w-full">
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${
          ready ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden={ready}
      >
        <div className="relative aspect-square w-[min(92vw,540px)] md:w-[min(68vw,640px)] lg:w-[min(54vw,780px)]">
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
          <div
            className="absolute inset-0 rounded-full ring-1 ring-inset ring-foreground/10"
            aria-hidden="true"
          />
          <svg
            viewBox="0 0 200 200"
            className="pointer-events-none absolute -inset-5 hidden animate-[orbit-spin_50s_linear_infinite] sm:block"
            aria-hidden="true"
          >
            <ellipse
              cx="100"
              cy="100"
              rx="97"
              ry="33"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.4"
              strokeWidth="0.5"
              transform="rotate(-22 100 100)"
            />
          </svg>
        </div>
      </div>

      {mode === '3d' && (
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <GlobeErrorBoundary onError={handleFail}>
            <GlobeCanvas activeSlug={activeSlug} onReady={handleReady} onFail={handleFail} />
          </GlobeErrorBoundary>
        </div>
      )}
    </div>
  )
}
