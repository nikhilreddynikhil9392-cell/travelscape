'use client'

import { Check, ChevronDown, Copy, MessageCircle } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { DESTINATIONS } from '@/lib/destinations'
import {
  BUDGET_RANGES,
  HOLIDAY_TYPES,
  SITE,
  buildEnquiryMessage,
  whatsappLink,
} from '@/lib/site'
import { cn } from '@/lib/utils'

const NOT_SURE = 'Not sure yet — help me choose'
const MAX_NOTES = 600

type FormState = {
  name: string
  destination: string
  startDate: string
  endDate: string
  flexible: boolean
  travellers: string
  holidayType: string
  budget: string
  notes: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

function formatDate(value: string) {
  if (!value) return ''
  const parsed = new Date(`${value}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return value
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed)
}

function Field({
  label,
  htmlFor,
  error,
  hint,
  className,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  hint?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/80"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="mt-2 text-xs text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-2 text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  )
}

export default function EnquiryForm({
  defaultDestination,
  defaultHolidayType,
  contextNote,
}: {
  defaultDestination?: string
  defaultHolidayType?: string
  contextNote?: string
} = {}) {
  const formRef = useRef<HTMLFormElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})

  const destinationOptions = useMemo(() => {
    const names = DESTINATIONS.map((destination) => destination.name)
    return defaultDestination && !names.includes(defaultDestination)
      ? [defaultDestination, ...names]
      : names
  }, [defaultDestination])

  const [form, setForm] = useState<FormState>({
    name: '',
    destination: defaultDestination || NOT_SURE,
    startDate: '',
    endDate: '',
    flexible: false,
    travellers: '2',
    holidayType: defaultHolidayType || '',
    budget: '',
    notes: '',
  })

  const update = <Key extends keyof FormState>(key: Key, value: FormState[Key]) => {
    setForm((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => {
      if (!previous[key]) return previous
      const next = { ...previous }
      delete next[key]
      return next
    })
  }

  const dateRange = useMemo(() => {
    const start = formatDate(form.startDate)
    const end = formatDate(form.endDate)
    if (!start && !end) return form.flexible ? 'Flexible — dates to be agreed' : ''
    const range = [start, end].filter(Boolean).join(' to ')
    return form.flexible ? `${range} (flexible)` : range
  }, [form.startDate, form.endDate, form.flexible])

  const message = useMemo(
    () =>
      buildEnquiryMessage({
        name: form.name.trim(),
        destination: form.destination,
        dates: dateRange,
        travellers: form.travellers
          ? `${form.travellers} ${Number(form.travellers) === 1 ? 'traveller' : 'travellers'}`
          : '',
        holidayType: form.holidayType,
        budget: form.budget,
        notes: form.notes,
        extra: contextNote ? `Inspired by: ${contextNote}` : undefined,
      }),
    [form, dateRange, contextNote],
  )

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!form.name.trim()) next.name = 'Please tell us your name.'
    if (form.name.trim().length > 80) next.name = 'Please keep your name under 80 characters.'
    if (!form.destination) next.destination = 'Choose a destination or “Not sure yet”.'
    if (!form.flexible && !form.startDate) {
      next.startDate = 'Add an approximate start date, or tick “dates are flexible”.'
    }
    if (form.startDate && form.endDate && form.endDate < form.startDate) {
      next.endDate = 'Your return date should be after your start date.'
    }
    const travellers = Number(form.travellers)
    if (!Number.isInteger(travellers) || travellers < 1 || travellers > 30) {
      next.travellers = 'Enter between 1 and 30 travellers.'
    }
    if (!form.holidayType) next.holidayType = 'Pick the closest holiday style.'
    if (!form.budget) next.budget = 'Choose a budget range, even if it is a rough idea.'
    if (form.notes.length > MAX_NOTES) next.notes = `Please keep this under ${MAX_NOTES} characters.`
    return next
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      const element = formRef.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)
      element?.focus()
      return
    }
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const errorProps = (key: keyof FormState) =>
    errors[key] ? { 'aria-invalid': true, 'aria-describedby': `${key}-error` } : {}

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.85fr] lg:gap-10">
      <form
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
        className="panel p-6 sm:p-8 lg:p-10"
        aria-label="Trip enquiry form"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Your name" htmlFor="name" error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={80}
              required
              value={form.name}
              onChange={(event) => update('name', event.target.value)}
              placeholder="e.g. Ananya Sharma"
              className={cn('field', errors.name && '!border-destructive')}
              {...errorProps('name')}
            />
          </Field>

          <Field label="Travellers" htmlFor="travellers" error={errors.travellers}>
            <input
              id="travellers"
              name="travellers"
              type="number"
              inputMode="numeric"
              min={1}
              max={30}
              step={1}
              required
              value={form.travellers}
              onChange={(event) => update('travellers', event.target.value)}
              className={cn('field', errors.travellers && '!border-destructive')}
              {...errorProps('travellers')}
            />
          </Field>

          <Field
            label="Destination"
            htmlFor="destination"
            error={errors.destination}
            className="sm:col-span-2"
          >
            <div className="relative">
              <select
                id="destination"
                name="destination"
                value={form.destination}
                onChange={(event) => update('destination', event.target.value)}
                className={cn('field', errors.destination && '!border-destructive')}
                {...errorProps('destination')}
              >
                {destinationOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
                {!destinationOptions.includes(NOT_SURE) && (
                  <option value={NOT_SURE}>{NOT_SURE}</option>
                )}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </Field>

          <Field label="Travel start date" htmlFor="startDate" error={errors.startDate}>
            <input
              id="startDate"
              name="startDate"
              type="date"
              value={form.startDate}
              onChange={(event) => update('startDate', event.target.value)}
              className={cn('field', errors.startDate && '!border-destructive')}
              {...errorProps('startDate')}
            />
          </Field>

          <Field label="Travel end date" htmlFor="endDate" error={errors.endDate} hint="Optional">
            <input
              id="endDate"
              name="endDate"
              type="date"
              value={form.endDate}
              onChange={(event) => update('endDate', event.target.value)}
              className={cn('field', errors.endDate && '!border-destructive')}
              {...errorProps('endDate')}
            />
          </Field>

          <label
            htmlFor="flexible"
            className="flex cursor-pointer items-start gap-3 text-sm text-muted-foreground sm:col-span-2"
          >
            <input
              id="flexible"
              name="flexible"
              type="checkbox"
              checked={form.flexible}
              onChange={(event) => update('flexible', event.target.checked)}
              className="mt-0.5 size-4 shrink-0 cursor-pointer"
              style={{ accentColor: 'var(--highlight)' }}
            />
            <span>
              Our dates are flexible — suggest what works best for this destination.
            </span>
          </label>

          <Field label="Holiday type" htmlFor="holidayType" error={errors.holidayType}>
            <div className="relative">
              <select
                id="holidayType"
                name="holidayType"
                required
                value={form.holidayType}
                onChange={(event) => update('holidayType', event.target.value)}
                className={cn('field', errors.holidayType && '!border-destructive')}
                {...errorProps('holidayType')}
              >
                <option value="" disabled>
                  Select a holiday style
                </option>
                {HOLIDAY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </Field>

          <Field label="Budget range" htmlFor="budget" error={errors.budget}>
            <div className="relative">
              <select
                id="budget"
                name="budget"
                required
                value={form.budget}
                onChange={(event) => update('budget', event.target.value)}
                className={cn('field', errors.budget && '!border-destructive')}
                {...errorProps('budget')}
              >
                <option value="" disabled>
                  Select a budget range
                </option>
                {BUDGET_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </Field>

          <Field
            label="Additional requests"
            htmlFor="notes"
            error={errors.notes}
            hint={`Anything else — celebrations, accessibility needs, must-see places (${form.notes.length}/${MAX_NOTES}).`}
            className="sm:col-span-2"
          >
            <textarea
              id="notes"
              name="notes"
              rows={4}
              maxLength={MAX_NOTES}
              value={form.notes}
              onChange={(event) => update('notes', event.target.value)}
              placeholder="We’re celebrating our anniversary and would love a mix of city days and quiet beach time…"
              className={cn('field', errors.notes && '!border-destructive')}
              {...errorProps('notes')}
            />
          </Field>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
            Submitting opens WhatsApp with your message ready to send. You stay in
            control of when to hit send.
          </p>
          <button type="submit" className="btn btn-highlight shrink-0">
            <MessageCircle className="size-4" />
            Send enquiry on WhatsApp
          </button>
        </div>
      </form>

      <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Enquiry preview">
        <div className="panel p-6 sm:p-7">
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            Your enquiry preview
          </p>
          <h2 className="mt-3 font-display text-2xl font-medium">
            Ready for your WhatsApp chat
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            This is the exact message that will be pre-filled. Fill in the form and
            watch it build.
          </p>
          <pre className="mt-5 max-h-[340px] overflow-auto whitespace-pre-wrap break-words rounded-2xl border border-line bg-background/60 p-4 font-sans text-[13px] leading-relaxed text-foreground/90">
            {message}
          </pre>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-foreground/40"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-highlight" /> Copied
                </>
              ) : (
                <>
                  <Copy className="size-3.5" /> Copy message
                </>
              )}
            </button>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-highlight underline decoration-highlight/50 underline-offset-4 transition-colors hover:decoration-highlight"
            >
              Open WhatsApp
            </a>
          </div>

          <div aria-live="polite">
            {submitted && (
              <div className="mt-5 rounded-2xl border border-accent/45 bg-accent/10 p-4 text-sm leading-relaxed text-foreground">
                WhatsApp should now be opening in a new tab with your enquiry. If it
                didn&apos;t, use “Open WhatsApp” above — or message us directly at{' '}
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-highlight underline underline-offset-4"
                >
                  wa.me/message/2TEVHBUZMXX3C1
                </a>
                .
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  )
}
