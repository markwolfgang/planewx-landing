import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import {
  EAA_ANNUAL_OFFERS,
  EAA_CAMPAIGN_REF,
  EAA_LOGIN_URL,
  EAA_MEMBER_CODE,
  EAA_PRODUCT_DESCRIPTION,
  EAA_SIGNUP_URL,
  eaaFirstYearUsd,
} from "@/lib/eaa-members"
import { PLAN_PRICES, formatUsd } from "@/lib/plan-prices"
import { RESERVED_PARTNER_PATH_SLUGS, partnerCodeFromPathname } from "@/lib/partner-paths"

describe("EAA member offer", () => {
  it("builds the partner signup link with lp=a and ref=EAA", () => {
    expect(EAA_SIGNUP_URL).toBe(
      "https://app.planewx.ai/auth/sign-up?lp=a&ref=EAA",
    )
    expect(EAA_LOGIN_URL).toBe("https://app.planewx.ai?lp=a&ref=EAA")
    expect(EAA_CAMPAIGN_REF).toBe("EAA")
    expect(EAA_MEMBER_CODE).toBe("EAA20")
  })

  it("prices the first year at 20% off each annual plan from the site price source", () => {
    expect(eaaFirstYearUsd(PLAN_PRICES.pro.annualUsd)).toBe(95.2)
    expect(eaaFirstYearUsd(PLAN_PRICES.proPlus.annualUsd)).toBe(199.2)
    expect(eaaFirstYearUsd(PLAN_PRICES.casual.annualUsd)).toBe(47.99)
    expect(formatUsd(95.2)).toBe("$95.20")
    expect(formatUsd(199.2)).toBe("$199.20")
    expect(formatUsd(47.99)).toBe("$47.99")
    expect(formatUsd(119)).toBe("$119")

    expect(EAA_ANNUAL_OFFERS.map((plan) => plan.name)).toEqual([
      "Casual",
      "Pro",
      "Pro Plus",
    ])
    expect(EAA_ANNUAL_OFFERS.map((plan) => plan.firstYearLabel)).toEqual([
      "$47.99",
      "$95.20",
      "$199.20",
    ])
    expect(EAA_ANNUAL_OFFERS.map((plan) => plan.regularAnnualLabel)).toEqual([
      "$59.99/year",
      "$119/year",
      "$249/year",
    ])
  })

  it("keeps display labels aligned with the numeric annual prices", () => {
    for (const plan of Object.values(PLAN_PRICES)) {
      expect(plan.annualLabel.replace("$", "")).toBe(String(plan.annualUsd))
      expect(plan.monthlyLabel.replace("$", "")).toBe(String(plan.monthlyUsd))
    }
  })

  it("uses the supplied product description", () => {
    expect(EAA_PRODUCT_DESCRIPTION).toBe(
      "PlaneWX: Fly like it's your job. Mark Wolfgang created PlaneWX to help general aviation pilots make safer, more confident go/no-go decisions. It's a safety-minded, professional-grade tool that builds professional habits on every flight: plan weather up to 14 days out, check your readiness with a built-in risk assessment, and debrief after you land.",
    )
  })

  it("registers the page in the sitemap and keeps it off partner short links", () => {
    const sitemap = readFileSync(join(process.cwd(), "app/sitemap.ts"), "utf8")
    expect(sitemap).toContain("`${baseUrl}/eaa-members`")
    expect(partnerCodeFromPathname("/eaa-members")).toBeNull()
    expect(RESERVED_PARTNER_PATH_SLUGS.has("eaa-members")).toBe(true)
  })
})
