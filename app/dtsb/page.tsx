import { PartnerLandingPage, partnerLandingMetadata } from "@/components/partner-landing/partner-landing-page"
import { partnerLandingBySlug } from "@/lib/partner-landings"

const partner = partnerLandingBySlug("dtsb")!

export const metadata = partnerLandingMetadata(partner)

export default function DtsbPage() {
  return <PartnerLandingPage partner={partner} />
}
