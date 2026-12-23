const SORO_TOKEN = '732fc303-3b9b-4f2b-a629-ca12722565ce'
const SORO_API_BASE = 'https://app.trysoro.com'

/** Data-cache tags for on-demand revalidation (see app/api/revalidate/route.ts). */
export const SORO_ARTICLES_TAG = 'soro-articles'
export const SORO_ARTICLE_CONTENT_TAG = 'soro-article-content'

export interface SoroArticle {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string | null
  date: string
  isoDate: string
  image: string
}

/**
 * Raised when Soro cannot be reached or answers with something we do not
 * understand (network error, non-2xx other than a 404 on a single slug, bad
 * JSON, unexpected shape). Callers must let it propagate: inside ISR, a thrown
 * render keeps serving the previous good page, whereas a swallowed failure gets
 * cached as "no articles" or a 404 for the whole revalidate window.
 */
export class SoroUpstreamError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options)
    this.name = 'SoroUpstreamError'
  }
}

/** Upper bound on list pages, a guard against a bad totalPages value. */
const MAX_LIST_PAGES = 100

/** Slugs Soro can issue. Anything else cannot exist, so skip the network. */
const SAFE_SLUG = /^[A-Za-z0-9][A-Za-z0-9_-]*$/

function embedUrl(path: string): string {
  return `${SORO_API_BASE}/api/embed/${SORO_TOKEN}${path}`
}

/** Path only, so errors and logs never carry the embed token. */
function describe(path: string): string {
  return `${SORO_API_BASE}/api/embed/<token>${path}`
}

/** Distinct from a JSON `null` body, which is an unexpected 200 payload. */
const HTTP_404 = Symbol('soro-http-404')

async function fetchJson(
  path: string,
  tags: string[],
  { allow404 }: { allow404: boolean }
): Promise<unknown | typeof HTTP_404> {
  let response: Response
  try {
    response = await fetch(embedUrl(path), { next: { revalidate: 3600, tags } })
  } catch (cause) {
    throw new SoroUpstreamError(`Soro request failed: ${describe(path)}`, { cause })
  }
  if (response.status === 404 && allow404) return HTTP_404
  if (!response.ok) {
    throw new SoroUpstreamError(`Soro returned ${response.status}: ${describe(path)}`)
  }
  try {
    return await response.json()
  } catch (cause) {
    throw new SoroUpstreamError(`Soro returned invalid JSON: ${describe(path)}`, { cause })
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function asArticle(value: unknown, path: string): SoroArticle {
  if (
    !isRecord(value) ||
    typeof value.id !== 'string' ||
    typeof value.slug !== 'string' ||
    typeof value.title !== 'string'
  ) {
    throw new SoroUpstreamError(`Soro returned an unexpected article shape: ${describe(path)}`)
  }
  return {
    id: value.id,
    slug: value.slug,
    title: value.title,
    excerpt: typeof value.excerpt === 'string' ? value.excerpt : '',
    content: typeof value.content === 'string' && value.content ? value.content : null,
    date: typeof value.date === 'string' ? value.date : '',
    isoDate: typeof value.isoDate === 'string' ? value.isoDate : '',
    image: typeof value.image === 'string' ? value.image : '',
  }
}

interface SoroListPage {
  articles: SoroArticle[]
  page: number
  totalPages: number
}

async function fetchListPage(page: number): Promise<SoroListPage> {
  const path = `/articles?page=${page}`
  const data = await fetchJson(path, [SORO_ARTICLES_TAG], { allow404: false })
  if (
    !isRecord(data) ||
    !Array.isArray(data.articles) ||
    typeof data.totalPages !== 'number' ||
    !Number.isFinite(data.totalPages)
  ) {
    throw new SoroUpstreamError(`Soro returned an unexpected list shape: ${describe(path)}`)
  }
  return {
    articles: data.articles.map((a) => asArticle(a, path)),
    page,
    totalPages: data.totalPages,
  }
}

/**
 * Fetch every article from Soro's paged list API
 * (GET /api/embed/<token>/articles?page=N), deduped by slug, first-seen wins.
 * Each page is cached for 1 hour and tagged for on-demand purge.
 *
 * Throws SoroUpstreamError on any failure. It never returns a partial list or
 * an empty list for a failure, so an outage cannot be cached as "no posts".
 */
export async function getSoroArticles(): Promise<SoroArticle[]> {
  const first = await fetchListPage(1)
  if (first.totalPages > MAX_LIST_PAGES) {
    throw new SoroUpstreamError(
      `Soro advertised ${first.totalPages} list pages, which exceeds the ${MAX_LIST_PAGES}-page cap`
    )
  }
  const lastPage = first.totalPages
  const rest = await Promise.all(
    Array.from({ length: Math.max(lastPage - 1, 0) }, (_, i) => fetchListPage(i + 2))
  )

  const seen = new Set<string>()
  const articles: SoroArticle[] = []
  for (const page of [first, ...rest]) {
    for (const article of page.articles) {
      if (seen.has(article.slug)) continue
      seen.add(article.slug)
      articles.push(article)
    }
  }
  // A 200 with zero articles is not a healthy catalog (Soro has ~139 posts).
  // Treat it as upstream failure so ISR keeps the last good /blog and sitemap
  // instead of caching an empty list for the revalidate window.
  if (articles.length === 0) {
    throw new SoroUpstreamError('Soro returned no articles')
  }
  return articles
}

/**
 * Resolve a single article (metadata and body) by slug with
 * GET /api/embed/<token>/articles/<slug>.
 *
 * Returns null only for a confirmed miss: a slug Soro cannot issue, or a 404
 * from Soro. Any other failure throws SoroUpstreamError. Never uses
 * cache: 'no-store', which would force an ISR page dynamic at request time.
 */
export async function getSoroArticleBySlug(slug: string): Promise<SoroArticle | null> {
  if (!SAFE_SLUG.test(slug)) return null
  const path = `/articles/${encodeURIComponent(slug)}`
  const data = await fetchJson(path, [SORO_ARTICLES_TAG, SORO_ARTICLE_CONTENT_TAG], {
    allow404: true,
  })
  if (data === HTTP_404) return null
  return asArticle(data, path)
}

/**
 * Fetch full HTML content for a single article by its UUID.
 * Cached for 1 hour, tagged for on-demand purge.
 * Null on a confirmed 404 or an empty body; throws SoroUpstreamError otherwise.
 */
export async function getSoroArticleContent(articleId: string): Promise<string | null> {
  const path = `/article/${encodeURIComponent(articleId)}`
  const data = await fetchJson(
    path,
    [SORO_ARTICLE_CONTENT_TAG, `${SORO_ARTICLE_CONTENT_TAG}:${articleId}`],
    { allow404: true }
  )
  if (data === HTTP_404) return null
  // A valid payload has a content field that is a string or null. An error
  // object, or any other shape, is an upstream failure — not an empty body.
  if (
    !isRecord(data) ||
    !('content' in data) ||
    (data.content !== null && typeof data.content !== 'string')
  ) {
    throw new SoroUpstreamError(`Soro returned an unexpected content shape: ${describe(path)}`)
  }
  return typeof data.content === 'string' && data.content ? data.content : null
}
