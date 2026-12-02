"use client"

import { useRouter } from "next/navigation"
import { startTransition } from "react"

/**
 * Last-resort boundary for errors in the root layout. Replaces the whole
 * document, so it carries its own html/body and inline styles (no app CSS).
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter()

  function retry() {
    startTransition(() => {
      router.refresh()
      reset()
    })
  }

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b0b0e",
          color: "#f1f5f9",
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          textAlign: "center",
          padding: "3rem 1.25rem",
        }}
      >
        <main data-testid="planewx-global-error" style={{ maxWidth: "24rem" }}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 600, margin: 0 }}>Something went wrong</h1>
          <p style={{ color: "#94a3b8", fontSize: "0.875rem", lineHeight: 1.6, marginTop: "0.75rem" }}>
            This page hit a problem loading. Try again, or head back home.
          </p>
          <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <button
              type="button"
              onClick={retry}
              style={{
                minHeight: "2.75rem",
                border: 0,
                borderRadius: "0.75rem",
                background: "#0284c7",
                color: "#fff",
                fontSize: "1rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {/* Plain anchor: the app router may be what failed. */}
            <a
              href="/"
              style={{
                minHeight: "2.75rem",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #334155",
                borderRadius: "0.75rem",
                color: "#f1f5f9",
                fontSize: "1rem",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              Home
            </a>
          </div>
        </main>
      </body>
    </html>
  )
}
