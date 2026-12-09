/**
 * @vitest-environment jsdom
 */
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { EaaMembersLanding } from "@/components/eaa-members-landing"
import { EAA_PRODUCT_DESCRIPTION } from "@/lib/eaa-members"

vi.mock("next/image", () => ({
  default: ({ alt }: { alt?: string }) => <span role="img" aria-label={alt ?? ""} />,
}))

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string
    children: React.ReactNode
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}))

describe("EAA member landing", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ ok: true, json: async () => ({}) })),
    )
    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    })
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it("shows the offer, the code, and signup links that always carry ref=EAA", async () => {
    const { container } = render(<EaaMembersLanding />)
    const text = container.textContent ?? ""

    expect(text).toContain(EAA_PRODUCT_DESCRIPTION)
    expect(text).toContain(
      "EAA members get 20% off their first year of any annual PlaneWX plan with code EAA20.",
    )
    expect(text).toContain(
      "For new paid subscribers, including members on the free plan who upgrade.",
    )
    expect(text).toContain("$95.20")
    expect(text).toContain("$199.20")
    expect(text).toContain("$47.99")
    expect(screen.getAllByText("EAA20").length).toBeGreaterThan(0)

    expect(text).not.toMatch(/14-day trial/i)
    expect(text).not.toMatch(/14 day trial/i)
    expect(text).not.toMatch(/no credit card/i)
    expect(text).not.toContain("—")
    expect(text).not.toContain("–")
    expect(text).not.toMatch(/ - /)

    const appLinks = [...container.querySelectorAll('a[href*="app.planewx.ai"]')].map(
      (link) => link.getAttribute("href") ?? "",
    )
    const signupLinks = appLinks.filter((href) => href.includes("/auth/sign-up"))
    const loginLinks = appLinks.filter((href) => href.startsWith("https://app.planewx.ai?"))
    expect(signupLinks.length).toBeGreaterThan(0)
    expect(loginLinks.length).toBeGreaterThan(0)
    for (const href of signupLinks) {
      expect(href).toBe("https://app.planewx.ai/auth/sign-up?lp=a&ref=EAA")
    }
    for (const href of loginLinks) {
      expect(href).toBe("https://app.planewx.ai?lp=a&ref=EAA")
    }

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(
        "/api/campaign-visit",
        expect.objectContaining({
          method: "POST",
          body: JSON.stringify({ code: "EAA", lp: "a" }),
        }),
      )
    })

    fireEvent.click(screen.getAllByRole("button", { name: "Copy" })[0])
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("EAA20")
    expect(await screen.findAllByRole("button", { name: "Copied" })).toHaveLength(1)
  })

  it("copies the code when the clipboard API denies the write", async () => {
    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
    })
    const exec = vi.fn().mockReturnValue(true)
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      value: exec,
    })

    render(<EaaMembersLanding />)
    fireEvent.click(screen.getAllByRole("button", { name: "Copy" })[0])

    expect(await screen.findAllByRole("button", { name: "Copied" })).toHaveLength(1)
    expect(exec).toHaveBeenCalledWith("copy")
  })
})
