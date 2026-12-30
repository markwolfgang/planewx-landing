"use client"

import { VariantTracker } from "@/components/shared/variant-tracker"
import { EJOPA_CAMPAIGN_CODE, EJOPA_VISIT_LP } from "@/lib/ejopa"

/**
 * Records a visit on /ejopa as EJOPA_CAMPAIGN_CODE.
 * pinCode ignores a stray ?ref= so this page does not write a code that
 * has no campaign_codes row. POST /api/campaign-visit matches other landings.
 */
export function EjopaCampaignTracker() {
  return (
    <VariantTracker
      variant={EJOPA_VISIT_LP}
      defaultCode={EJOPA_CAMPAIGN_CODE}
      pinCode
    />
  )
}
