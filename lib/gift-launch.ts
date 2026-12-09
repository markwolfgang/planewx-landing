/**
 * Gift card launch gate.
 *
 * Flip GIFT_PUBLIC to true only after:
 * (a) the app's PLANEWX_GIFT_CARDS flag is "on" in Production, so https://app.planewx.ai/gift is open to
 *     everyone (in "admin" mode the buy page 404s for signed-out visitors),
 * (b) the accountant's sales tax OK (spec D7),
 * (c) Mark's wording OK on GIFT_FAQ, GIFT_TERMS_ITEMS and GIFT_PRICING_LINK_LABEL,
 * (d) app/terms/page.tsx EFFECTIVE_DATE updated to the launch day (the Gifts section changes the Terms).
 *
 * While false nothing below renders anywhere (home FAQ, FAQPage JSON-LD in app/layout.tsx,
 * markdown/llms alternates, pricing, Terms).
 */

import { APP_ORIGIN } from "@/lib/app-signup-url"
import type { FaqAnswer } from "@/components/shared/landing-data"

export const GIFT_PUBLIC = false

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
      "A pilot who is new to PlaneWX gets the gifted plan for a year. A pilot who already subscribes gets the gift as account credit toward their plan. If you pay for PlaneWX through the App Store, contact support to use a gift code.",
    ],
    [
      "A gift can be refunded within 30 days of purchase if the code hasn't been redeemed. Unused gift codes never expire.",
    ],
  ],
}

export const GIFT_TERMS_TITLE = "4a. Gifts"

export const GIFT_TERMS_ITEMS: string[] = [
  "A gift purchase buys a code for 1 year of a PlaneWX plan. The code is not cash and can't be exchanged for cash.",
  "A pilot who is new to PlaneWX gets the gifted plan when the code is redeemed. A current subscriber gets the gift as account credit toward their plan. Gift codes can't be used on App Store subscriptions; contact support instead.",
  "Gift purchases can be refunded within 30 days of purchase if the gift code hasn't been redeemed. Redeemed gifts can't be refunded. Unused gift codes never expire.",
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
