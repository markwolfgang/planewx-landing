import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import {
  FLYER_READER_CAMPAIGN_CODE,
  FLYER_READER_DESCRIPTION,
  FLYER_READER_PROMO_CODE,
  FLYER_READER_VISIT_LP,
  buildFlyerReaderSignupUrl,
} from "@/lib/flyer-members"

const root = process.cwd()

describe("Piper Flyer and Cessna Flyer reader campaign", () => {
  it("builds the partner signup link from one campaign constant", () => {
    expect(FLYER_READER_CAMPAIGN_CODE).toBe("FLYER-MAG")
    expect(FLYER_READER_PROMO_CODE).toBe("FLYER20")
    expect(FLYER_READER_VISIT_LP.length).toBeLessThanOrEqual(8)
    expect(buildFlyerReaderSignupUrl()).toBe(
      "https://app.planewx.ai/auth/sign-up?lp=a&ref=FLYER-MAG",
    )
  })

  it("keeps the required description free of trial language and dash punctuation", () => {
    expect(FLYER_READER_DESCRIPTION).toContain("Fly like it's your job.")
    expect(FLYER_READER_DESCRIPTION).toContain("14 days out")
    expect(FLYER_READER_DESCRIPTION.toLowerCase()).not.toMatch(/14-day|trial|credit card/)
    expect(FLYER_READER_DESCRIPTION).not.toMatch(/[—–]/)
    expect(FLYER_READER_DESCRIPTION).toContain("GO / NO-GO")
    expect(FLYER_READER_DESCRIPTION).not.toMatch(/go\/no-go/i)
  })

  it("registers /flyer-members on the sitemap and keeps it off partner short links", () => {
    const sitemap = readFileSync(join(root, "app/sitemap.ts"), "utf8")
    const paths = readFileSync(join(root, "lib/partner-paths.ts"), "utf8")
    expect(sitemap).toContain("staticEntry('/flyer-members'")
    expect(sitemap).toContain("'/flyer-members': '2026-12-11'")
    expect(paths).toContain('"flyer-members"')
    expect(paths).not.toMatch(/flyer-members"\s*:\s*"FLYER/)
  })

  it("reads annual list prices from the shared pricing module", () => {
    const prices = readFileSync(join(root, "lib/annual-plan-prices.ts"), "utf8")
    const pricing = readFileSync(
      join(root, "components/shared/pricing-section.tsx"),
      "utf8",
    )
    const page = readFileSync(join(root, "app/flyer-members/page.tsx"), "utf8")
    expect(pricing).toContain("CASUAL_ANNUAL")
    expect(pricing).toContain("PRO_ANNUAL")
    expect(pricing).toContain("PRO_PLUS_ANNUAL")
    expect(page).toContain("CASUAL_ANNUAL")
    expect(page).toContain("PRO_ANNUAL")
    expect(page).toContain("PRO_PLUS_ANNUAL")
    expect(prices).toContain('amount: "$59.99"')
    expect(prices).toContain('amount: "$119"')
    expect(prices).toContain('amount: "$249"')
    expect(page).not.toMatch(/\$47\.99|\$95\.20|\$199\.20/)
  })
})
