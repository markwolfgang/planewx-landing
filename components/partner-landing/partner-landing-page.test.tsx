/**
 * @vitest-environment jsdom
 */
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const { fill: _fill, priority: _priority, preload: _preload, ...rest } = props
    return <img {...(rest as React.ImgHTMLAttributes<HTMLImageElement>)} />
  },
}))

import { PartnerLandingPage } from "@/components/partner-landing/partner-landing-page"
import {
  PARTNER_LANDINGS,
  buildPartnerLoginUrl,
  buildPartnerSignupUrl,
} from "@/lib/partner-landings"

describe("dedicated partner landing pages", () => {
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it.each(PARTNER_LANDINGS)("renders $path with the static banner and list prices", (partner) => {
    render(<PartnerLandingPage partner={partner} />)

    expect(screen.getByTestId("partner-welcome-banner").textContent).toContain(partner.banner)
    expect(screen.getByRole("heading", { level: 1, name: "Fly like it's your job." })).toBeTruthy()
    expect(screen.getByText("$59.99")).toBeTruthy()
    expect(screen.getByText("$119")).toBeTruthy()
    expect(screen.getByText("$249")).toBeTruthy()
    expect(screen.getByText(partner.cobrandLine)).toBeTruthy()

    const text = screen.getByRole("main").textContent ?? ""
    expect(text.toLowerCase()).not.toMatch(/14-day|trial|credit card/)
    expect(text).not.toMatch(/[—–]/)
    expect(text).not.toMatch(/\$47\.99|\$95\.20|\$199\.20/)
    expect(screen.getAllByText("You make the GO / NO-GO call.").length).toBe(1)

    if (partner.promoCode) {
      expect(screen.getAllByText(partner.promoCode).length).toBeGreaterThan(0)
      expect(screen.getAllByTestId("partner-promo-code").length).toBeGreaterThanOrEqual(1)
      expect(text).toContain("Enter " + partner.promoCode + " at checkout")
    } else {
      expect(screen.queryByTestId("partner-promo-code")).toBeNull()
    }

    if (partner.offerKind === "eligiblePlans") {
      expect(text.toLowerCase()).not.toMatch(/any planewx plan|any annual plan/)
      expect(text).toContain("four eligible")
      expect(text).toContain("$50 or more")
    }

    if (partner.slug === "tbmopa") {
      expect(text).toContain("any PlaneWX plan")
      expect(text).toContain("No minimum")
      expect(text).toContain("No expiry")
      expect(text).not.toMatch(/convention/i)
      expect(screen.getByText("$7.99")).toBeTruthy()
      expect(screen.getByText("$14.99")).toBeTruthy()
      expect(screen.getByText("$29.99")).toBeTruthy()
    }
  })

  it.each(PARTNER_LANDINGS)("sends every signup and login CTA on $path with the partner ref", (partner) => {
    render(<PartnerLandingPage partner={partner} />)
    const signup = buildPartnerSignupUrl(partner.campaignRef)
    const login = buildPartnerLoginUrl(partner.campaignRef)

    const signupLinks = screen.getAllByRole("link").filter((link) => {
      const href = link.getAttribute("href") ?? ""
      return href.includes("/auth/sign-up")
    })
    const loginLinks = screen.getAllByRole("link").filter((link) => {
      const href = link.getAttribute("href") ?? ""
      return href.includes("/auth/login")
    })

    expect(signupLinks.length).toBeGreaterThanOrEqual(6)
    expect(loginLinks.length).toBeGreaterThanOrEqual(2)
    for (const link of signupLinks) {
      expect(link.getAttribute("href")).toBe(signup)
    }
    for (const link of loginLinks) {
      expect(link.getAttribute("href")).toBe(login)
    }
  })

  it("copies TBMOPA26M from the code button", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })

    const partner = PARTNER_LANDINGS.find((item) => item.slug === "tbmopa")!
    render(<PartnerLandingPage partner={partner} />)
    fireEvent.click(screen.getAllByRole("button", { name: "Copy code TBMOPA26M" })[0])

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith("TBMOPA26M")
    })
    expect(screen.getByRole("button", { name: "Code copied" })).toBeTruthy()
    expect(screen.getByText("Copied")).toBeTruthy()
  })

  it("tells the visitor to copy ADM20 when the clipboard write fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"))
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })

    const partner = PARTNER_LANDINGS.find((item) => item.slug === "dtsb")!
    render(<PartnerLandingPage partner={partner} />)
    fireEvent.click(screen.getAllByRole("button", { name: "Copy code ADM20" })[0])

    await waitFor(() => {
      expect(screen.getAllByTestId("partner-promo-copy-status")[0].textContent).toBe(
        "Couldn't copy. Select ADM20 and copy it by hand.",
      )
    })
  })
})
