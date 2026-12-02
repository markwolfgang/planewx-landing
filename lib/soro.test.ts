import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import {
  SoroUpstreamError,
  getSoroArticleBySlug,
  getSoroArticleContent,
  getSoroArticles,
} from "./soro"

type Article = {
  id: string
  title: string
  slug: string
  excerpt: string
  date: string
  isoDate: string
  image: string
}

function article(slug: string): Article {
  return {
    id: `id-${slug}`,
    title: `Title ${slug}`,
    slug,
    excerpt: `Excerpt ${slug}`,
    date: "Nov 1, 2026",
    isoDate: "2026-11-01",
    image: `https://example.test/${slug}.webp`,
  }
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  })
}

/** Page fixtures shaped like Soro's /articles?page=N payload. */
const PAGES: Record<number, Article[]> = {
  1: [article("alpha"), article("bravo")],
  2: [article("charlie"), article("bravo")], // bravo repeats across pages
  3: [article("delta")],
}

type Handler = (url: URL, init?: RequestInit) => Response | Promise<Response>

let calls: Array<{ url: URL; init?: RequestInit }>

function installFetch(handler: Handler) {
  calls = []
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
      const url = new URL(typeof input === "string" ? input : input instanceof URL ? input.href : input.url)
      calls.push({ url, init })
      return handler(url, init)
    })
  )
}

function pagedHandler(): Handler {
  return (url) => {
    const list = url.pathname.match(/\/articles$/)
    if (list) {
      const page = Number(url.searchParams.get("page") ?? "1")
      const articles = PAGES[page]
      if (!articles) return json({ error: "Not found" }, 404)
      return json({ articles, page, totalPages: 3 })
    }
    const one = url.pathname.match(/\/articles\/([^/]+)$/)
    if (one) {
      const slug = decodeURIComponent(one[1])
      const found = Object.values(PAGES).flat().find((a) => a.slug === slug)
      if (!found) return json({ error: "Not found" }, 404)
      return json({ ...found, content: `<p>Body of ${slug}</p>` })
    }
    return new Response("unexpected", { status: 500 })
  }
}

beforeEach(() => {
  vi.restoreAllMocks()
})
afterEach(() => {
  vi.unstubAllGlobals()
})

describe("getSoroArticles", () => {
  it("reads every page of the paged API and dedupes slugs, keeping first-seen order", async () => {
    installFetch(pagedHandler())
    const articles = await getSoroArticles()
    expect(articles.map((a) => a.slug)).toEqual(["alpha", "bravo", "charlie", "delta"])
    const pages = calls
      .filter((c) => c.url.pathname.endsWith("/articles"))
      .map((c) => c.url.searchParams.get("page"))
      .sort()
    expect(pages).toEqual(["1", "2", "3"])
  })

  it("does not depend on the old SORO_ARTICLES embed script", async () => {
    installFetch(pagedHandler())
    await getSoroArticles()
    expect(calls.every((c) => c.url.search !== "?theme=dark")).toBe(true)
  })

  it("throws SoroUpstreamError (not an empty list) when a page returns 5xx", async () => {
    installFetch((url) =>
      url.searchParams.get("page") === "2" ? new Response("bad gateway", { status: 502 }) : pagedHandler()(url)
    )
    await expect(getSoroArticles()).rejects.toBeInstanceOf(SoroUpstreamError)
  })

  it("throws when the payload is not the expected shape", async () => {
    installFetch(() => new Response("<html>maintenance</html>", { status: 200 }))
    await expect(getSoroArticles()).rejects.toBeInstanceOf(SoroUpstreamError)
  })

  it("throws when the network call itself fails", async () => {
    installFetch(() => {
      throw new TypeError("fetch failed")
    })
    await expect(getSoroArticles()).rejects.toBeInstanceOf(SoroUpstreamError)
  })

  it("never asks for cache: no-store", async () => {
    installFetch(pagedHandler())
    await getSoroArticles()
    expect(calls.every((c) => (c.init as RequestInit | undefined)?.cache !== "no-store")).toBe(true)
  })

  it("throws SoroUpstreamError when a 200 list has no articles, so ISR keeps the stale page", async () => {
    installFetch(() => json({ articles: [], page: 1, totalPages: 0 }))
    await expect(getSoroArticles()).rejects.toBeInstanceOf(SoroUpstreamError)
    await expect(getSoroArticles()).rejects.toThrow(/no articles/i)
  })

  it("throws when totalPages exceeds the 100-page cap, without treating a partial list as complete", async () => {
    installFetch((url) => {
      const page = Number(url.searchParams.get("page") ?? "1")
      return json({ articles: [article(`p${page}`)], page, totalPages: 250 })
    })
    const err = await getSoroArticles().then(
      () => {
        throw new Error("expected getSoroArticles to reject")
      },
      (reason: unknown) => reason
    )
    expect(err).toBeInstanceOf(SoroUpstreamError)
    expect((err as Error).message).toMatch(/exceeds the 100-page cap/i)
    const pages = calls.map((c) => Number(c.url.searchParams.get("page")))
    expect(pages).toEqual([1])
  })
})

