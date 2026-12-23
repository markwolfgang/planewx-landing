/**
 * @vitest-environment jsdom
 */
import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { GIFT_PUBLIC, GIFT_REFUND_WINDOW_DAYS, GIFT_BUY_URL, GIFT_PRICING_LINK_LABEL, GIFT_FAQ, GIFT_TERMS_ITEMS, withGiftFaq } from "@/lib/gift-launch"
import { faqAnswerToPlainText } from "@/components/shared/landing-data"
import { FAQS } from "@/components/shared/landing-data"
import { GiftPlanLink, PricingSection } from "@/components/shared/pricing-section"
import { GiftTermsSection } from "@/app/terms/gift-terms-section"
import TermsOfServicePage from "@/app/terms/page"

describe("gift-launch constants", () => {
  afterEach(() => {
    cleanup()
  })

  it("GIFT_PUBLIC is false", () => {
    expect(GIFT_PUBLIC).toBe(false)
  })

  it("GIFT_BUY_URL is correct", () => {
    expect(GIFT_BUY_URL).toBe("https://app.planewx.ai/gift")
  })

  it("GIFT_FAQ has correct question and answer", () => {
    expect(GIFT_FAQ.q).toBe("Can I give PlaneWX as a gift?")
  })

  it("faqAnswerToPlainText GIFT_FAQ contains required text", () => {
    const plainText = faqAnswerToPlainText(GIFT_FAQ.a)
    expect(plainText).toContain("within 30 days")
    expect(plainText).toContain("hasn't been redeemed")
    expect(plainText).toContain("never expire")
  })

  it("GIFT_FAQ answer has a link segment to GIFT_BUY_URL", () => {
    const answer = GIFT_FAQ.a
    if (Array.isArray(answer)) {
      const flat = answer.flat()
      const hrefSegment = flat.find((s) => typeof s !== "string" && s.href === GIFT_BUY_URL)
      expect(hrefSegment).toBeDefined()
    } else {
      throw new Error("Expected GIFT_FAQ.a to be an array")
    }
  })

  it("refund window is the app's 30-day D4 window and drives the FAQ and Terms lines", () => {
    expect(GIFT_REFUND_WINDOW_DAYS).toBe(30)
    expect(faqAnswerToPlainText(GIFT_FAQ.a)).toContain(`within ${GIFT_REFUND_WINDOW_DAYS} days of purchase`)
    expect(GIFT_TERMS_ITEMS.some((t) => t.includes(`within ${GIFT_REFUND_WINDOW_DAYS} days of purchase`))).toBe(true)
  })

  it("new pilots start with the 14-day Pro Plus trial before the gifted year (matches the app redeem)", () => {
    expect(faqAnswerToPlainText(GIFT_FAQ.a)).toContain(
      "starts with the 14-day Pro Plus trial, and the gifted year begins when the trial ends"
    )
    expect(GIFT_TERMS_ITEMS[1]).toContain(
      "starts with the 14-day Pro Plus trial, and the gifted year begins when the trial ends"
    )
    const all = [faqAnswerToPlainText(GIFT_FAQ.a), ...GIFT_TERMS_ITEMS].join(" ")
    expect(all).not.toMatch(/\bgift year\b/)
    expect(all).not.toContain("gifted plan when the code is redeemed")
    expect(all).not.toContain("gets the gifted plan for a year")
  })

  it("Terms send pilots with a comp or other existing plan to support", () => {
    expect(GIFT_TERMS_ITEMS).toContain(
      "If your account already has a plan from PlaneWX through a comp or another route, contact support and we'll help with your gift."
    )
  })

  it("withGiftFaq with isPublic=false returns base unchanged", () => {
    const base = [{ q: "q1", a: "a1" }]
    const result = withGiftFaq(base, { q: "q2", a: "a2" }, false)
    expect(result).toHaveLength(1)
    expect(result[0].q).toBe("q1")
  })

  it("withGiftFaq with isPublic=true appends gift", () => {
    const base = [{ q: "q1", a: "a1" }]
    const result = withGiftFaq(base, { q: "q2", a: "a2" }, true)
    expect(result).toHaveLength(2)
    expect(result[0].q).toBe("q1")
    expect(result[1].q).toBe("q2")
  })
})

describe("FAQS when GIFT_PUBLIC is false", () => {
  afterEach(() => {
    cleanup()
  })

  it("FAQS contains no gift question", () => {
    const giftQuestions = FAQS.filter((faq) => /gift/i.test(faq.q))
    expect(giftQuestions).toHaveLength(0)
  })

  it("FAQS length equals withGiftFaq(FAQS, GIFT_FAQ, false).length", () => {
    const baseLength = FAQS.length
    const wrapped = withGiftFaq(FAQS, GIFT_FAQ, false)
    expect(wrapped).toHaveLength(baseLength)
  })
})

