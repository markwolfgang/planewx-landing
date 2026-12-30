import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, CalendarRange, ClipboardCheck, Plane, RotateCcw } from "lucide-react"
import { EjopaCampaignTracker } from "@/components/ejopa/campaign-tracker"
import { EjopaLoginLink } from "@/components/ejopa/login-link"
import { EjopaPromoCode } from "@/components/ejopa/promo-code"
import { EjopaSignupLink } from "@/components/ejopa/signup-link"
import { EjopaWelcomeBanner } from "@/components/ejopa/welcome-banner"
import { BrandLogo } from "@/components/shared/brand-logo"
import { SiteFooter } from "@/components/shared/site-footer"
import {
  CASUAL_ANNUAL,
  CASUAL_MONTHLY,
  PRO_ANNUAL,
  PRO_MONTHLY,
  PRO_PLUS_ANNUAL,
  PRO_PLUS_MONTHLY,
} from "@/lib/annual-plan-prices"
import {
  EJOPA_CANONICAL_URL,
  EJOPA_DESCRIPTION,
  EJOPA_SIGNUP_LP,
} from "@/lib/ejopa"

const TITLE = "EJOPA members"
const OG_TITLE = "PlaneWX for EJOPA members"

export const metadata: Metadata = {
  title: TITLE,
  description: EJOPA_DESCRIPTION,
  openGraph: {
    title: OG_TITLE,
    description: EJOPA_DESCRIPTION,
    type: "website",
    url: EJOPA_CANONICAL_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: EJOPA_DESCRIPTION,
  },
  alternates: {
    canonical: EJOPA_CANONICAL_URL,
  },
}

const SIGNUP_CLASS =
  "inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-white font-semibold shadow-lg shadow-sky-500/25 transition-all"

const HABITS = [
  {
    icon: CalendarRange,
    title: "Plan weather up to 14 days out",
    body: "See the trip early, before the schedule hardens around a bad day.",
  },
  {
    icon: ClipboardCheck,
    title: "Check your readiness",
    body: "The risk assessment sits next to the briefing, so the call is more than the forecast.",
  },
  {
    icon: RotateCcw,
    title: "Debrief after you land",
    body: "Look back at the decision and build the same professional habit on the next flight.",
  },
] as const

const ANNUAL_CARDS: {
  plan: { name: string; amount: string; per: string }
  detail: string
  className: string
  badge: string | null
}[] = [
  {
    plan: CASUAL_ANNUAL,
    detail: CASUAL_ANNUAL.saveNote,
    className: "border-teal-500/40 bg-teal-950/30",
    badge: null,
  },
  {
    plan: PRO_ANNUAL,
    detail: PRO_ANNUAL.effectiveLine,
    className: "border-amber-500/50 bg-amber-950/30 shadow-lg shadow-amber-500/5",
    badge: "Most popular",
  },
  {
    plan: PRO_PLUS_ANNUAL,
    detail: PRO_PLUS_ANNUAL.effectiveLine,
    className: "border-indigo-500/40 bg-indigo-950/30",
    badge: "Highest tier",
  },
]

const MONTHLY_CARDS: {
  plan: { name: string; amount: string; per: string }
  className: string
}[] = [
  {
    plan: CASUAL_MONTHLY,
    className: "border-teal-500/40 bg-teal-950/30",
  },
  {
    plan: PRO_MONTHLY,
    className: "border-amber-500/50 bg-amber-950/30 shadow-lg shadow-amber-500/5",
  },
  {
    plan: PRO_PLUS_MONTHLY,
    className: "border-indigo-500/40 bg-indigo-950/30",
  },
]

