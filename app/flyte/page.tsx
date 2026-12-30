import { PartnerLandingPage, partnerLandingMetadata } from "@/components/partner-landing/partner-landing-page"
import { partnerLandingBySlug } from "@/lib/partner-landings"

const partner = partnerLandingBySlug("flyte")!

export const metadata = partnerLandingMetadata(partner)

export default function FlytePage() {
  return <PartnerLandingPage partner={partner} />
}
