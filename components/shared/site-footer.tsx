"use client"

import Link from "next/link"
import { FaInstagram, FaFacebook, FaXTwitter, FaTiktok, FaYoutube } from "react-icons/fa6"
import { CookiePrefsLinks } from "@/components/cookie-prefs-links"
import { BrandLogo } from "@/components/shared/brand-logo"

const SOCIAL_LINKS = [
  { icon: FaInstagram, href: "https://instagram.com/plane_wx", label: "Instagram" },
  { icon: FaFacebook, href: "https://facebook.com/planewxai", label: "Facebook" },
  { icon: FaXTwitter, href: "https://x.com/planewxai", label: "X" },
  { icon: FaTiktok, href: "https://tiktok.com/@planewx", label: "TikTok" },
  { icon: FaYoutube, href: "https://youtube.com/@planewx", label: "YouTube" },
]

export function SiteFooter({ variant }: { variant: string }) {
  void variant
  return (
    <footer className="relative py-10 px-4 border-t border-white/5" data-testid="site-footer">
      <div className="container mx-auto max-w-5xl flex flex-col items-center gap-6 text-sm text-white/30">
        <div className="flex items-center gap-5">
          {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-white/30 hover:text-white/70 transition-colors"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <div className="w-full flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
          <Link href="/" className="shrink-0" aria-label="PlaneWX home">
            <BrandLogo
              variant="wordmarkTransparent"
              alt="PlaneWX"
              className="h-7 sm:h-8 w-auto"
            />
          </Link>
          <span className="text-center sm:text-left whitespace-normal">
            · The Pilot&apos;s Decision Support System
          </span>
        </div>

        <div className="w-full flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
          <a href="/about" className="hover:text-white/60 transition-colors">
            About
          </a>
          <a href="/news" className="hover:text-white/60 transition-colors">
            News
          </a>
          <a href="/events" className="hover:text-white/60 transition-colors" data-testid="footer-events">
            Events
          </a>
          <a href="/partners" className="hover:text-white/60 transition-colors">
            Partners
          </a>
          <a href="/ambassadors" className="hover:text-white/60 transition-colors" data-testid="footer-ambassadors">
            Ambassadors
          </a>
          <a
            href="https://app.planewx.ai/help/faqs"
            className="hover:text-white/60 transition-colors"
          >
            FAQ
          </a>
          <a href="/research/turbulence-safety" className="hover:text-white/60 transition-colors">
            Research
          </a>
          <a href="/learn" className="hover:text-white/60 transition-colors" data-testid="footer-learn">
            Learn
          </a>
          <a href="https://shop.planewx.ai" className="hover:text-white/60 transition-colors" data-testid="footer-shop">
            Shop
          </a>
          <a href="/terms" className="hover:text-white/60 transition-colors" data-testid="footer-terms">
            Terms
          </a>
          <a href="/dmca" className="hover:text-white/60 transition-colors" data-testid="footer-dmca">
            DMCA
          </a>
          <a href="/privacy" className="hover:text-white/60 transition-colors">
            Privacy
          </a>
          <a href="/cookies" className="hover:text-white/60 transition-colors">
            Cookies
          </a>
          <CookiePrefsLinks className="hover:text-white/60 transition-colors" />
          <a href="mailto:hello@planewx.ai" className="hover:text-white/60 transition-colors">
            Contact
          </a>
          <span>© 2026 PlaneWX, LLC</span>
        </div>
      </div>
    </footer>
  )
}
