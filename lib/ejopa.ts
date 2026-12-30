import { APP_ORIGIN, buildAppSignupUrl } from "@/lib/app-signup-url"

/**
 * Campaign code for /ejopa (Eclipse Jet Owners and Pilots Association).
 *
 * Signup links, login links, and the campaign visit all read this constant.
 * The EJOPA row must exist and be active in campaign_codes before merge.
 * A greeting on that row drives the sitewide partner banner, the same way
 * FLYTE and AOPA do.
 */
export const EJOPA_CAMPAIGN_CODE = "EJOPA"

/** Checkout code for 20% off any PlaneWX plan, all year round. */
export const EJOPA_PROMO_CODE = "EJOPA20"

/**
 * Signup lp. Matches partner homepage links:
 * https://app.planewx.ai/auth/sign-up?lp=a&ref=EJOPA
 */
export const EJOPA_SIGNUP_LP = "a"

/**
 * lp stored on campaign_visits. Must be <=8 characters
 * (the campaign-visit route truncates to 8).
 */
export const EJOPA_VISIT_LP = "ejopa"

export const EJOPA_PAGE_PATH = "/ejopa"

export const EJOPA_CANONICAL_URL = "https://www.planewx.ai/ejopa"

/** Visible welcome line. Keep in sync with the banner on this page. */
export const EJOPA_WELCOME = "Welcome, EJOPA members"

/** Visible description. Keep in sync with the hero paragraph. */
export const EJOPA_DESCRIPTION =
  "PlaneWX: Fly like it's your job. Mark Wolfgang created PlaneWX to help general aviation pilots make safer, more confident GO / NO-GO decisions. It's a safety-minded, professional-grade tool that builds professional habits on every flight: plan weather up to 14 days out, check your readiness with a built-in risk assessment, and debrief after you land."

export function buildEjopaSignupUrl(): string {
  return buildAppSignupUrl({
    lp: EJOPA_SIGNUP_LP,
    ref: EJOPA_CAMPAIGN_CODE,
  })
}

export function buildEjopaLoginUrl(): string {
  const query = new URLSearchParams({
    lp: EJOPA_SIGNUP_LP,
    ref: EJOPA_CAMPAIGN_CODE,
  })
  return `${APP_ORIGIN}/auth/login?${query.toString()}`
}