describe("FAQS when GIFT_PUBLIC is true", () => {
  it("withGiftFaq(base, GIFT_FAQ, true) appends GIFT_FAQ last", () => {
    const base = [{ q: "q1", a: "a1" }]
    const result = withGiftFaq(base, GIFT_FAQ, true)
    expect(result).toHaveLength(base.length + 1)
    expect(result[result.length - 1].q).toBe(GIFT_FAQ.q)
  })
})

describe("GiftPlanLink", () => {
  afterEach(() => {
    cleanup()
  })

  it("does not render when show is false (default)", () => {
    const { container } = render(<GiftPlanLink />)
    expect(container.innerHTML).toBe("")
  })

  it("renders link when show is true", () => {
    render(<GiftPlanLink show />)
    const link = screen.getByRole("link", { name: GIFT_PRICING_LINK_LABEL })
    expect(link).toBeTruthy()
    expect(link.getAttribute("href")).toBe(GIFT_BUY_URL)
    expect(link.className).toContain("text-amber-300")
    expect(link.className).toContain("underline")
  })
})

describe("GiftTermsSection", () => {
  afterEach(() => {
    cleanup()
  })

  it("does not render when show is false (default)", () => {
    const { container } = render(<GiftTermsSection />)
    expect(container.innerHTML).toBe("")
  })

  it("renders heading and items when show is true", () => {
    render(<GiftTermsSection show />)
    const heading = screen.getByText("4a. Gifts")
    expect(heading).toBeTruthy()
    expect(screen.getByText(/within 30 days/i)).toBeTruthy()
  })

  it("renders all GIFT_TERMS_ITEMS", () => {
    render(<GiftTermsSection show />)
    for (const item of GIFT_TERMS_ITEMS) {
      expect(screen.getByText(item)).toBeTruthy()
    }
  })
})

describe("GIFT_TERMS_ITEMS safety checks", () => {
  it("contains no em dash (U+2014)", () => {
    for (const item of GIFT_TERMS_ITEMS) {
      expect(item).not.toContain("—")
    }
  })

  it("contains no arrow (U+2192 or ->)", () => {
    for (const item of GIFT_TERMS_ITEMS) {
      expect(item).not.toContain("→")
      expect(item).not.toContain("->")
    }
  })

  it("contains no Blue skies or chips", () => {
    for (const item of GIFT_TERMS_ITEMS) {
      expect(item.toLowerCase()).not.toContain("blue skies")
      expect(item.toLowerCase()).not.toContain("chips")
    }
  })
})

describe("GIFT_FAQ and GIFT_PRICING_LINK_LABEL safety checks", () => {
  it("GIFT_FAQ.a contains no em dash, arrow, Blue skies, or chips", () => {
    const plainText = faqAnswerToPlainText(GIFT_FAQ.a)
    expect(plainText).not.toContain("—")
    expect(plainText).not.toContain("→")
    expect(plainText).not.toContain("->")
    expect(plainText.toLowerCase()).not.toContain("blue skies")
    expect(plainText.toLowerCase()).not.toContain("chips")
  })

  it("GIFT_PRICING_LINK_LABEL contains no em dash, arrow, Blue skies, or chips", () => {
    expect(GIFT_PRICING_LINK_LABEL).not.toContain("—")
    expect(GIFT_PRICING_LINK_LABEL).not.toContain("→")
    expect(GIFT_PRICING_LINK_LABEL).not.toContain("->")
    expect(GIFT_PRICING_LINK_LABEL.toLowerCase()).not.toContain("blue skies")
    expect(GIFT_PRICING_LINK_LABEL.toLowerCase()).not.toContain("chips")
  })
})

describe("PricingSection when GIFT_PUBLIC is false", () => {
  afterEach(() => {
    cleanup()
  })

  it.each(["a", "e", "f", "default"])("variant %s shows no gift text or link", (variant) => {
    const { container } = render(<PricingSection variant={variant} />)
    expect(container.textContent ?? "").not.toMatch(/gift/i)
    expect(container.querySelector(`a[href="${GIFT_BUY_URL}"]`)).toBeNull()
  })
})

describe("Terms page when GIFT_PUBLIC is false", () => {
  afterEach(() => {
    cleanup()
  })

  it("has no Gifts section", () => {
    const { container } = render(<TermsOfServicePage />)
    expect(container.textContent ?? "").not.toMatch(/gift/i)
  })
})
