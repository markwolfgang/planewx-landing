import { buildAppSignupUrl } from "@/lib/app-signup-url"

/**
 * Campaign code for /flyer-members (Piper Flyer and Cessna Flyer readers,
 * Aviation Group Ltd). One code covers both magazines. The FLYER-MAG row must
 * exist and be active in campaign_codes before merge. Signup links and the
 * campaign visit both read this constant.
 */
export const FLYER_READER_CAMPAIGN_CODE = "FLYER-MAG"

/** Checkout code for 20% off the first year of any annual plan. */
export const FLYER_READER_PROMO_CODE = "FLYER20"

/**
 * Signup lp. Matches partner homepage links:
 * https://app.planewx.ai/auth/sign-up?lp=a&ref=FLYER-MAG
 */
export const FLYER_READER_SIGNUP_LP = "a"

/**
 * lp stored on campaign_visits. Must be <=8 characters
 * (the campaign-visit route truncates to 8).
 */
export const FLYER_READER_VISIT_LP = "flyermag"

export const FLYER_READER_PAGE_PATH = "/flyer-members"

export const FLYER_READER_CANONICAL_URL = "https://www.planewx.ai/flyer-members"

/** Visible description. Keep in sync with the hero paragraph. */
export const FLYER_READER_DESCRIPTION =
  "PlaneWX: Fly like it's your job. Mark Wolfgang created PlaneWX to help general aviation pilots make safer, more confident GO / NO-GO decisions. It's a safety-minded, professional-grade tool that builds professional habits on every flight: plan weather up to 14 days out, check your readiness with a built-in risk assessment, and debrief after you land."

export function buildFlyerReaderSignupUrl(): string {
  return buildAppSignupUrl({
    lp: FLYER_READER_SIGNUP_LP,
    ref: FLYER_READER_CAMPAIGN_CODE,
  })
}
