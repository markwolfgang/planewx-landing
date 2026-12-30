import { PartnerLandingPage, partnerLandingMetadata } from "@/components/partner-landing/partner-landing-page"
import { partnerLandingBySlug } from "@/lib/partner-landings"

const partner = partnerLandingBySlug("5x5")!

export const metadata = partnerLandingMetadata(partner)

export default function FiveX5Page() {
  return <PartnerLandingPage partner={partner} />
}
