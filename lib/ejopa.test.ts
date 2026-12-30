import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import {
  EJOPA_CAMPAIGN_CODE,
  EJOPA_DESCRIPTION,
  EJOPA_PROMO_CODE,
  EJOPA_VISIT_LP,
  EJOPA_WELCOME,
  buildEjopaLoginUrl,
  buildEjopaSignupUrl,
} from "@/lib/ejopa"

const root = process.cwd()

describe("EJOPA member campaign", () => {
  it("builds the partner signup and login links from one campaign constant", () => {
    expect(EJOPA_CAMPAIGN_CODE).toBe("EJOPA")
    expect(EJOPA_PROMO_CODE).toBe("EJOPA20")
    expect(EJOPA_VISIT_LP.length).toBeLessThanOrEqual(8)
    expect(buildEjopaSignupUrl()).toBe(
      "https://app.planewx.ai/auth/sign-up?lp=a&ref=EJOPA",
    )
    expect(buildEjopaLoginUrl()).toBe(
      "https://app.planewx.ai/auth/login?lp=a&ref=EJOPA",
    )
  })

  it("keeps the required description free of trial language and dash punctuation", () => {
    expect(EJOPA_DESCRIPTION).toContain("Fly like it's your job.")
    expect(EJOPA_DESCRIPTION).toContain("14 days out")
    expect(EJOPA_DESCRIPTION.toLowerCase()).not.toMatch(/14-day|trial|credit card/)
    expect(EJOPA_DESCRIPTION).not.toMatch(/[—–]/)
    expect(EJOPA_DESCRIPTION).toContain("GO / NO-GO")
    expect(EJOPA_DESCRIPTION).not.toMatch(/go\/no-go/i)
    expect(EJOPA_WELCOME).toBe("Welcome, EJOPA members")
    expect(EJOPA_WELCOME).not.toMatch(/[—–]/)
  })

  it("registers /ejopa on the sitemap and keeps it off partner short links", () => {
    const sitemap = readFileSync(join(root, "app/sitemap.ts"), "utf8")
    const paths = readFileSync(join(root, "lib/partner-paths.ts"), "utf8")
    expect(sitemap).toContain("`${baseUrl}/ejopa`")
    expect(paths).toContain('"ejopa"')
    expect(paths).not.toMatch(/ejopa"\s*:\s*"EJOPA/)
  })

  it("reads list prices from the shared pricing module", () => {
    const prices = readFileSync(join(root, "lib/annual-plan-prices.ts"), "utf8")
    const pricing = readFileSync(
      join(root, "components/shared/pricing-section.tsx"),
      "utf8",
    )
    const page = readFileSync(join(root, "app/ejopa/page.tsx"), "utf8")
    expect(pricing).toContain("CASUAL_ANNUAL")
    expect(pricing).toContain("PRO_ANNUAL")
    expect(pricing).toContain("PRO_PLUS_ANNUAL")
    expect(page).toContain("CASUAL_ANNUAL")
    expect(page).toContain("PRO_ANNUAL")
    expect(page).toContain("PRO_PLUS_ANNUAL")
    expect(page).toContain("CASUAL_MONTHLY")
    expect(page).toContain("PRO_MONTHLY")
    expect(page).toContain("PRO_PLUS_MONTHLY")
    expect(prices).toContain('amount: "$59.99"')
    expect(prices).toContain('amount: "$119"')
    expect(prices).toContain('amount: "$249"')
    expect(prices).toContain('amount: "$7.99"')
    expect(prices).toContain('amount: "$14.99"')
    expect(prices).toContain('amount: "$29.99"')
    expect(page).not.toMatch(/\$47\.99|\$95\.20|\$199\.20|\$6\.39|\$11\.99|\$23\.99/)
  })
})
