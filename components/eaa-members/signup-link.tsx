import type { ReactNode } from "react"
import { buildEaaMemberSignupUrl } from "@/lib/eaa-members"

/** Signup CTA. The href always includes lp=a and ref from the campaign constant. */
export function EaaSignupLink({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <a href={buildEaaMemberSignupUrl()} className={className}>
      {children}
    </a>
  )
}
