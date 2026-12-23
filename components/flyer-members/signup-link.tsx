import type { ReactNode } from "react"
import { buildFlyerReaderSignupUrl } from "@/lib/flyer-members"

/** Signup CTA. The href always includes lp=a and ref from the campaign constant. */
export function FlyerSignupLink({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <a href={buildFlyerReaderSignupUrl()} className={className}>
      {children}
    </a>
  )
}
