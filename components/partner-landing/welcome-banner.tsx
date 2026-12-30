import { Handshake } from "lucide-react"

/**
 * Static welcome banner for dedicated partner pages.
 * Always shown, even when /api/campaign-greeting returns null.
 */
export function PartnerWelcomeBanner({ text }: { text: string }) {
  return (
    <div
      className="relative z-50 bg-gradient-to-r from-sky-700 to-indigo-700 text-white text-sm"
      data-testid="partner-welcome-banner"
    >
      <div className="container mx-auto max-w-5xl px-4 py-2.5 flex items-center justify-center gap-2.5">
        <Handshake className="h-4 w-4 shrink-0 text-sky-200" aria-hidden="true" />
        <span className="font-medium text-center">{text}</span>
      </div>
    </div>
  )
}
