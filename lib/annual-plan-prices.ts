/**
 * Annual PlaneWX list prices.
 *
 * The homepage pricing section and the EAA member page both read this module.
 * Do not add a second price list, and do not store a discounted EAA price here.
 * EAA20 is 20% off the first year at checkout.
 *
 * Monthly list prices match the homepage Casual, Pro Monthly, and Pro Plus
 * monthly cards. Partner pages that cover monthly plans read these strings.
 */

export const CASUAL_ANNUAL = {
  name: "Casual",
  amount: "$59.99",
  per: "/yr",
  /** Homepage Casual card subline. */
  homepageLine: "or $59.99/yr (save $36 vs monthly)",
  saveNote: "save $36 vs monthly",
  autoRenew: "$7.99/mo or $59.99/yr",
} as const

export const PRO_ANNUAL = {
  name: "Pro",
  amount: "$119",
  per: "/year",
  effectiveLine: "$9.92/mo effective",
  bestValue: "Best value (save $60.88 vs monthly)",
  savingsAmount: "$60.88",
  badge: "4 months free",
  autoRenew: "$119/yr",
} as const

export const PRO_PLUS_ANNUAL = {
  name: "Pro Plus",
  amount: "$249",
  per: "/year",
  effectiveLine: "$20.75/mo effective (save $111 vs monthly)",
  monthlyAltLine: "or $249/year (save $111 vs monthly)",
  autoRenew: "$249/yr",
} as const

/** Annual plans the EAA member rate applies to, lowest tier first. */
export const ANNUAL_PLANS = [CASUAL_ANNUAL, PRO_ANNUAL, PRO_PLUS_ANNUAL] as const

/** Monthly list prices shown on the homepage pricing section. */
export const CASUAL_MONTHLY = {
  name: "Casual",
  amount: "$7.99",
  per: "/month",
} as const

export const PRO_MONTHLY = {
  name: "Pro",
  amount: "$14.99",
  per: "/month",
} as const

export const PRO_PLUS_MONTHLY = {
  name: "Pro Plus",
  amount: "$29.99",
  per: "/month",
} as const

export const MONTHLY_PLANS = [CASUAL_MONTHLY, PRO_MONTHLY, PRO_PLUS_MONTHLY] as const
