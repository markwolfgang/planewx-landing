import { APP_ORIGIN, buildAppSignupUrl } from "@/lib/app-signup-url"

/**
 * Dedicated partner landing pages for existing campaigns.
 *
 * Each page keeps a clean URL (no ?ref=). Signup and login CTAs carry lp=a
 * and the partner ref. Visit tracking pins that same ref.
 *
 * Offer kinds:
 * - anyPlan: 20% off the first payment on any PlaneWX plan
 * - eligiblePlans: 20% off the first payment on four eligible plans, $50 minimum
 * - none: standard signup, no checkout code
 */

export const PARTNER_LANDING_SIGNUP_LP = "a"

export const PARTNER_LANDING_DESCRIPTION =
  "PlaneWX: Fly like it's your job. Mark Wolfgang created PlaneWX to help general aviation pilots make safer, more confident GO / NO-GO decisions. It's a safety-minded, professional-grade tool that builds professional habits on every flight: plan weather up to 14 days out, check your readiness with a built-in risk assessment, and debrief after you land."

export type PartnerOfferKind = "anyPlan" | "eligiblePlans" | "none"

export type PartnerLogo = {
  src: string
  alt: string
  width: number
  height: number
  className: string
}

export type PartnerLanding = {
  slug: string
  path: string
  canonicalUrl: string
  campaignRef: string
  visitLp: string
  banner: string
  partnerName: string
  cobrandLine: string
  eyebrow: string
  title: string
  ogTitle: string
  offerKind: PartnerOfferKind
  promoCode: string | null
  offerHeading: string
  offerBody: string
  pricingIntro: string
  pricingNote: string
  closingLine: string
  showMonthlyPrices: boolean
  showFiveX5Note: boolean
  logo: PartnerLogo | null
}

function pagePath(slug: string): string {
  return `/${slug}`
}

function canonical(slug: string): string {
  return `https://www.planewx.ai/${slug}`
}

