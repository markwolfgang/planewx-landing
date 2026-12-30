import { Handshake } from "lucide-react"
import { EJOPA_WELCOME } from "@/lib/ejopa"

/**
 * Same bar FLYTE and AOPA members see on the homepage funnel.
 * This dedicated page pins the greeting so it shows without ?ref= on the URL.
 */
export function EjopaWelcomeBanner() {
  return (
    <div
      className="relative z-50 bg-gradient-to-r from-sky-700 to-indigo-700 text-white text-sm"
      data-testid="ejopa-welcome-banner"
    >
      <div className="container mx-auto max-w-5xl px-4 py-2.5 flex items-center justify-center gap-2.5">
        <Handshake className="h-4 w-4 shrink-0 text-sky-200" aria-hidden="true" />
        <span className="font-medium text-center">{EJOPA_WELCOME}</span>
      </div>
    </div>
  )
}
