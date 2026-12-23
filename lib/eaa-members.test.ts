import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import {
  EAA_MEMBER_CAMPAIGN_CODE,
  EAA_MEMBER_DESCRIPTION,
  EAA_MEMBER_PROMO_CODE,
  EAA_MEMBER_VISIT_LP,
  buildEaaMemberSignupUrl,
} from "@/lib/eaa-members"

const root = process.cwd()

describe("EAA member campaign", () => {
  it("builds the partner signup link from one campaign constant", () => {
    expect(EAA_MEMBER_CAMPAIGN_CODE).toBe("EAA-WEB")
    expect(EAA_MEMBER_PROMO_CODE).toBe("EAA20")
    expect(EAA_MEMBER_VISIT_LP.length).toBeLessThanOrEqual(8)
    expect(buildEaaMemberSignupUrl()).toBe(
      "https://app.planewx.ai/auth/sign-up?lp=a&ref=EAA-WEB",
    )
  })

  it("keeps the required description free of trial language and dash punctuation", () => {
    expect(EAA_MEMBER_DESCRIPTION).toContain("Fly like it's your job.")
    expect(EAA_MEMBER_DESCRIPTION).toContain("14 days out")
    expect(EAA_MEMBER_DESCRIPTION.toLowerCase()).not.toMatch(/14-day|trial|credit card/)
    expect(EAA_MEMBER_DESCRIPTION).not.toMatch(/[—–]/)
    expect(EAA_MEMBER_DESCRIPTION).toContain("GO / NO-GO")
    expect(EAA_MEMBER_DESCRIPTION).not.toMatch(/go\/no-go/i)
  })

  it("registers /eaa-members on the sitemap and keeps it off partner short links", () => {
    const sitemap = readFileSync(join(root, "app/sitemap.ts"), "utf8")
    const paths = readFileSync(join(root, "lib/partner-paths.ts"), "utf8")
    expect(sitemap).toContain("staticEntry('/eaa-members'")
    expect(sitemap).toContain("'/eaa-members': '2026-12-09'")
    expect(paths).toContain('"eaa-members"')
    expect(paths).not.toMatch(/eaa-members"\s*:\s*"EAA/)
  })

  it("reads annual list prices from the shared pricing module", () => {
    const prices = readFileSync(join(root, "lib/annual-plan-prices.ts"), "utf8")
    const pricing = readFileSync(
      join(root, "components/shared/pricing-section.tsx"),
      "utf8",
    )
    const page = readFileSync(join(root, "app/eaa-members/page.tsx"), "utf8")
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
