"use client"

import { VariantTracker } from "@/components/shared/variant-tracker"
import {
  EAA_MEMBER_CAMPAIGN_CODE,
  EAA_MEMBER_VISIT_LP,
} from "@/lib/eaa-members"

/**
 * Records a visit on /eaa-members as EAA_MEMBER_CAMPAIGN_CODE.
 * pinCode ignores a stray ?ref= so this page does not write a code that
 * has no campaign_codes row. POST /api/campaign-visit matches other landings.
 */
export function EaaMemberCampaignTracker() {
  return (
    <VariantTracker
      variant={EAA_MEMBER_VISIT_LP}
      defaultCode={EAA_MEMBER_CAMPAIGN_CODE}
      pinCode
    />
  )
}
