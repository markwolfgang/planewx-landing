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

import FlyerMembersPage from "@/app/flyer-members/page"
import { buildFlyerReaderSignupUrl, FLYER_READER_DESCRIPTION } from "@/lib/flyer-members"

const SIGNUP = buildFlyerReaderSignupUrl()

describe("/flyer-members", () => {
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it("shows the reader offer, list prices, and text only partner naming", () => {
    render(<FlyerMembersPage />)

    expect(screen.getByRole("heading", { level: 1, name: "Fly like it's your job." })).toBeTruthy()
    expect(screen.getByTestId("flyer-description").textContent).toBe(FLYER_READER_DESCRIPTION)
    expect(screen.getAllByTestId("flyer-promo-code").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("FLYER20").length).toBeGreaterThan(0)
    expect(screen.getByText("$59.99")).toBeTruthy()
    expect(screen.getByText("$119")).toBeTruthy()
    expect(screen.getByText("$249")).toBeTruthy()
    for (const img of screen.queryAllByRole("img")) {
      expect(img.getAttribute("alt") ?? "").not.toMatch(/piper|cessna|flyer/i)
    }
    expect(screen.getByText("PlaneWX, Piper Flyer and Cessna Flyer")).toBeTruthy()

    const text = screen.getByRole("main").textContent ?? ""
    expect(text.toLowerCase()).not.toMatch(/14-day|trial|credit card/)
    expect(text).not.toMatch(/go\/no-go/i)
    expect(screen.getAllByText("You make the GO / NO-GO call.").length).toBe(1)
    expect(text).toContain("You make the GO / NO-GO call.")
    expect(text).not.toMatch(/[—–]/)
    expect(text).not.toMatch(/\$47\.99|\$95\.20|\$199\.20/)
  })

  it("sends every signup CTA to lp=a and ref=FLYER-MAG", () => {
    render(<FlyerMembersPage />)
    const links = screen.getAllByRole("link").filter((link) => {
      const href = link.getAttribute("href") ?? ""
      return href.includes("/auth/sign-up")
    })
    expect(links.length).toBe(6)
    for (const link of links) {
      expect(link.getAttribute("href")).toBe(SIGNUP)
    }
  })

  it("copies FLYER20 from the code button", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })

    render(<FlyerMembersPage />)
    fireEvent.click(screen.getAllByRole("button", { name: "Copy code FLYER20" })[0])

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith("FLYER20")
    })
    expect(screen.getByRole("button", { name: "Code copied" })).toBeTruthy()
    expect(screen.getByText("Copied")).toBeTruthy()
    const regions = screen.getAllByTestId("flyer-promo-copy-status")
    expect(regions[0].getAttribute("role")).toBe("status")
    expect(regions[0].getAttribute("aria-live")).toBe("polite")
    expect(regions[0].textContent).toBe("Code copied")
    for (const region of regions.slice(1)) {
      expect(region.getAttribute("role")).toBe("status")
      expect(region.getAttribute("aria-live")).toBe("polite")
      expect(region.textContent).toBe("")
    }
  })

  it("tells the visitor to copy FLYER20 when the clipboard write fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"))
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })

    render(<FlyerMembersPage />)
    fireEvent.click(screen.getAllByRole("button", { name: "Copy code FLYER20" })[0])

    await waitFor(() => {
      expect(screen.getAllByTestId("flyer-promo-copy-status")[0].textContent).toBe(
        "Couldn't copy. Select FLYER20 and copy it by hand.",
      )
    })
    const region = screen.getAllByTestId("flyer-promo-copy-status")[0]
    expect(region.getAttribute("role")).toBe("status")
    expect(region.getAttribute("aria-live")).toBe("polite")
    expect(screen.queryByRole("button", { name: "Code copied" })).toBeNull()
    expect(screen.getByRole("button", { name: "Could not copy code FLYER20" })).toBeTruthy()
  })

  it("shows the copy failure message when the clipboard API is missing", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: undefined,
    })

    render(<FlyerMembersPage />)
    fireEvent.click(screen.getAllByRole("button", { name: "Copy code FLYER20" })[0])

    await waitFor(() => {
      expect(screen.getAllByTestId("flyer-promo-copy-status")[0].textContent).toBe(
        "Couldn't copy. Select FLYER20 and copy it by hand.",
      )
    })
    expect(screen.queryByRole("button", { name: "Code copied" })).toBeNull()
  })
})
