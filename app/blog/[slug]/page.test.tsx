import { beforeEach, describe, expect, it, vi } from "vitest"

const { notFound, connection, getSoroArticleBySlug, getSoroArticleContent, getSoroArticles } = vi.hoisted(
  () => ({
    notFound: vi.fn(() => {
      throw new Error("NEXT_NOT_FOUND")
    }),
    connection: vi.fn(async () => {}),
    getSoroArticleBySlug: vi.fn(),
    getSoroArticleContent: vi.fn(),
    getSoroArticles: vi.fn(),
  })
)

vi.mock("next/navigation", () => ({ notFound }))
vi.mock("next/server", () => ({ connection }))
vi.mock("next/image", () => ({ default: () => null }))
vi.mock("next/link", () => ({ default: () => null }))
vi.mock("@/lib/soro", () => ({
  getSoroArticleBySlug,
  getSoroArticleContent,
  getSoroArticles,
}))

import BlogPostPage, { generateStaticParams } from "./page"

const props = (slug: string) => ({ params: Promise.resolve({ slug }) })

beforeEach(() => {
  vi.clearAllMocks()
})

describe("/blog/[slug] page", () => {
  it("calls notFound() on a confirmed miss, without connection() (that 500s an ISR page)", async () => {
    getSoroArticleBySlug.mockResolvedValue(null)
    await expect(BlogPostPage(props("bogus"))).rejects.toThrow("NEXT_NOT_FOUND")
    expect(notFound).toHaveBeenCalledTimes(1)
    expect(connection).not.toHaveBeenCalled()
  })

  it("rethrows an upstream failure so ISR keeps the stale page, and does not 404", async () => {
    getSoroArticleBySlug.mockRejectedValue(new Error("soro down"))
    await expect(BlogPostPage(props("alpha"))).rejects.toThrow("soro down")
    expect(notFound).not.toHaveBeenCalled()
    expect(connection).not.toHaveBeenCalled()
  })

  it("renders from the per-slug body without a second content fetch", async () => {
    getSoroArticleBySlug.mockResolvedValue({
      id: "1",
      slug: "alpha",
      title: "Alpha",
      excerpt: "x",
      date: "d",
      isoDate: "2026-11-01",
      image: "",
      content: "<p>inline body</p>",
    })
    await BlogPostPage(props("alpha"))
    expect(getSoroArticleContent).not.toHaveBeenCalled()
  })

  it("falls back to the content endpoint when the per-slug payload has no body", async () => {
    getSoroArticleBySlug.mockResolvedValue({
      id: "1",
      slug: "alpha",
      title: "Alpha",
      excerpt: "x",
      date: "d",
      isoDate: "2026-11-01",
      image: "",
      content: null,
    })
    getSoroArticleContent.mockResolvedValue("<p>fetched</p>")
    await BlogPostPage(props("alpha"))
    expect(getSoroArticleContent).toHaveBeenCalledWith("1")
  })

  it("generateStaticParams returns [] instead of failing the build when Soro is down", async () => {
    getSoroArticles.mockRejectedValue(new Error("soro down"))
    const spy = vi.spyOn(console, "error").mockImplementation(() => {})
    await expect(generateStaticParams()).resolves.toEqual([])
    spy.mockRestore()
  })

  it("generateStaticParams lists every slug when Soro is up", async () => {
    getSoroArticles.mockResolvedValue([{ slug: "a" }, { slug: "b" }])
    await expect(generateStaticParams()).resolves.toEqual([{ slug: "a" }, { slug: "b" }])
  })
})
