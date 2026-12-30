import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import {
  PARTNER_LANDING_DESCRIPTION,
  PARTNER_LANDINGS,
  PARTNER_LANDING_SLUGS,
  buildPartnerLoginUrl,
  buildPartnerSignupUrl,
} from "@/lib/partner-landings"

const root = process.cwd()

describe("dedicated partner landing config", () => {
  it("registers exactly the seven requested routes", () => {
    expect(PARTNER_LANDING_SLUGS).toEqual([
      "tbmopa",
      "dtsb",
      "glens-hangar",
      "dust-off-mike",
      "don-medine",
      "5x5",
      "flyte",
    ])
  })

  it("keeps campaign refs, banners, and checkout codes aligned with the brief", () => {
    const bySlug = Object.fromEntries(PARTNER_LANDINGS.map((p) => [p.slug, p]))
    expect(bySlug.tbmopa.campaignRef).toBe("TBMOPA")
    expect(bySlug.tbmopa.promoCode).toBe("TBMOPA26M")
    expect(bySlug.tbmopa.banner).toBe("Welcome, TBMOPA Members")
    expect(bySlug.tbmopa.offerKind).toBe("anyPlan")
    expect(bySlug.dtsb.campaignRef).toBe("ADM")
    expect(bySlug.dtsb.promoCode).toBe("ADM20")
    expect(bySlug.dtsb.banner).toBe("Welcome, Probable Cause viewers")
    expect(bySlug["glens-hangar"].campaignRef).toBe("GLEN")
    expect(bySlug["glens-hangar"].promoCode).toBe("GLEN20")
    expect(bySlug["dust-off-mike"].campaignRef).toBe("DUSTOFFMIKE")
    expect(bySlug["dust-off-mike"].promoCode).toBe("DUSTOFFMIKE20")
    expect(bySlug["don-medine"].campaignRef).toBe("865EDF10")
    expect(bySlug["don-medine"].promoCode).toBe("DONSF50")
    expect(bySlug["5x5"].campaignRef).toBe("5X5")
    expect(bySlug["5x5"].promoCode).toBeNull()
    expect(bySlug.flyte.campaignRef).toBe("FLYTE")
    expect(bySlug.flyte.promoCode).toBeNull()
  })

  it("builds signup and login URLs with lp=a and the partner ref", () => {
    expect(buildPartnerSignupUrl("TBMOPA")).toBe(
      "https://app.planewx.ai/auth/sign-up?lp=a&ref=TBMOPA",
    )
    expect(buildPartnerLoginUrl("TBMOPA")).toBe(
      "https://app.planewx.ai/auth/login?lp=a&ref=TBMOPA",
    )
    expect(buildPartnerSignupUrl("865EDF10")).toBe(
      "https://app.planewx.ai/auth/sign-up?lp=a&ref=865EDF10",
    )
    expect(buildPartnerLoginUrl("ADM")).toBe(
      "https://app.planewx.ai/auth/login?lp=a&ref=ADM",
    )
  })

  it("keeps visit lp values within the 8 character campaign visit limit", () => {
    for (const partner of PARTNER_LANDINGS) {
      expect(partner.visitLp.length).toBeLessThanOrEqual(8)
    }
  })

  it("never says restricted codes apply to any plan", () => {
    for (const partner of PARTNER_LANDINGS) {
      if (partner.offerKind !== "eligiblePlans") continue
      const copy = [
        partner.offerBody,
        partner.pricingIntro,
        partner.pricingNote,
        partner.closingLine,
      ].join(" ")
      expect(copy.toLowerCase()).not.toMatch(/any plan|any annual plan|any planewx plan/)
      expect(copy).toContain("four eligible")
      expect(copy).toContain("$50 or more")
      expect(copy).toContain("20%")
    }
  })

  it("keeps TBMOPA copy free of convention codes and states no minimum or expiry", () => {
    const tbmopa = PARTNER_LANDINGS.find((p) => p.slug === "tbmopa")!
    const copy = [
      tbmopa.offerBody,
      tbmopa.pricingIntro,
      tbmopa.pricingNote,
      tbmopa.closingLine,
      tbmopa.banner,
    ].join(" ")
    expect(copy).toContain("TBMOPA26M")
    expect(copy).toContain("any PlaneWX plan")
    expect(copy).toContain("No minimum")
    expect(copy).toContain("No expiry")
    expect(copy).not.toMatch(/TBMOPA26[^M]|convention/i)
  })

  it("keeps the required description free of trial language and dash punctuation", () => {
    expect(PARTNER_LANDING_DESCRIPTION).toContain("Fly like it's your job.")
    expect(PARTNER_LANDING_DESCRIPTION).toContain("14 days out")
    expect(PARTNER_LANDING_DESCRIPTION.toLowerCase()).not.toMatch(/14-day|trial|credit card/)
    expect(PARTNER_LANDING_DESCRIPTION).not.toMatch(/[—–]/)
    expect(PARTNER_LANDING_DESCRIPTION).toContain("GO / NO-GO")
  })

  it("registers each dedicated page on the sitemap and in partner paths", () => {
    const sitemap = readFileSync(join(root, "app/sitemap.ts"), "utf8")
    const paths = readFileSync(join(root, "lib/partner-paths.ts"), "utf8")
    const middleware = readFileSync(join(root, "middleware.ts"), "utf8")
    for (const slug of PARTNER_LANDING_SLUGS) {
      expect(sitemap).toContain("`${baseUrl}/" + slug + "`")
      expect(paths).toContain(`"${slug}"`)
      expect(middleware).toContain(`"/${slug}"`)
    }
  })

  it("reads list prices from the shared pricing module and does not hardcode discounts", () => {
    const page = readFileSync(
      join(root, "components/partner-landing/partner-landing-page.tsx"),
      "utf8",
    )
    const prices = readFileSync(join(root, "lib/annual-plan-prices.ts"), "utf8")
    expect(page).toContain("CASUAL_ANNUAL")
    expect(page).toContain("PRO_ANNUAL")
    expect(page).toContain("PRO_PLUS_ANNUAL")
    expect(page).toContain("MONTHLY_PLANS")
    expect(prices).toContain('amount: "$59.99"')
    expect(prices).toContain('amount: "$119"')
    expect(prices).toContain('amount: "$249"')
    expect(prices).toContain('amount: "$7.99"')
    expect(prices).toContain('amount: "$14.99"')
    expect(prices).toContain('amount: "$29.99"')
    expect(page).not.toMatch(/\$47\.99|\$95\.20|\$199\.20/)
  })
})
