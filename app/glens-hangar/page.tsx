import { PartnerLandingPage, partnerLandingMetadata } from "@/components/partner-landing/partner-landing-page"
import { partnerLandingBySlug } from "@/lib/partner-landings"

const partner = partnerLandingBySlug("glens-hangar")!

export const metadata = partnerLandingMetadata(partner)

export default function GlensHangarPage() {
  return <PartnerLandingPage partner={partner} />
}
