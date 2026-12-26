import Link from 'next/link'
import { cn } from '@/lib/utils'

export default function Logo({
  className,
  href = '/',
}: {
  className?: string
  href?: string
}) {
  return (
    <Link
      href={href}
      aria-label="TravelScape Holidays — home"
      className={cn('group inline-flex items-center gap-3 text-foreground', className)}
    >
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-700 group-hover:rotate-12"
      >
        <circle cx="20" cy="20" r="8.5" stroke="var(--accent)" strokeWidth="1.5" />
        <ellipse
          cx="20"
          cy="20"
          rx="18"
          ry="6.4"
          transform="rotate(-24 20 20)"
          stroke="var(--highlight)"
          strokeWidth="1.5"
        />
        <circle cx="35.8" cy="12.6" r="2.2" fill="var(--highlight)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[0.18em]">
          TRAVELSCAPE
        </span>
        <span className="mt-1.5 text-[9px] font-medium tracking-[0.44em] text-muted-foreground">
          HOLIDAYS
        </span>
      </span>
    </Link>
  )
}
