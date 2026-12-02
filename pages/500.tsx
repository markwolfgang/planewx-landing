/**
 * Static 500 page. The app is App Router only, but Next's server fallback for
 * an unrecoverable render error still reads .next/server/pages/500.html, and
 * logs ENOENT when it is missing. This file makes the build emit it.
 */
export default function Custom500() {
  return (
    <main
      style={{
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
      <div style={{ maxWidth: "24rem" }}>
        <p style={{ color: "#38bdf8", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", margin: 0 }}>500</p>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 600, margin: "0.5rem 0 0" }}>Something went wrong</h1>
        <p style={{ color: "#94a3b8", fontSize: "0.875rem", lineHeight: 1.6, marginTop: "0.75rem" }}>
          This page hit a problem loading. Please try again in a moment.
        </p>
        <a href="/" style={{ display: "inline-block", marginTop: "2rem", color: "#38bdf8" }}>
          Home
        </a>
      </div>
    </main>
  )
}