describe("getSoroArticleBySlug", () => {
  it("returns the article with its body from the per-slug endpoint", async () => {
    installFetch(pagedHandler())
    const a = await getSoroArticleBySlug("charlie")
    expect(a?.slug).toBe("charlie")
    expect(a?.content).toBe("<p>Body of charlie</p>")
    expect(calls).toHaveLength(1)
  })

  it("returns null only on a confirmed 404", async () => {
    installFetch(pagedHandler())
    await expect(getSoroArticleBySlug("no-such-post")).resolves.toBeNull()
  })

  it("throws when the slug endpoint returns HTTP 200 with JSON null, instead of treating it as a 404", async () => {
    installFetch(() => json(null))
    await expect(getSoroArticleBySlug("alpha")).rejects.toBeInstanceOf(SoroUpstreamError)
  })

  it("throws on 5xx instead of reporting a miss", async () => {
    installFetch(() => new Response("oops", { status: 503 }))
    await expect(getSoroArticleBySlug("alpha")).rejects.toBeInstanceOf(SoroUpstreamError)
  })

  it("throws on 429 instead of reporting a miss", async () => {
    installFetch(() => new Response("slow down", { status: 429 }))
    await expect(getSoroArticleBySlug("alpha")).rejects.toBeInstanceOf(SoroUpstreamError)
  })

  it("throws on a 200 with an unexpected body", async () => {
    installFetch(() => json({ ok: true }))
    await expect(getSoroArticleBySlug("alpha")).rejects.toBeInstanceOf(SoroUpstreamError)
  })

  it("throws when fetch rejects", async () => {
    installFetch(() => {
      throw new TypeError("fetch failed")
    })
    await expect(getSoroArticleBySlug("alpha")).rejects.toBeInstanceOf(SoroUpstreamError)
  })

  it("treats unsafe slugs as a miss without calling Soro", async () => {
    installFetch(pagedHandler())
    await expect(getSoroArticleBySlug("..")).resolves.toBeNull()
    await expect(getSoroArticleBySlug("a/b")).resolves.toBeNull()
    await expect(getSoroArticleBySlug("")).resolves.toBeNull()
    expect(calls).toHaveLength(0)
  })

  it("never asks for cache: no-store", async () => {
    installFetch(pagedHandler())
    await getSoroArticleBySlug("alpha")
    await getSoroArticleBySlug("no-such-post")
    expect(calls.every((c) => (c.init as RequestInit | undefined)?.cache !== "no-store")).toBe(true)
  })
})

describe("getSoroArticleContent", () => {
  it("returns the HTML body", async () => {
    installFetch(() => json({ content: "<p>hi</p>" }))
    await expect(getSoroArticleContent("abc")).resolves.toBe("<p>hi</p>")
  })

  it("returns null on a confirmed 404", async () => {
    installFetch(() => json({ error: "Not found" }, 404))
    await expect(getSoroArticleContent("abc")).resolves.toBeNull()
  })

  it("returns null on a valid empty content body", async () => {
    installFetch(() => json({ content: "" }))
    await expect(getSoroArticleContent("abc")).resolves.toBeNull()
  })

  it("throws on a 200 error object with no content, instead of returning null", async () => {
    installFetch(() => json({ error: "maintenance" }))
    await expect(getSoroArticleContent("abc")).rejects.toBeInstanceOf(SoroUpstreamError)
  })

  it("throws on upstream failure so ISR keeps the previous page", async () => {
    installFetch(() => new Response("oops", { status: 500 }))
    await expect(getSoroArticleContent("abc")).rejects.toBeInstanceOf(SoroUpstreamError)
  })
})

/** Assert Soro errors name the path with the <token> placeholder, never a raw embed id.
 *  Failures throw a fixed message so a leak is not printed in the assertion. */
async function expectRedacted(promise: Promise<unknown>) {
  try {
    await promise
  } catch (err) {
    if (!(err instanceof SoroUpstreamError)) {
      throw new Error(`expected SoroUpstreamError, got ${err instanceof Error ? err.name : typeof err}`)
    }
    const msg = err.message
    if (!msg.includes("/api/embed/<token>")) {
      throw new Error("SoroUpstreamError is missing the redacted /api/embed/<token> path")
    }
    if (/\/api\/embed\/(?!<token>)[^/\s?]+/.test(msg)) {
      throw new Error("SoroUpstreamError included a raw embed path segment instead of <token>")
    }
    return
  }
  throw new Error("expected SoroUpstreamError to be thrown")
}

describe("SoroUpstreamError redaction", () => {
  it("redacts the embed token in list, slug, and content errors", async () => {
    installFetch(() => new Response("oops", { status: 503 }))
    await expectRedacted(getSoroArticles())
    await expectRedacted(getSoroArticleBySlug("alpha"))
    await expectRedacted(getSoroArticleContent("abc"))

    installFetch(() => {
      throw new TypeError("fetch failed")
    })
    await expectRedacted(getSoroArticles())
    await expectRedacted(getSoroArticleBySlug("alpha"))

    installFetch(() => new Response("<html>nope</html>", { status: 200 }))
    await expectRedacted(getSoroArticles())
    await expectRedacted(getSoroArticleBySlug("alpha"))
  })
})
