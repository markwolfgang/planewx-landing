import { PartnerLandingPage, partnerLandingMetadata } from "@/components/partner-landing/partner-landing-page"
import { partnerLandingBySlug } from "@/lib/partner-landings"

const partner = partnerLandingBySlug("don-medine")!

export const metadata = partnerLandingMetadata(partner)

export default function DonMedinePage() {
  return <PartnerLandingPage partner={partner} />
}
