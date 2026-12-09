import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  CloudSun,
  RotateCcw,
} from "lucide-react"
import { EaaCopyCode } from "@/components/eaa-copy-code"
import { BrandLogo } from "@/components/shared/brand-logo"
import { SiteFooter } from "@/components/shared/site-footer"
import { VariantTracker } from "@/components/shared/variant-tracker"
import { STATS } from "@/components/shared/landing-data"
import {
  EAA_ANNUAL_OFFERS,
  EAA_CAMPAIGN_REF,
  EAA_ELIGIBILITY_LINE,
  EAA_LOGIN_URL,
  EAA_MEMBER_CODE,
  EAA_OFFER_LINE,
  EAA_PRODUCT_DESCRIPTION,
  EAA_SIGNUP_LP,
  EAA_SIGNUP_URL,
} from "@/lib/eaa-members"

const HABITS = [
  {
    icon: CloudSun,
    title: "Plan weather up to 14 days out",
    body: "See the trip early, before bags are packed and plans harden.",
    color: "text-sky-400 bg-sky-500/20",
  },
  {
    icon: ClipboardCheck,
    title: "Check your readiness",
    body: "The risk assessment looks at the whole flight, not only the forecast.",
    color: "text-indigo-400 bg-indigo-500/20",
  },
  {
    icon: RotateCcw,
    title: "Debrief after you land",
    body: "Look back at the flight and carry the lesson to the next one.",
    color: "text-emerald-400 bg-emerald-500/20",
  },
] as const

