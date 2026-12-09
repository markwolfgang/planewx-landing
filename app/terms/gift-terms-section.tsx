import { GIFT_PUBLIC, GIFT_TERMS_TITLE, GIFT_TERMS_ITEMS } from "@/lib/gift-launch"

/** Terms "Gifts" section. Renders nothing until GIFT_PUBLIC is true (see lib/gift-launch.ts). */
export function GiftTermsSection({ show = GIFT_PUBLIC }: { show?: boolean }) {
  if (!show) return null

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-white">{GIFT_TERMS_TITLE}</h2>
      <div className="text-sm leading-relaxed text-white/70">
        <ul className="list-disc space-y-2 pl-6">
          {GIFT_TERMS_ITEMS.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
