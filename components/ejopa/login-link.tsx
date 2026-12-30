import type { ReactNode } from "react"
import { buildEjopaLoginUrl } from "@/lib/ejopa"

/** Login CTA. The href always includes lp=a and ref=EJOPA. */
export function EjopaLoginLink({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <a href={buildEjopaLoginUrl()} className={className}>
      {children}
    </a>
  )
}