export default function EjopaMembersPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1a] text-white overflow-hidden">
      <EjopaCampaignTracker />
      <EjopaWelcomeBanner />

      <div
        className="fixed inset-0 -z-10"
        style={{
          background: [
            "radial-gradient(ellipse 600px 600px at 20% 0%, rgba(14,165,233,0.12) 0%, transparent 70%)",
            "radial-gradient(ellipse 500px 500px at 85% 100%, rgba(16,185,129,0.08) 0%, transparent 70%)",
            "linear-gradient(135deg, #0a1628 0%, #0d1f3c 50%, #0a0f1a 100%)",
          ].join(", "),
        }}
      />

      <nav className="relative z-10 border-b border-white/5 bg-[#0a0f1a]/80 backdrop-blur-md">
        <div className="container mx-auto max-w-5xl px-4 py-4 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="PlaneWX home">
            <BrandLogo className="h-8 w-auto" priority />
          </Link>
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <EjopaSignupLink
              className={`${SIGNUP_CLASS} px-3 sm:px-5 py-2.5 text-sm whitespace-nowrap`}
            >
              Get 20% off
            </EjopaSignupLink>
          </div>
        </div>
      </nav>

      <main className="container mx-auto max-w-5xl px-4 py-12 sm:py-16 space-y-16 sm:space-y-20">
        <header className="space-y-7 max-w-3xl">
          <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs font-semibold tracking-wide uppercase">
            <Plane className="h-3.5 w-3.5" aria-hidden />
            EJOPA member benefit
          </p>
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Fly like it&apos;s your job.
            </h1>
            <p
              className="text-lg sm:text-xl text-white/70 leading-relaxed"
              data-testid="ejopa-description"
            >
              {EJOPA_DESCRIPTION}
            </p>
            <p className="text-base sm:text-lg font-semibold text-sky-400">
              You make the GO / NO-GO call.
            </p>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
            PlaneWX and EJOPA
          </p>
          <p className="text-sm text-white/55">
            Eclipse Jet Owners and Pilots Association
          </p>

          <section
            className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-5 sm:p-8 space-y-5"
            aria-labelledby="ejopa-offer-heading"
          >
            <h2 id="ejopa-offer-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
              20% off any PlaneWX plan
            </h2>
            <p className="text-white/75 leading-relaxed text-base sm:text-lg">
              EJOPA members get 20% off any PlaneWX plan, all year round, with code{" "}
              <strong className="text-white">EJOPA20</strong>. Sign up or log in, then enter
              the code at checkout.
            </p>
            <EjopaPromoCode prominent />
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <EjopaSignupLink className={`${SIGNUP_CLASS} px-6 py-4 text-base sm:text-lg`}>
                Create your account
              </EjopaSignupLink>
              <EjopaLoginLink className="inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-4 text-sm font-medium text-white/75 hover:border-white/30 hover:text-white transition-colors">
                Log in
              </EjopaLoginLink>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 px-5 py-4 text-sm font-medium text-white/75 hover:border-white/30 hover:text-white transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                See PlaneWX
              </Link>
            </div>
          </section>
        </header>

        <section className="space-y-6" aria-labelledby="habits-heading">
          <h2 id="habits-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
            Professional habits on every flight
          </h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {HABITS.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 space-y-3"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="text-lg font-semibold leading-snug">{title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-6" aria-labelledby="plans-heading" id="plans">
          <div className="space-y-3 max-w-3xl">
            <h2 id="plans-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
              Plans
            </h2>
            <p className="text-white/65 leading-relaxed">
              These are the regular list prices. Code EJOPA20 takes 20% off any plan at
              checkout, all year round.
            </p>
          </div>
          <EjopaPromoCode />

          <h3 className="text-xl font-semibold tracking-tight">Annual plans</h3>
          <ul className="grid gap-5 md:grid-cols-3">
            {ANNUAL_CARDS.map(({ plan, detail, className, badge }) => (
              <li
                key={plan.name}
                className={`relative rounded-2xl border-2 p-6 flex flex-col ${className}`}
              >
                {badge ? (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white text-xs font-bold uppercase tracking-wide whitespace-nowrap">
                    {badge}
                  </span>
                ) : null}
                <h3 className="text-xl font-bold mb-4 mt-1">{plan.name}</h3>
                <p className="mb-1">
                  <span className="text-4xl font-bold">{plan.amount}</span>
                  <span className="text-white/40 ml-1">{plan.per}</span>
                </p>
                <p className="text-xs text-white/45 mb-2">{detail}</p>
                <p className="text-sm text-emerald-300 font-medium mb-5">
                  20% off with EJOPA20
                </p>
                <EjopaSignupLink
                  className={`${SIGNUP_CLASS} mt-auto px-4 py-3 text-sm text-center`}
                >
                  Get this annual plan
                </EjopaSignupLink>
              </li>
            ))}
          </ul>

          <h3 className="text-xl font-semibold tracking-tight">Monthly plans</h3>
          <ul className="grid gap-5 md:grid-cols-3">
            {MONTHLY_CARDS.map(({ plan, className }) => (
              <li
                key={`monthly-${plan.name}`}
                className={`relative rounded-2xl border-2 p-6 flex flex-col ${className}`}
              >
                <h3 className="text-xl font-bold mb-4">{plan.name}</h3>
                <p className="mb-1">
                  <span className="text-4xl font-bold">{plan.amount}</span>
                  <span className="text-white/40 ml-1">{plan.per}</span>
                </p>
                <p className="text-sm text-emerald-300 font-medium mb-5">
                  20% off with EJOPA20
                </p>
                <EjopaSignupLink
                  className={`${SIGNUP_CLASS} mt-auto px-4 py-3 text-sm text-center`}
                >
                  Get this monthly plan
                </EjopaSignupLink>
              </li>
            ))}
          </ul>
          <p className="text-xs text-white/40 leading-relaxed max-w-3xl">
            Use EJOPA20 at checkout on Casual, Pro, or Pro Plus, monthly or annual. You make
            the GO / NO-GO call.
          </p>
        </section>

        <section className="space-y-6 max-w-3xl" aria-labelledby="how-heading">
          <h2 id="how-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
            How the member rate works
          </h2>
          <ol className="grid gap-4">
            {[
              {
                step: "1",
                title: "Go to planewx.ai/ejopa",
                body: "Start on this page so PlaneWX can tie the visit to EJOPA.",
              },
              {
                step: "2",
                title: "Sign up or log in",
                body: "Create your account, or log in if you already have one. Use the links on this page.",
              },
              {
                step: "3",
                title: "Enter EJOPA20 at checkout",
                body: "The code takes 20% off any plan, all year round. Copy it above if you need it again.",
              },
            ].map((item) => (
              <li
                key={item.step}
                className="flex gap-4 items-start rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-500 text-white font-bold text-sm">
                  {item.step}
                </span>
                <div className="space-y-1 min-w-0">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm sm:text-base text-white/60 leading-relaxed">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <EjopaSignupLink className={`${SIGNUP_CLASS} px-6 py-3 text-sm`}>
              Sign up
            </EjopaSignupLink>
            <EjopaLoginLink className="inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-white/75 hover:border-white/30 hover:text-white transition-colors">
              Log in
            </EjopaLoginLink>
          </div>
        </section>

        <section className="rounded-2xl border border-sky-500/20 bg-sky-950/30 p-6 sm:p-10 text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Fly like it&apos;s your job.
          </h2>
          <p className="text-white/65 max-w-xl mx-auto leading-relaxed">
            EJOPA members save 20% on any PlaneWX plan, all year round. Use code EJOPA20.
          </p>
          <EjopaSignupLink className={`${SIGNUP_CLASS} px-8 py-4 text-lg`}>
            Create your account
          </EjopaSignupLink>
        </section>
      </main>

      <SiteFooter variant={EJOPA_SIGNUP_LP} />
    </div>
  )
}
