import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { formatCoordinates, type Destination } from '@/lib/destinations'
import { cn } from '@/lib/utils'

export function DestinationTile({
  destination,
  className,
}: {
  destination: Destination
  className?: string
}) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className={cn(
        'group relative isolate flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-line p-6 sm:p-7 lg:min-h-0',
        className,
      )}
    >
      <Image
        src={destination.heroImage}
        alt=""
        fill
        sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
        className="-z-20 object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
      />
      <div
        className="-z-10 absolute inset-0 bg-gradient-to-t from-background via-background/45 to-background/10"
        aria-hidden="true"
      />
      <div
        className="-z-10 absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-gradient-to-tr from-accent/25 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-background/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] backdrop-blur-md">
          {destination.region}
        </span>
        <span className="hidden text-[10px] font-medium uppercase tracking-[0.22em] text-foreground/60 sm:block">
          {formatCoordinates(destination.coordinates)}
        </span>
      </div>

      <div className="mt-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-foreground/65">
          {destination.suggestedDuration}
        </p>
        <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
          {destination.name}
        </h3>
        <p className="mt-2 line-clamp-1 max-w-md text-sm text-foreground/75">
          {destination.tagline}
        </p>
        <div className="mt-5 flex items-center justify-between">
          <span className="link-underline">
            Explore
            <ArrowUpRight className="size-3.5" />
          </span>
          <span
            className="text-[10px] uppercase tracking-[0.22em] text-foreground/50 transition-colors group-hover:text-highlight"
            aria-hidden="true"
          >
            View destination
          </span>
        </div>
      </div>
    </Link>
  )
}

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface/55 transition-colors duration-500 hover:border-accent/50"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={destination.heroImage}
          alt={`${destination.name}: ${destination.tagline}`}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-foreground/15 bg-background/50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] backdrop-blur-md">
          {destination.region}
        </span>
        <span className="absolute bottom-4 left-4 text-xs font-medium tracking-wide text-foreground/90">
          {destination.suggestedDuration}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
          {formatCoordinates(destination.coordinates)}
        </p>
        <h3 className="mt-2 font-display text-2xl font-medium">{destination.name}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {destination.summary}
        </p>
        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between border-t border-line pt-5">
            <span className="link-underline">Explore</span>
            <span className="flex size-9 items-center justify-center rounded-full border border-line text-foreground transition-all duration-300 group-hover:border-highlight group-hover:bg-highlight group-hover:text-highlight-foreground">
              <ArrowUpRight className="size-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
