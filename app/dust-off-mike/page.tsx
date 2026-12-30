import { PartnerLandingPage, partnerLandingMetadata } from "@/components/partner-landing/partner-landing-page"
import { partnerLandingBySlug } from "@/lib/partner-landings"

const partner = partnerLandingBySlug("dust-off-mike")!

export const metadata = partnerLandingMetadata(partner)

export default function DustOffMikePage() {
  return <PartnerLandingPage partner={partner} />
}
