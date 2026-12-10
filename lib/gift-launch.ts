/**
 * Gift card launch gate.
 *
 * Flip GIFT_PUBLIC to true only after:
 * (a) the app's PLANEWX_GIFT_CARDS flag is "on" in Production, so https://app.planewx.ai/gift is open to
 *     everyone (in "admin" mode the buy page 404s for signed-out visitors),
 * (b) the accountant's sales tax OK (spec D7), and accountant or counsel OK on the 30-day refund rule and
 *     the no-cash line (spec section 10),
 * (c) subscriber account credit (app PR5, branch pse/gift-subscriber-credit-1209) is live in production;
 *     until then the app refuses current Stripe subscribers, which the FAQ and Terms would contradict,
 * (d) a working refund path: the admin gifts page Refund action (app PR6, branch pse/gift-admin-refund-1209)
 *     is merged, or a written ops runbook for refunds exists,
 * (e) Mark's wording OK on GIFT_FAQ, GIFT_TERMS_ITEMS and GIFT_PRICING_LINK_LABEL,
 * (f) app/terms/page.tsx EFFECTIVE_DATE updated to the launch day (the Gifts section changes the Terms).
 *
 * GIFT_REFUND_WINDOW_DAYS must match the app's D4 window, GIFT_REFUND_WINDOW_DAYS in the app repo's
 * lib/gift-config.ts (30 days, unused codes only). Change both together.
 *
 * While false nothing below renders anywhere (home FAQ, FAQPage JSON-LD in app/layout.tsx,
 * markdown/llms alternates, pricing, Terms).
 */

import { APP_ORIGIN } from "@/lib/app-signup-url"
import type { FaqAnswer } from "@/components/shared/landing-data"

export const GIFT_PUBLIC = false

/** D4 refund window. Must match the app's GIFT_REFUND_WINDOW_DAYS (lib/gift-config.ts in the app repo). */
export const GIFT_REFUND_WINDOW_DAYS = 30

export const GIFT_BUY_URL = `${APP_ORIGIN}/gift`

export const GIFT_PRICING_LINK_LABEL = "Give a year of PlaneWX as a gift"

export const GIFT_FAQ: { q: string; a: FaqAnswer } = {
  q: "Can I give PlaneWX as a gift?",
  a: [
    [
      "Yes. You can buy a gift code for 1 year of Casual, Pro or Pro Plus at the regular annual price. You don't need a PlaneWX account to buy one. ",
      { href: GIFT_BUY_URL, label: "Buy a gift on the PlaneWX gift page" },
      ".",
    ],
    [
      "A pilot who is new to PlaneWX starts with the 14-day Pro Plus trial, and the gifted year begins when the trial ends. A pilot who already subscribes gets the gift as account credit toward their plan. If you pay for PlaneWX through the App Store, contact support to use a gift code.",
    ],
    [
      `A gift can be refunded within ${GIFT_REFUND_WINDOW_DAYS} days of purchase if the code hasn't been redeemed. Unused gift codes never expire.`,
    ],
  ],
}

export const GIFT_TERMS_TITLE = "4a. Gifts"

export const GIFT_TERMS_ITEMS: string[] = [
  "A gift purchase buys a code for 1 year of a PlaneWX plan. The code is not cash and can't be exchanged for cash.",
  "A pilot who is new to PlaneWX starts with the 14-day Pro Plus trial, and the gifted year begins when the trial ends. A current subscriber gets the gift as account credit toward their plan. Gift codes can't be used on App Store subscriptions; contact support instead.",
  "If your account already has a plan from PlaneWX through a comp or another route, contact support and we'll help with your gift.",
  `Gift purchases can be refunded within ${GIFT_REFUND_WINDOW_DAYS} days of purchase if the gift code hasn't been redeemed. Redeemed gifts can't be refunded. Unused gift codes never expire.`,
  "Discount and promo codes can't be applied to gift purchases.",
  "Keep your gift code private. Anyone who has the code can redeem it.",
]

/** Returns base unchanged while gifts are hidden; appends the gift FAQ at launch. */
export function withGiftFaq<T>(base: T[], gift: T, isPublic: boolean): T[] {
  if (!isPublic) {
    return base
  }
  return [...base, gift]
}