function MemberCode({ prominent = false }: { prominent?: boolean }) {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 rounded-2xl border border-sky-400/30 bg-sky-500/10 ${
        prominent ? "px-4 py-4 sm:px-5" : "px-4 py-3"
      }`}
    >
      <div className="text-left min-w-0">
        <p className="text-[11px] uppercase tracking-widest text-sky-300/80 font-medium">
          Member code
        </p>
        <p
          className={`font-mono font-bold tracking-wide text-white ${
            prominent ? "text-3xl sm:text-4xl" : "text-2xl"
          }`}
          data-testid="eaa-member-code"
        >
          {EAA_MEMBER_CODE}
        </p>
      </div>
      <EaaCopyCode code={EAA_MEMBER_CODE} />
    </div>
  )
}

function SignupLink({
  className,
  children,
}: {
  className: string
  children: React.ReactNode
}) {
  return (
    <a href={EAA_SIGNUP_URL} className={className}>
      {children}
    </a>
  )
}

export function EaaMembersLanding() {
  return (
    <div className="min-h-screen bg-[#0a0f1a] text-white overflow-hidden">
      <VariantTracker variant={EAA_SIGNUP_LP} defaultCode={EAA_CAMPAIGN_REF} />

      <div
        className="fixed inset-0 -z-10"
        style={{
          background: [
            "radial-gradient(ellipse 600px 600px at 25% 0%, rgba(14,165,233,0.10) 0%, transparent 70%)",
            "radial-gradient(ellipse 500px 500px at 75% 100%, rgba(99,102,241,0.10) 0%, transparent 70%)",
            "radial-gradient(ellipse 400px 400px at 50% 50%, rgba(6,182,212,0.05) 0%, transparent 70%)",
            "linear-gradient(135deg, #0a1628 0%, #0d1f3c 50%, #0a0f1a 100%)",
          ].join(", "),
        }}
      />

      <nav className="relative z-20 border-b border-white/5">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 min-w-0" aria-label="PlaneWX home">
            <BrandLogo className="h-6 sm:h-8 w-auto shrink-0" priority />
            <span className="text-white/30 text-sm font-medium" aria-hidden>
              x
            </span>
            <Image
              src="/partners/eaa-white.png"
              alt="EAA, Experimental Aircraft Association"
              width={861}
              height={492}
              className="h-9 sm:h-12 w-auto mix-blend-screen"
              priority
            />
          </Link>
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <a
              href="#pricing"
              className="hidden sm:inline text-sm text-white/60 hover:text-white transition-colors"
            >
              Member pricing
            </a>
            <a
              href={EAA_LOGIN_URL}
              className="text-sm text-white/60 hover:text-white transition-colors whitespace-nowrap"
            >
              Log In
            </a>
            <SignupLink className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-semibold px-3 py-2 bg-sky-500 hover:bg-sky-400 text-white transition-colors whitespace-nowrap">
              Get member pricing
            </SignupLink>
          </div>
        </div>
      </nav>

      <section className="relative pt-14 sm:pt-20 pb-16 sm:pb-20 px-4">
        <div className="container mx-auto max-w-3xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a1628] border border-sky-400/40 text-sky-400 text-xs sm:text-sm font-medium">
            EAA member benefit
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            <span className="bg-gradient-to-r from-sky-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Fly like it&apos;s your job.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto leading-relaxed text-balance">
            {EAA_OFFER_LINE}
          </p>

          <div className="flex justify-center">
            <MemberCode prominent />
          </div>

          <p className="text-sm text-white/50">{EAA_ELIGIBILITY_LINE}</p>

          <p className="text-base md:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed text-left sm:text-center">
            {EAA_PRODUCT_DESCRIPTION}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <SignupLink className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-white px-8 py-4 text-lg font-semibold shadow-lg shadow-sky-500/25 transition-all">
              Get member pricing
              <ArrowRight className="ml-2 h-5 w-5" />
            </SignupLink>
            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-white/20 text-white hover:bg-white/5 px-8 py-4 text-lg transition-all"
            >
              See annual plans
            </a>
          </div>

          <p className="text-sm text-white/40">
            Already have an account?{" "}
            <a href={EAA_LOGIN_URL} className="text-sky-300 hover:text-sky-200 underline underline-offset-2">
              Log in
            </a>
          </p>
        </div>
      </section>

      <section className="relative py-10 px-4 border-y border-white/5 bg-white/[0.02]">
        <p className="text-center text-sm text-white/50">
          Trusted by {STATS.totalPilots} pilots in {STATS.countries} countries.
        </p>
      </section>

      <section id="features" className="relative py-16 sm:py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Professional habits on{" "}
              <span className="text-sky-400">every flight.</span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Plan, check your readiness, then debrief. The same loop, every time you fly.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {HABITS.map(({ icon: Icon, title, body, color }) => (
              <div
                key={title}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/10"
              >
                <div
                  className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center mb-4`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="relative py-16 sm:py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              20% off your first year
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              {EAA_OFFER_LINE} {EAA_ELIGIBILITY_LINE}
            </p>
          </div>

          <div className="flex justify-center mb-10">
            <MemberCode />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {EAA_ANNUAL_OFFERS.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-6 flex flex-col ${
                  plan.featured
                    ? "border-2 border-amber-500/50 bg-amber-950/30 shadow-lg shadow-amber-500/5"
                    : plan.id === "proPlus"
                      ? "border-2 border-indigo-500/40 bg-indigo-950/30"
                      : "border border-white/10 bg-white/[0.03]"
                }`}
              >
                {plan.featured ? (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-bold uppercase tracking-wide">
                    Most popular
                  </div>
                ) : null}
                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                <p className="text-sm text-white/40 mb-5">Annual plan</p>
                <p className="text-sm text-white/40 line-through">{plan.regularAnnualLabel}</p>
                <p className="mt-1 mb-1">
                  <span className="text-4xl font-bold">{plan.firstYearLabel}</span>
                  <span className="text-white/40 ml-1">first year</span>
                </p>
                <p className="text-xs text-emerald-300 mb-5">20% off with {EAA_MEMBER_CODE}</p>
                <SignupLink
                  className={`block text-center py-3 rounded-xl font-semibold transition-colors text-sm ${
                    plan.featured
                      ? "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white"
                      : plan.id === "proPlus"
                        ? "bg-indigo-600 hover:bg-indigo-500 text-white"
                        : "border border-white/20 text-white hover:bg-white/5"
                  }`}
                >
                  Get member pricing
                </SignupLink>
                <ul className="mt-5 space-y-2 text-sm text-white/70">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                    First year at the member price
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                    Use code {EAA_MEMBER_CODE} when you join
                  </li>
                </ul>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-white/40 mt-8 max-w-2xl mx-auto leading-relaxed">
            This member price is for annual plans. Monthly billing stays at the regular price.
            The 20% applies to the first year. After that, the plan renews at the regular annual
            price. Cancel anytime in Profile billing.
          </p>
        </div>
      </section>

      <section className="relative py-20 px-4 bg-gradient-to-b from-transparent via-sky-950/30 to-transparent">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Fly like it&apos;s{" "}
            <span className="bg-gradient-to-r from-sky-400 to-cyan-400 bg-clip-text text-transparent">
              your job.
            </span>
          </h2>
          <p className="text-lg text-white/60 mb-8">{EAA_OFFER_LINE}</p>
          <div className="flex justify-center mb-8">
            <MemberCode />
          </div>
          <SignupLink className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-white px-10 py-4 text-lg font-semibold shadow-lg shadow-sky-500/25 transition-all">
            Get member pricing
            <ArrowRight className="ml-2 h-5 w-5" />
          </SignupLink>
        </div>
      </section>

      <SiteFooter variant={EAA_SIGNUP_LP} />
    </div>
  )
}
