"use client"

import { VariantTracker } from "@/components/shared/variant-tracker"
import {
  FLYER_READER_CAMPAIGN_CODE,
  FLYER_READER_VISIT_LP,
} from "@/lib/flyer-members"

/**
 * Records a visit on /flyer-members as FLYER_READER_CAMPAIGN_CODE.
 * pinCode ignores a stray ?ref= so this page does not write a code that
 * has no campaign_codes row. POST /api/campaign-visit matches other landings.
 */
export function FlyerReaderCampaignTracker() {
  return (
    <VariantTracker
      variant={FLYER_READER_VISIT_LP}
      defaultCode={FLYER_READER_CAMPAIGN_CODE}
      pinCode
    />
  )
}
