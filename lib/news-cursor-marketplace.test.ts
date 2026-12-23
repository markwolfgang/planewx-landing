import { describe, expect, it } from "vitest"
import { NEWS_ITEMS, getNewsItem, getPublishedNewsItems } from "@/app/news/news-data"

const SLUG = "planewx-in-cursor-marketplace"

describe("Cursor Marketplace news post", () => {
  it("is published, on the public list and sitemap helper", () => {
    const item = getNewsItem(SLUG)
    expect(item).toBeDefined()
    expect(item!.draft).toBeFalsy()
    expect(getPublishedNewsItems().some((n) => n.slug === SLUG)).toBe(true)
    const slugs = getPublishedNewsItems().map((n) => n.slug)
    expect(slugs.indexOf(SLUG)).toBeLessThan(slugs.indexOf("charted-obstacles-airport-airspace-facts"))
    expect(NEWS_ITEMS.filter((n) => n.slug === SLUG)).toHaveLength(1)
  })

  it("links the listing and the help page with the verified install command", () => {
    const body = getNewsItem(SLUG)!.body
    expect(body).toContain('href="https://cursor.com/marketplace/cursor/planewx"')
    expect(body).toContain('href="https://app.planewx.ai/help/connect-ai-assistant#cursor"')
    expect(body).toContain("<code>/add-plugin planewx</code>")
    expect(body).not.toContain("Cursor Settings")
    expect(body).toContain("is a Pro Plus Labs feature, and Pro Plus trials include it.")
    expect(body).toContain(
      "sign in to PlaneWX, tick Also allow building briefings if you want scored runs, then choose Allow on the consent screen.",
    )
  })

  it("follows the copy rules", () => {
    const item = getNewsItem(SLUG)!
    const text = `${item.title} ${item.excerpt} ${item.body}`
    expect(text).not.toMatch(/\u2014|&mdash;|\u2192|&rarr;|->/)
    expect(text).not.toMatch(/enterprise/i)
    expect(text).not.toMatch(/approve/i)
    expect(text).not.toMatch(/blue skies/i)
  })
})
