import { buildAppSignupUrl } from "@/lib/app-signup-url"
import { PLAN_PRICES, formatUsd, type PlanPriceId } from "@/lib/plan-prices"

/** Campaign code recorded on visit and sent on every signup link. */
export const EAA_CAMPAIGN_REF = "EAA"

/** Promo code members enter for 20% off the first year of an annual plan. */
export const EAA_MEMBER_CODE = "EAA20"

/** Same lp variant partner signup links already use. */
export const EAA_SIGNUP_LP = "a"

export const EAA_PATH = "/eaa-members"
export const EAA_CANONICAL_URL = "https://www.planewx.ai/eaa-members"

/** First-year discount on any annual plan. New paid subscribers only. */
export const EAA_ANNUAL_DISCOUNT_RATE = 0.2

export const EAA_PAGE_TITLE = "EAA Members"

export const EAA_PAGE_DESCRIPTION =
  "EAA members get 20% off their first year of any annual PlaneWX plan with code EAA20. Plan weather up to 14 days out, check your readiness, and debrief after you land."

/** Product description supplied for this page. Render it verbatim. */
export const EAA_PRODUCT_DESCRIPTION =
  "PlaneWX: Fly like it's your job. Mark Wolfgang created PlaneWX to help general aviation pilots make safer, more confident go/no-go decisions. It's a safety-minded, professional-grade tool that builds professional habits on every flight: plan weather up to 14 days out, check your readiness with a built-in risk assessment, and debrief after you land."

export const EAA_OFFER_LINE =
  "EAA members get 20% off their first year of any annual PlaneWX plan with code EAA20."

export const EAA_ELIGIBILITY_LINE =
  "For new paid subscribers, including members on the free plan who upgrade."

export const EAA_SIGNUP_URL = buildAppSignupUrl({
  lp: EAA_SIGNUP_LP,
  ref: EAA_CAMPAIGN_REF,
})

/** App root login, with the same lp and ref as signup. */
export const EAA_LOGIN_URL = `https://app.planewx.ai?lp=${EAA_SIGNUP_LP}&ref=${EAA_CAMPAIGN_REF}`

export function eaaFirstYearUsd(annualUsd: number): number {
  return Math.round(annualUsd * (1 - EAA_ANNUAL_DISCOUNT_RATE) * 100) / 100
}

const ANNUAL_PLAN_IDS = ["casual", "pro", "proPlus"] as const satisfies readonly PlanPriceId[]

export const EAA_ANNUAL_OFFERS = ANNUAL_PLAN_IDS.map((id) => {
  const plan = PLAN_PRICES[id]
  const firstYearUsd = eaaFirstYearUsd(plan.annualUsd)
  return {
    id,
    name: plan.name,
    regularAnnualLabel: `${plan.annualLabel}/year`,
    firstYearUsd,
    firstYearLabel: formatUsd(firstYearUsd),
    featured: id === "pro",
  }
})
