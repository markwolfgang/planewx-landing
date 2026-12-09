/**
 * Public PlaneWX plan prices shown on the marketing site.
 * Pricing cards and partner offers both read this module.
 * Display strings match the existing pricing section exactly.
 */

export const PLAN_PRICES = {
  casual: {
    name: "Casual",
    monthlyUsd: 7.99,
    annualUsd: 59.99,
    monthlyLabel: "$7.99",
    annualLabel: "$59.99",
    monthlyPeriod: "$7.99/mo",
    annualPeriod: "$59.99/yr",
    effectiveMonthly: "$5.00/mo effective",
    savingsVsMonthly: "$36",
    orAnnualLine: "or $59.99/yr (save $36 vs monthly)",
    renewLabel: "$7.99/mo or $59.99/yr",
  },
  pro: {
    name: "Pro",
    monthlyUsd: 14.99,
    annualUsd: 119,
    monthlyLabel: "$14.99",
    annualLabel: "$119",
    monthlyPeriod: "$14.99/mo",
    annualPeriod: "$119/yr",
    effectiveMonthly: "$9.92/mo effective",
    savingsVsMonthly: "$60.88",
    annualBadge: "4 months free",
    bestValueLine: "Best value (save $60.88 vs monthly)",
    renewLabel: "$14.99/mo",
    annualRenewLabel: "$119/yr",
  },
  proPlus: {
    name: "Pro Plus",
    monthlyUsd: 29.99,
    annualUsd: 249,
    monthlyLabel: "$29.99",
    annualLabel: "$249",
    monthlyPeriod: "$29.99/mo",
    annualPeriod: "$249/yr",
    effectiveWithSavings: "$20.75/mo effective (save $111 vs monthly)",
    orAnnualLine: "or $249/year (save $111 vs monthly)",
    savingsVsMonthly: "$111",
    renewAnnualLabel: "$249/yr",
    renewMonthlyLabel: "$29.99/mo",
  },
} as const

export type PlanPriceId = keyof typeof PLAN_PRICES

/** Whole dollars stay unpadded. Amounts with cents always show two places. */
export function formatUsd(amount: number): string {
  const cents = Math.round(amount * 100)
  if (cents % 100 === 0) return `$${cents / 100}`
  return `$${(cents / 100).toFixed(2)}`
}
