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

import EjopaMembersPage from "@/app/ejopa/page"
import {
  buildEjopaLoginUrl,
  buildEjopaSignupUrl,
  EJOPA_DESCRIPTION,
  EJOPA_WELCOME,
} from "@/lib/ejopa"

const SIGNUP = buildEjopaSignupUrl()
const LOGIN = buildEjopaLoginUrl()

describe("/ejopa", () => {
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it("shows the member offer, list prices, welcome banner, and text only partner naming", () => {
    render(<EjopaMembersPage />)

    expect(screen.getByTestId("ejopa-welcome-banner").textContent).toContain(EJOPA_WELCOME)
    expect(screen.getByRole("heading", { level: 1, name: "Fly like it's your job." })).toBeTruthy()
    expect(screen.getByTestId("ejopa-description").textContent).toBe(EJOPA_DESCRIPTION)
    expect(screen.getAllByTestId("ejopa-promo-code").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("EJOPA20").length).toBeGreaterThan(0)
    expect(screen.getByText("$59.99")).toBeTruthy()
    expect(screen.getByText("$119")).toBeTruthy()
    expect(screen.getByText("$249")).toBeTruthy()
    expect(screen.getByText("$7.99")).toBeTruthy()
    expect(screen.getByText("$14.99")).toBeTruthy()
    expect(screen.getByText("$29.99")).toBeTruthy()
    for (const img of screen.queryAllByRole("img")) {
      expect(img.getAttribute("alt") ?? "").not.toMatch(/ejopa|eclipse/i)
    }
    expect(screen.getByText("PlaneWX and EJOPA")).toBeTruthy()
    expect(screen.getByText("Eclipse Jet Owners and Pilots Association")).toBeTruthy()
    expect(screen.getByText("Go to planewx.ai/ejopa")).toBeTruthy()
    expect(screen.getByText("Sign up or log in")).toBeTruthy()
    expect(screen.getByText("Enter EJOPA20 at checkout")).toBeTruthy()

    const text = screen.getByRole("main").textContent ?? ""
    expect(text.toLowerCase()).not.toMatch(/14-day|trial|credit card/)
    expect(text).not.toMatch(/go\/no-go/i)
    expect(screen.getAllByText("You make the GO / NO-GO call.").length).toBe(1)
    expect(text).toContain("You make the GO / NO-GO call.")
    expect(text).not.toMatch(/[—–]/)
    expect(text).not.toMatch(/\$47\.99|\$95\.20|\$199\.20|\$6\.39|\$11\.99|\$23\.99/)
    expect(text).toContain("all year round")
    expect(text).toContain("any PlaneWX plan")
  })

  it("sends every signup CTA to lp=a and ref=EJOPA", () => {
    render(<EjopaMembersPage />)
    const links = screen.getAllByRole("link").filter((link) => {
      const href = link.getAttribute("href") ?? ""
      return href.includes("/auth/sign-up")
    })
    expect(links.length).toBe(10)
    for (const link of links) {
      expect(link.getAttribute("href")).toBe(SIGNUP)
    }
  })

  it("sends every login CTA to lp=a and ref=EJOPA", () => {
    render(<EjopaMembersPage />)
    const links = screen.getAllByRole("link").filter((link) => {
      const href = link.getAttribute("href") ?? ""
      return href.includes("/auth/login")
    })
    expect(links.length).toBe(2)
    for (const link of links) {
      expect(link.getAttribute("href")).toBe(LOGIN)
    }
  })

  it("copies EJOPA20 from the code button", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })

    render(<EjopaMembersPage />)
    fireEvent.click(screen.getAllByRole("button", { name: "Copy code EJOPA20" })[0])

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith("EJOPA20")
    })
    expect(screen.getByRole("button", { name: "Code copied" })).toBeTruthy()
    expect(screen.getByText("Copied")).toBeTruthy()
    const regions = screen.getAllByTestId("ejopa-promo-copy-status")
    expect(regions[0].getAttribute("role")).toBe("status")
    expect(regions[0].getAttribute("aria-live")).toBe("polite")
    expect(regions[0].textContent).toBe("Code copied")
    for (const region of regions.slice(1)) {
      expect(region.getAttribute("role")).toBe("status")
      expect(region.getAttribute("aria-live")).toBe("polite")
      expect(region.textContent).toBe("")
    }
  })

  it("tells the visitor to copy EJOPA20 when the clipboard write fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"))
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })

    render(<EjopaMembersPage />)
    fireEvent.click(screen.getAllByRole("button", { name: "Copy code EJOPA20" })[0])

    await waitFor(() => {
      expect(screen.getAllByTestId("ejopa-promo-copy-status")[0].textContent).toBe(
        "Couldn't copy. Select EJOPA20 and copy it by hand.",
      )
    })
    const region = screen.getAllByTestId("ejopa-promo-copy-status")[0]
    expect(region.getAttribute("role")).toBe("status")
    expect(region.getAttribute("aria-live")).toBe("polite")
    expect(screen.queryByRole("button", { name: "Code copied" })).toBeNull()
    expect(screen.getByRole("button", { name: "Could not copy code EJOPA20" })).toBeTruthy()
  })

  it("shows the copy failure message when the clipboard API is missing", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: undefined,
    })

    render(<EjopaMembersPage />)
    fireEvent.click(screen.getAllByRole("button", { name: "Copy code EJOPA20" })[0])

    await waitFor(() => {
      expect(screen.getAllByTestId("ejopa-promo-copy-status")[0].textContent).toBe(
        "Couldn't copy. Select EJOPA20 and copy it by hand.",
      )
    })
    expect(screen.queryByRole("button", { name: "Code copied" })).toBeNull()
  })
})
