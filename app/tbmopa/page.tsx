import { PartnerLandingPage, partnerLandingMetadata } from "@/components/partner-landing/partner-landing-page"
import { partnerLandingBySlug } from "@/lib/partner-landings"

const partner = partnerLandingBySlug("tbmopa")!

export const metadata = partnerLandingMetadata(partner)

export default function TbmopaPage() {
  return <PartnerLandingPage partner={partner} />
}
