"use client"

import { VariantTracker } from "@/components/shared/variant-tracker"

/**
 * Records a visit on a dedicated partner page as that partner's campaign ref.
 * pinCode ignores a stray ?ref= so the clean page URL still attributes correctly.
 */
export function PartnerLandingCampaignTracker({
  campaignRef,
  visitLp,
}: {
  campaignRef: string
  visitLp: string
}) {
  return <VariantTracker variant={visitLp} defaultCode={campaignRef} pinCode />
}