export const PARTNER_LANDINGS: readonly PartnerLanding[] = [
  {
    slug: "tbmopa",
    path: pagePath("tbmopa"),
    canonicalUrl: canonical("tbmopa"),
    campaignRef: "TBMOPA",
    visitLp: "tbmopa",
    banner: "Welcome, TBMOPA Members",
    partnerName: "TBMOPA",
    cobrandLine: "PlaneWX and TBMOPA",
    eyebrow: "TBMOPA member benefit",
    title: "TBMOPA members",
    ogTitle: "PlaneWX for TBMOPA members",
    offerKind: "anyPlan",
    promoCode: "TBMOPA26M",
    offerHeading: "20% off your first payment",
    offerBody:
      "TBMOPA members get 20% off their first payment on any PlaneWX plan with code TBMOPA26M. No minimum. No expiry.",
    pricingIntro:
      "These are the regular list prices. Code TBMOPA26M takes 20% off the first payment on any PlaneWX plan at checkout.",
    pricingNote:
      "Enter TBMOPA26M at checkout. You make the GO / NO-GO call.",
    closingLine:
      "TBMOPA members save 20% on the first payment of any PlaneWX plan. Use code TBMOPA26M.",
    showMonthlyPrices: true,
    showFiveX5Note: false,
    logo: {
      src: "/partners/tbmopa-white.png",
      alt: "TBMOPA (TBM Owners and Pilots Association) logo",
      width: 800,
      height: 377,
      className: "h-10 sm:h-12 w-auto max-w-[10rem] object-contain",
    },
  },
  {
    slug: "dtsb",
    path: pagePath("dtsb"),
    canonicalUrl: canonical("dtsb"),
    campaignRef: "ADM",
    visitLp: "dtsb",
    banner: "Welcome, Probable Cause viewers",
    partnerName: "Probable Cause",
    cobrandLine: "PlaneWX and Probable Cause",
    eyebrow: "Probable Cause viewer benefit",
    title: "Probable Cause viewers",
    ogTitle: "PlaneWX for Probable Cause viewers",
    offerKind: "eligiblePlans",
    promoCode: "ADM20",
    offerHeading: "20% off your first payment",
    offerBody:
      "Probable Cause viewers get 20% off their first payment on four eligible PlaneWX plans with code ADM20, on purchases of $50 or more.",
    pricingIntro:
      "These are the regular annual list prices. Code ADM20 takes 20% off the first payment on four eligible plans, on purchases of $50 or more.",
    pricingNote:
      "ADM20 applies to four eligible plans on purchases of $50 or more. You make the GO / NO-GO call.",
    closingLine:
      "Probable Cause viewers save 20% on the first payment of four eligible plans, on purchases of $50 or more. Use code ADM20.",
    showMonthlyPrices: false,
    showFiveX5Note: false,
    logo: {
      src: "/ambassadors/probable-cause-dan-gryder.webp",
      alt: "Probable Cause: Dan Gryder channel logo",
      width: 512,
      height: 512,
      className: "h-10 sm:h-12 w-auto max-w-[10rem] object-contain",
    },
  },
  {
    slug: "glens-hangar",
    path: pagePath("glens-hangar"),
    canonicalUrl: canonical("glens-hangar"),
    campaignRef: "GLEN",
    visitLp: "glen",
    banner: "Welcome, Glen's viewers",
    partnerName: "Glen's Hangar",
    cobrandLine: "PlaneWX and Glen's Hangar",
    eyebrow: "Glen's Hangar viewer benefit",
    title: "Glen's Hangar viewers",
    ogTitle: "PlaneWX for Glen's Hangar viewers",
    offerKind: "eligiblePlans",
    promoCode: "GLEN20",
    offerHeading: "20% off your first payment",
    offerBody:
      "Glen's viewers get 20% off their first payment on four eligible PlaneWX plans with code GLEN20, on purchases of $50 or more.",
    pricingIntro:
      "These are the regular annual list prices. Code GLEN20 takes 20% off the first payment on four eligible plans, on purchases of $50 or more.",
    pricingNote:
      "GLEN20 applies to four eligible plans on purchases of $50 or more. You make the GO / NO-GO call.",
    closingLine:
      "Glen's viewers save 20% on the first payment of four eligible plans, on purchases of $50 or more. Use code GLEN20.",
    showMonthlyPrices: false,
    showFiveX5Note: false,
    logo: {
      src: "/ambassadors/glens-hangar.webp",
      alt: "Glen's Hangar channel logo",
      width: 512,
      height: 512,
      className: "h-10 sm:h-12 w-auto max-w-[10rem] object-contain",
    },
  },
  {
    slug: "dust-off-mike",
    path: pagePath("dust-off-mike"),
    canonicalUrl: canonical("dust-off-mike"),
    campaignRef: "DUSTOFFMIKE",
    visitLp: "dustoff",
    banner: "Welcome, Dust Off Mike's students and pilots",
    partnerName: "Dust Off Mike",
    cobrandLine: "PlaneWX and Dust Off Mike",
    eyebrow: "Dust Off Mike student and pilot benefit",
    title: "Dust Off Mike's students and pilots",
    ogTitle: "PlaneWX for Dust Off Mike's students and pilots",
    offerKind: "eligiblePlans",
    promoCode: "DUSTOFFMIKE20",
    offerHeading: "20% off your first payment",
    offerBody:
      "Dust Off Mike's students and pilots get 20% off their first payment on four eligible PlaneWX plans with code DUSTOFFMIKE20, on purchases of $50 or more.",
    pricingIntro:
      "These are the regular annual list prices. Code DUSTOFFMIKE20 takes 20% off the first payment on four eligible plans, on purchases of $50 or more.",
    pricingNote:
      "DUSTOFFMIKE20 applies to four eligible plans on purchases of $50 or more. You make the GO / NO-GO call.",
    closingLine:
      "Dust Off Mike's students and pilots save 20% on the first payment of four eligible plans, on purchases of $50 or more. Use code DUSTOFFMIKE20.",
    showMonthlyPrices: false,
    showFiveX5Note: false,
    logo: null,
  },
  {
    slug: "don-medine",
    path: pagePath("don-medine"),
    canonicalUrl: canonical("don-medine"),
    campaignRef: "865EDF10",
    visitLp: "donmed",
    banner: "Welcome from Don Medine",
    partnerName: "Don Medine",
    cobrandLine: "PlaneWX and Don Medine",
    eyebrow: "Don Medine viewer benefit",
    title: "Welcome from Don Medine",
    ogTitle: "PlaneWX from Don Medine",
    offerKind: "eligiblePlans",
    promoCode: "DONSF50",
    offerHeading: "20% off your first payment",
    offerBody:
      "Pilots who join from Don Medine get 20% off their first payment on four eligible PlaneWX plans with code DONSF50, on purchases of $50 or more.",
    pricingIntro:
      "These are the regular annual list prices. Code DONSF50 takes 20% off the first payment on four eligible plans, on purchases of $50 or more.",
    pricingNote:
      "DONSF50 applies to four eligible plans on purchases of $50 or more. You make the GO / NO-GO call.",
    closingLine:
      "Join from Don Medine and save 20% on the first payment of four eligible plans, on purchases of $50 or more. Use code DONSF50.",
    showMonthlyPrices: false,
    showFiveX5Note: false,
    logo: {
      src: "/ambassadors/sf50-fs-flight-support-logo.png",
      alt: "SF50 FS Flight Support logo",
      width: 1254,
      height: 1254,
      className: "h-10 sm:h-12 w-auto max-w-[10rem] object-contain",
    },
  },
  {
    slug: "5x5",
    path: pagePath("5x5"),
    canonicalUrl: canonical("5x5"),
    campaignRef: "5X5",
    visitLp: "5x5",
    banner: "Welcome, 5x5 insured pilots",
    partnerName: "5x5",
    cobrandLine: "PlaneWX and 5x5",
    eyebrow: "5x5 insured pilots",
    title: "5x5 insured pilots",
    ogTitle: "PlaneWX for 5x5 insured pilots",
    offerKind: "none",
    promoCode: null,
    offerHeading: "Create your PlaneWX account",
    offerBody:
      "5x5 insured pilots can sign up for PlaneWX with the standard plans. This page does not add a checkout discount.",
    pricingIntro:
      "These are the regular annual list prices. Sign up or log in from this page so PlaneWX can tie the visit to 5x5.",
    pricingNote:
      "Standard PlaneWX plans apply. You make the GO / NO-GO call.",
    closingLine:
      "5x5 insured pilots can start PlaneWX from this page. Standard plans apply.",
    showMonthlyPrices: false,
    showFiveX5Note: true,
    logo: {
      src: "/partners/5x5-white.png",
      alt: "5X5 Aviation Insurance logo",
      width: 2500,
      height: 613,
      className: "h-9 sm:h-10 w-auto max-w-[11rem] object-contain",
    },
  },
  {
    slug: "flyte",
    path: pagePath("flyte"),
    canonicalUrl: canonical("flyte"),
    campaignRef: "FLYTE",
    visitLp: "flyte",
    banner: "Welcome from FLYTE",
    partnerName: "FLYTE",
    cobrandLine: "PlaneWX and FLYTE",
    eyebrow: "FLYTE community partner",
    title: "Welcome from FLYTE",
    ogTitle: "PlaneWX from FLYTE",
    offerKind: "none",
    promoCode: null,
    offerHeading: "Create your PlaneWX account",
    offerBody:
      "FLYTE pilots can sign up for PlaneWX with the standard plans. This page does not add a checkout discount.",
    pricingIntro:
      "These are the regular annual list prices. Sign up or log in from this page so PlaneWX can tie the visit to FLYTE.",
    pricingNote:
      "Standard PlaneWX plans apply. You make the GO / NO-GO call.",
    closingLine: "FLYTE pilots can start PlaneWX from this page. Standard plans apply.",
    showMonthlyPrices: false,
    showFiveX5Note: false,
    logo: {
      src: "/partners/flyte-logo-white.png",
      alt: "FLYTE logo",
      width: 5758,
      height: 1182,
      className: "h-9 sm:h-10 w-auto max-w-[12rem] object-contain",
    },
  },
] as const

export const PARTNER_LANDING_SLUGS = PARTNER_LANDINGS.map((partner) => partner.slug)

export function partnerLandingBySlug(slug: string): PartnerLanding | undefined {
  return PARTNER_LANDINGS.find((partner) => partner.slug === slug)
}

export function buildPartnerSignupUrl(campaignRef: string): string {
  return buildAppSignupUrl({
    lp: PARTNER_LANDING_SIGNUP_LP,
    ref: campaignRef,
  })
}

export function buildPartnerLoginUrl(campaignRef: string): string {
  const params = new URLSearchParams({
    lp: PARTNER_LANDING_SIGNUP_LP,
    ref: campaignRef,
  })
  return `${APP_ORIGIN}/auth/login?${params.toString()}`
}
