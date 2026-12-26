import { MessageCircle } from 'lucide-react'
import { SITE } from '@/lib/site'

export default function WhatsAppButton() {
  return (
    <a
      href={SITE.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with TravelScape Holidays on WhatsApp"
      className="group fixed bottom-5 right-5 z-30 inline-flex size-12 items-center justify-center rounded-full border border-highlight/50 bg-highlight text-highlight-foreground shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 focus-visible:scale-105 sm:bottom-6 sm:right-6 sm:size-13"
    >
      <span
        className="whatsapp-pulse pointer-events-none absolute inset-0 rounded-full bg-highlight/55"
        aria-hidden="true"
      />
      <MessageCircle className="relative size-5 sm:size-6" />
    </a>
  )
}
