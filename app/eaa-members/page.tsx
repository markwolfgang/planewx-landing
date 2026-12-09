import type { Metadata } from "next"
import { EaaMembersLanding } from "@/components/eaa-members-landing"
import {
  EAA_CANONICAL_URL,
  EAA_PAGE_DESCRIPTION,
  EAA_PAGE_TITLE,
} from "@/lib/eaa-members"

const socialTitle = `${EAA_PAGE_TITLE} | PlaneWX`

export const metadata: Metadata = {
  title: EAA_PAGE_TITLE,
  description: EAA_PAGE_DESCRIPTION,
  openGraph: {
    title: socialTitle,
    description: EAA_PAGE_DESCRIPTION,
    type: "website",
    url: EAA_CANONICAL_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: EAA_PAGE_DESCRIPTION,
  },
  alternates: {
    canonical: EAA_CANONICAL_URL,
  },
}

export default function EaaMembersPage() {
  return <EaaMembersLanding />
}
