
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

const refresh = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh }),
}))

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

import ErrorBoundary from "./error"

afterEach(() => {
  cleanup()
  refresh.mockClear()
})

describe("app/error.tsx", () => {
  it("refreshes server content and then resets the boundary on Try again", async () => {
    const reset = vi.fn()
    render(<ErrorBoundary error={Object.assign(new Error("boom"), { digest: "x" })} reset={reset} />)
    fireEvent.click(screen.getByRole("button", { name: /try again/i }))
    expect(refresh).toHaveBeenCalledTimes(1)
    expect(reset).toHaveBeenCalledTimes(1)
    expect(refresh.mock.invocationCallOrder[0]).toBeLessThan(reset.mock.invocationCallOrder[0])
  })
})
