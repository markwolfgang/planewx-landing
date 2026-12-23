/**
 * @vitest-environment jsdom
 */
// Wiring check: with the launch gate forced on, every surface shows the gift pieces.
import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

vi.mock("@/lib/gift-launch", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/gift-launch")>()),
  GIFT_PUBLIC: true,
}))

import { GIFT_BUY_URL, GIFT_FAQ, GIFT_PRICING_LINK_LABEL } from "@/lib/gift-launch"
import { FAQS } from "@/components/shared/landing-data"
import { PricingSection } from "@/components/shared/pricing-section"
import TermsOfServicePage from "@/app/terms/page"

describe("gift launch gate on", () => {
  afterEach(() => {
    cleanup()
  })

  it("adds the gift FAQ last", () => {
    expect(FAQS[FAQS.length - 1]).toBe(GIFT_FAQ)
  })

  it("pricing shows the gift link to the app buy page", () => {
    render(<PricingSection variant="a" />)
    const link = screen.getByRole("link", { name: GIFT_PRICING_LINK_LABEL })
    expect(link.getAttribute("href")).toBe(GIFT_BUY_URL)
  })

  it("Terms shows 4a. Gifts right after section 4", () => {
    const { container } = render(<TermsOfServicePage />)
    const headings = Array.from(container.querySelectorAll("h2")).map((h) => h.textContent)
    const i = headings.indexOf("4. Subscriptions, Billing, and Trials")
    expect(i).toBeGreaterThan(-1)
    expect(headings[i + 1]).toBe("4a. Gifts")
  })
})
