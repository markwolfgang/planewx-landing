import {
  PartnerOpenGraphImage,
  partnerOgAlt,
  partnerOgContentType,
  partnerOgSize,
} from "@/components/partner-landing/opengraph-image"
import { partnerLandingBySlug } from "@/lib/partner-landings"

const partner = partnerLandingBySlug("dust-off-mike")!

export const alt = partnerOgAlt(partner)
export const size = partnerOgSize
export const contentType = partnerOgContentType

export default function Image() {
  return PartnerOpenGraphImage({ partner })
}
