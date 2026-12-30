import type { ReactNode } from "react"
import { buildEjopaSignupUrl } from "@/lib/ejopa"

/** Signup CTA. The href always includes lp=a and ref=EJOPA. */
export function EjopaSignupLink({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <a href={buildEjopaSignupUrl()} className={className}>
      {children}
    </a>
  )
}
