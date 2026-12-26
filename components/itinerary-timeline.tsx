import type { ItineraryDay } from '@/lib/itineraries'

export default function ItineraryTimeline({ days }: { days: ItineraryDay[] }) {
  return (
    <ol className="relative">
      {days.map((day, index) => (
        <li
          key={day.day}
          className="relative grid grid-cols-[auto_1fr] gap-5 pb-9 last:pb-0 sm:gap-8"
        >
          <div className="relative flex flex-col items-center">
            <span className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border border-highlight/50 bg-background font-display text-xs font-semibold tracking-wide text-highlight sm:size-12">
              {String(day.day).padStart(2, '0')}
            </span>
            {index < days.length - 1 && (
              <span
                className="absolute bottom-[-2.25rem] left-1/2 top-11 w-px -translate-x-1/2 bg-gradient-to-b from-highlight/45 via-line to-line sm:top-12"
                aria-hidden="true"
              />
            )}
          </div>
          <div className="pt-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-muted-foreground">
              Day {day.day}
            </p>
            <h3 className="mt-1.5 font-display text-lg font-medium sm:text-xl">{day.title}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {day.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}
