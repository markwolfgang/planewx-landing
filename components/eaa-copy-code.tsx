"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

async function writeCode(code: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(code)
      return
    } catch {
      /* Permission can be denied. Fall back to a selection copy. */
    }
  }

  const area = document.createElement("textarea")
  area.value = code
  area.setAttribute("readonly", "")
  area.style.position = "fixed"
  area.style.top = "0"
  area.style.left = "0"
  area.style.opacity = "0"
  document.body.appendChild(area)
  area.focus()
  area.select()
  const ok = document.execCommand("copy")
  document.body.removeChild(area)
  if (!ok) throw new Error("copy failed")
}

export function EaaCopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  async function onCopy() {
    try {
      await writeCode(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-slate-900 px-4 py-2.5 text-sm font-semibold hover:bg-sky-100 transition-colors shrink-0"
    >
      {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      {copied ? "Copied" : "Copy"}
    </button>
  )
}
