import { describe, expect, it } from "vitest"
import nextConfig from "../next.config.mjs"

describe("gift redirects to the app domain", () => {
  it("sends /gift and its subpaths to https://planewx.ai permanently", async () => {
    expect(nextConfig.redirects).toBeTypeOf("function")
    const redirects = await nextConfig.redirects!()
    const bySource = Object.fromEntries(redirects.map((r) => [r.source, r]))
    expect(bySource["/gift"]).toMatchObject({ destination: "https://planewx.ai/gift", permanent: true })
    expect(bySource["/gift/:path*"]).toMatchObject({
      destination: "https://planewx.ai/gift/:path*",
      permanent: true,
    })
  })
})
