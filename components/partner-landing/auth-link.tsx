import type { ReactNode } from "react"
import {
  buildPartnerLoginUrl,
  buildPartnerSignupUrl,
} from "@/lib/partner-landings"

/** Signup CTA. The href always includes lp=a and the partner ref. */
export function PartnerSignupLink({
  campaignRef,
  className,
  children,
}: {
  campaignRef: string
  className?: string
  children: ReactNode
}) {
  return (
    <a href={buildPartnerSignupUrl(campaignRef)} className={className}>
      {children}
    </a>
  )
}

/** Login CTA. The href always includes lp=a and the partner ref. */
export function PartnerLoginLink({
  campaignRef,
  className,
  children,
}: {
  campaignRef: string
  className?: string
  children: ReactNode
}) {
  return (
    <a href={buildPartnerLoginUrl(campaignRef)} className={className}>
      {children}
    </a>
  )
}
