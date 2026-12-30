"use client"

import { useRef, useState } from "react"
import { Check, Copy } from "lucide-react"

const COPY_COPIED = "Code copied"

export function PartnerPromoCode({
  code,
  prominent = false,
}: {
  code: string
  prominent?: boolean
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")
  const resetTimer = useRef<number | null>(null)
  const copyFailed = `Couldn't copy. Select ${code} and copy it by hand.`

  function clearResetTimer() {
    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current)
      resetTimer.current = null
    }
  }

  async function copyCode() {
    clearResetTimer()
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable")
      }
      await navigator.clipboard.writeText(code)
      setStatus("copied")
      resetTimer.current = window.setTimeout(() => setStatus("idle"), 2000)
    } catch {
      setStatus("failed")
    }
  }

  return (
    <div
      className={
        prominent
          ? "flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5 sm:p-6"
          : "flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4"
      }
    >
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300/90">
          Checkout code
        </p>
        <p
          className={
            prominent
              ? "mt-1 font-mono text-4xl sm:text-5xl font-bold tracking-wide text-white"
              : "mt-1 font-mono text-2xl font-bold tracking-wide text-white"
          }
          data-testid="partner-promo-code"
        >
          {code}
        </p>
        <p
          role="status"
          aria-live="polite"
          data-testid="partner-promo-copy-status"
          className={status === "failed" ? "mt-2 text-sm text-amber-200" : "sr-only"}
        >
          {status === "copied" ? COPY_COPIED : status === "failed" ? copyFailed : ""}
        </p>
      </div>
      <button
        type="button"
        onClick={copyCode}
        aria-label={
          status === "copied"
            ? "Code copied"
            : status === "failed"
              ? `Could not copy code ${code}`
              : `Copy code ${code}`
        }
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-400 transition-colors sm:ml-auto shrink-0"
      >
        {status === "copied" ? (
          <Check className="h-4 w-4" aria-hidden />
        ) : (
          <Copy className="h-4 w-4" aria-hidden />
        )}
        {status === "copied" ? "Copied" : "Copy"}
      </button>
    </div>
  )
}
