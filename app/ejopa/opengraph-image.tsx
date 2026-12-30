import { ImageResponse } from "next/og"

export const alt = "PlaneWX for EJOPA members. 20% off any PlaneWX plan."
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0a1628 0%, #0d1f3c 50%, #0a0f1a 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#7dd3fc" }}>
          PlaneWX and EJOPA
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Fly like it&apos;s your job.
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#a7f3d0" }}>
            EJOPA members: 20% off any plan. Code EJOPA20.
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
