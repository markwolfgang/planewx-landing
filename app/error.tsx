"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { startTransition } from "react"

/** Route-level error boundary. Shows a calm message; never the error text. */
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter()

  function retry() {
    startTransition(() => {
      router.refresh()
      reset()
    })
  }

  return (
    <main
      data-testid="planewx-error"
      className="flex min-h-[70vh] items-center justify-center bg-[#0b0b0e] px-5 py-12 text-slate-100"
    >
      <div className="w-full max-w-sm text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">Error</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Something went wrong</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          This page hit a problem loading. Try again, or head back home.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <button
            type="button"
            onClick={retry}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-sky-600 px-5 text-base font-semibold text-white transition-colors hover:bg-sky-500"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-700 px-5 text-base font-medium text-slate-100 transition-colors hover:bg-slate-800"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  )
}
