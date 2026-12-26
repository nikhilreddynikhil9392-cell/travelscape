'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useRef } from 'react'
import { usePrefersReducedMotion } from '@/lib/use-prefers-reduced-motion'
import { cn } from '@/lib/utils'

export default function ParallaxImage({
  src,
  alt = '',
  sizes,
  className,
  layerClassName = '-z-20',
  strength = 26,
  priority = false,
}: {
  src: string
  alt?: string
  sizes: string
  className?: string
  layerClassName?: string
  strength?: number
  priority?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength])

  return (
    <div ref={ref} className={cn('absolute inset-0 overflow-hidden', layerClassName, className)}>
      <motion.div
        style={reduceMotion ? undefined : { y }}
        className="absolute inset-x-0 -bottom-[14%] -top-[14%]"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
      </motion.div>
    </div>
  )
}
