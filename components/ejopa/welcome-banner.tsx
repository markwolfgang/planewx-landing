import { Handshake } from "lucide-react"
import { EJOPA_WELCOME } from "@/lib/ejopa"

/**
 * Always-on welcome bar for /ejopa, styled like the FLYTE and AOPA
 * partner greeting banners. Copy stays on this page so members see it
 * even before the campaign_codes greeting is set.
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
