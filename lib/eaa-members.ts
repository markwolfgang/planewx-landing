import { buildAppSignupUrl } from "@/lib/app-signup-url"

/**
 * Campaign code for /eaa-members.
 *
 * There is no plain EAA row in campaign_codes. Live rows are EAA-WEB, EAA-BAG,
 * EAA-MAG, EAA-EMAIL, and EAA-MOBILE. Switch this one constant to "EAA" when
 * that row exists. Signup links and the campaign visit both read it.
 */
export const EAA_MEMBER_CAMPAIGN_CODE = "EAA-WEB"

/** Checkout code for 20% off the first year of any annual plan. */
export const EAA_MEMBER_PROMO_CODE = "EAA20"

/**
 * Signup lp. Matches partner homepage links:
 * https://app.planewx.ai/auth/sign-up?lp=a&ref=EAA-WEB
 */
export const EAA_MEMBER_SIGNUP_LP = "a"

/**
 * lp stored on campaign_visits. Must be <=8 characters
 * (the campaign-visit route truncates to 8).
 */
export const EAA_MEMBER_VISIT_LP = "eaaweb"

export const EAA_MEMBER_PAGE_PATH = "/eaa-members"

export const EAA_MEMBER_CANONICAL_URL = "https://www.planewx.ai/eaa-members"

/** Visible description. Keep in sync with the hero paragraph. */
export const EAA_MEMBER_DESCRIPTION =
  "PlaneWX: Fly like it's your job. Mark Wolfgang created PlaneWX to help general aviation pilots make safer, more confident GO / NO-GO decisions. It's a safety-minded, professional-grade tool that builds professional habits on every flight: plan weather up to 14 days out, check your readiness with a built-in risk assessment, and debrief after you land."

export function buildEaaMemberSignupUrl(): string {
  return buildAppSignupUrl({
    lp: EAA_MEMBER_SIGNUP_LP,
    ref: EAA_MEMBER_CAMPAIGN_CODE,
  })
}
