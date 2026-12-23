import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { RelatedWeatherGuides } from "@/components/related-weather-guides"
import {
  getSoroArticles,
  getSoroArticleBySlug,
  getSoroArticleContent,
} from "@/lib/soro"
import { BLOG_APPENDS, BLOG_META_OVERRIDES, BLOG_OVERRIDES } from "@/lib/blog-overrides"

export const revalidate = 3600
/** Allow new Soro slugs that were not in generateStaticParams at build time. */
export const dynamicParams = true

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  try {
    const articles = await getSoroArticles()
    return articles.map((a) => ({ slug: a.slug }))
  } catch (error) {
    // Soro unreachable at build time: skip prerendering rather than fail the
    // deploy. dynamicParams = true still renders each slug on first request.
    console.error("generateStaticParams: Soro list unavailable", error)
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = await getSoroArticleBySlug(slug)
  if (!article) return {}

  const metaOverride = BLOG_META_OVERRIDES[slug]
  const description = metaOverride?.description ?? article.excerpt

  return {
    title: metaOverride ? { absolute: metaOverride.title } : article.title,
    description,
    alternates: { canonical: `https://www.planewx.ai/blog/${slug}` },
    openGraph: {
      type: "article",
      url: `https://www.planewx.ai/blog/${slug}`,
      title: metaOverride?.title ?? article.title,
      description,
      publishedTime: article.isoDate,
      images: article.image ? [{ url: article.image }] : [],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  // getSoroArticleBySlug returns null only for a confirmed 404 and throws on
  // any upstream failure, so a Soro outage keeps the stale ISR page instead of
  // becoming a cached 404. No connection()/no-store here: those are dynamic
  // APIs and make an ISR page throw DYNAMIC_SERVER_USAGE (500).
  const article = await getSoroArticleBySlug(slug)
  if (!article) notFound()

  const override = BLOG_OVERRIDES[slug]
  const baseContent =
    override?.html ?? article.content ?? (await getSoroArticleContent(article.id))
  const append = BLOG_APPENDS[slug]
  const content = baseContent && append ? `${baseContent}\n${append}` : baseContent

  return (
    <div className="min-h-screen bg-[#0a0f1a] text-white">
      {/* Nav */}
      <header className="border-b border-white/10 px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link
            href="/blog"
            className="flex items-center gap-2 text-sm text-sky-400 hover:text-sky-300 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            All articles
          </Link>
          <Link href="/" className="text-xs uppercase tracking-widest text-white/40 hover:text-white/60 transition-colors">
            planewx.ai
          </Link>
        </div>
      </header>

      <article
        className="mx-auto max-w-3xl px-6 py-12 pb-24"
        itemScope
        itemType="https://schema.org/BlogPosting"
      >
        {/* Hero image */}
        {article.image && (
          <div className="relative mb-8 h-64 w-full overflow-hidden rounded-xl sm:h-80">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              itemProp="image"
            />
          </div>
        )}

        {/* Header */}
        <header className="mb-8">
          <h1
            className="mb-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
            itemProp="headline"
          >
            {article.title}
          </h1>
          <time
            dateTime={article.isoDate}
            className="text-sm text-white/40"
            itemProp="datePublished"
          >
            {article.date}
          </time>
        </header>

        {/* Body */}
        {content ? (
          <div
            className="prose prose-invert prose-sky max-w-none prose-headings:font-bold prose-a:text-sky-400 prose-a:no-underline hover:prose-a:underline"
            itemProp="articleBody"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <p className="text-white/50">Content could not be loaded. Please try again later.</p>
        )}

        <RelatedWeatherGuides
          slug={slug}
          title={article.title}
          excerpt={article.excerpt}
        />

        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: article.title,
              description: article.excerpt,
              datePublished: article.isoDate,
              dateModified: override?.dateModified,
              image: article.image || undefined,
              url: `https://www.planewx.ai/blog/${slug}`,
              publisher: {
                "@type": "Organization",
                name: "PlaneWX",
                url: "https://www.planewx.ai",
              },
            }),
          }}
        />
        {override?.faqJsonLd ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(override.faqJsonLd) }}
          />
        ) : null}
      </article>
    </div>
  )
}
