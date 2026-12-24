// PlaneWX Newsroom — press releases, product news, and partnership announcements.
// To add an item: prepend a new object to NEWS_ITEMS (newest first). Body is HTML.

import { FIVE_X_FIVE_SEES_LINE } from "@/lib/five-x-five"

export type NewsCategory = "Partnerships" | "Product" | "Press Release" | "Company"

export interface NewsItem {
  slug: string
  category: NewsCategory
  title: string
  excerpt: string
  /**
   * Optional SERP-only title. When set, generateMetadata uses it (absolute)
   * instead of `${title} — PlaneWX Newsroom`. On-page H1 stays `title`.
   */
  seoTitle?: string
  /** Optional SERP-only meta description. Defaults to `excerpt`. */
  seoDescription?: string
  date: string // human-readable, e.g. "August 17, 2026"
  isoDate: string // e.g. "2026-08-17"
  location?: string
  body: string // HTML
  /**
   * Partner-review drafts stay off the public /news list and sitemap.
   * The detail route `/news/[slug]` still works for a direct share URL.
   */
  draft?: boolean
  /**
   * Optional hero image under the excerpt. Width/height are the asset's
   * intrinsic pixels, for aspect ratio only.
   */
  heroImage?: {
    src: string
    alt: string
    width: number
    height: number
    caption?: string
  }
  /**
   * Optional co-branded logo lockup, rendered above the body for joint
   * announcements. Our wordmark leads; the partner's mark follows.
   * Width/height are the asset's intrinsic pixels, for aspect ratio only —
   * display size is set in the component.
   */
  /**
   * Optional YouTube video at the top of the article, under the header.
   * Click-to-load facade (no YouTube contact until the visitor presses play).
   */
  heroVideo?: {
    videoId: string
    title: string
    caption?: string
    /** First-party poster image shown before play, instead of the YouTube thumbnail. */
    poster?: string
  }
  coBrand?: {
    name: string
    logo: string
    logoWidth: number
    logoHeight: number
    href?: string
    /** Optional partner-mark height classes; default is h-8 / sm:h-9. */
    logoClassName?: string
  }
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    slug: "change-aircraft-my-aircraft",
    category: "Product",
    title: "Change Aircraft From Any Upcoming Trip",
    excerpt:
      "PlaneWX now puts My Aircraft right in the menu, and adds Change Aircraft to upcoming trips, individual legs, multi-leg journeys and the briefing itself. Pick the airplane you're flying and the trip re-briefs with that aircraft's defaults.",
    seoTitle: "PlaneWX: Change Aircraft on Any Upcoming Trip",
    seoDescription:
      "New in PlaneWX: a My Aircraft shortcut in the menu and Change Aircraft on trips, legs, journeys and briefings, so switching airplanes takes a few taps.",
    date: "December 21, 2026",
    isoDate: "2026-12-21",
    draft: false,
    body: `
<p>A Pro Pilot asked for this feature, and it's live now. If you fly more than one airplane, switching a trip from one aircraft to another used to mean opening Edit Trip and working through the form. Now it's a few taps, from wherever you already are.</p>

<h2>My Aircraft, right in the menu</h2>
<p>Open the <strong>Profile</strong> menu (or <strong>Menu</strong> on your phone) and you'll see <strong>My Aircraft</strong> between My Profile and My Flights. It takes you straight to the Aircraft tab in your Profile, where you add, edit or set your default aircraft.</p>
<figure class="not-prose my-8">
  <img src="/news/change-aircraft-my-aircraft-menu.png" alt="The PlaneWX Profile menu open, with My Aircraft listed between My Profile and My Flights." loading="lazy" class="mx-auto w-full max-w-2xl rounded-xl border border-white/10" />
  <figcaption class="mt-3 text-center text-sm italic text-white/45">My Aircraft now sits in the Profile menu, between My Profile and My Flights.</figcaption>
</figure>

<h2>Change Aircraft, three ways</h2>
<p><strong>Change Aircraft</strong> shows up for pilots who have two or more aircraft saved. It opens a small picker listing your aircraft by tail and type, with your default marked. Under the list it tells you which cruise speed, altitude and flight rules the trip will use, so you know what you're about to get before you save. When you save, the trip re-briefs with the new aircraft.</p>

<p><strong>1. On a multi-leg journey, change every leg at once.</strong> Open the journey's ⋮ menu and pick <strong>Change Aircraft</strong> at the top. Every leg that hasn't departed switches to the new aircraft and re-briefs.</p>
<figure class="not-prose my-8">
  <img src="/news/change-aircraft-trip-group.png" alt="A two-leg journey, MMSD to KNEW to KSFB, with its menu open and Change Aircraft at the top of the menu." loading="lazy" class="mx-auto w-full max-w-2xl rounded-xl border border-white/10" />
  <figcaption class="mt-3 text-center text-sm italic text-white/45">From a trip group's menu, Change Aircraft switches every leg that hasn't departed.</figcaption>
</figure>

<p><strong>2. On an individual leg.</strong> Flying a different airplane for just one leg? Open that leg's ⋮ menu and pick <strong>Change Aircraft</strong> under Edit Leg. Only that leg changes.</p>
<figure class="not-prose my-8">
  <img src="/news/change-aircraft-single-leg.png" alt="Leg 1 of a journey, MMSD to KNEW, with its menu open and Change Aircraft listed under Edit Leg." loading="lazy" class="mx-auto w-full max-w-2xl rounded-xl border border-white/10" />
  <figcaption class="mt-3 text-center text-sm italic text-white/45">On a single leg, Change Aircraft changes that leg only.</figcaption>
</figure>

<p><strong>3. Inside a briefing.</strong> Open the <strong>Trip</strong> menu at the top of the briefing and pick <strong>Change Aircraft</strong> under Edit Trip. It works on single-leg trips too, from the trip card's ⋮ menu.</p>
<figure class="not-prose my-8">
  <img src="/news/change-aircraft-briefing.png" alt="A PlaneWX briefing with a 77% WX Score and the Trip menu open, showing Change Aircraft under Edit Trip." loading="lazy" class="mx-auto w-full max-w-2xl rounded-xl border border-white/10" />
  <figcaption class="mt-3 text-center text-sm italic text-white/45">Inside a briefing, Change Aircraft is in the Trip menu.</figcaption>
</figure>

<h2>What stays the same</h2>
<p>Change Aircraft saves through the same Edit Trip path you already use, so the trip keeps its briefing history and the usual checks. If a save stops on a terrain, runway or time zone question, Edit Trip opens so you can answer it. Legs that have already departed, legs in the hour after departure, and archived trips keep their aircraft, just as they do in Edit Trip today.</p>

<p>Thanks to the Pro Pilot who asked for this. If something in PlaneWX is slowing you down, tell me. I'd rather hear about it.</p>

<p>Best Regards,<br/>Mark</p>
`,
  },
  {
    slug: "planewx-in-cursor-marketplace",
    category: "Product",
    title: "PlaneWX is now in the Cursor Marketplace",
    excerpt:
      "Add PlaneWX to Cursor from the Cursor Marketplace and ask about your trips, briefings and WX Scores right in Cursor chat.",
    date: "December 9, 2026",
    isoDate: "2026-12-09",
    draft: false,
    body: `
<h2>Now in Cursor</h2>
<p>PlaneWX is now in the Cursor Marketplace. It joins Claude, Grok, ChatGPT, Gemini and Perplexity as an assistant you can link to your PlaneWX account, so you can ask about your flying in Cursor chat and get answers from your own PlaneWX data.</p>
<p>The listing is at <a href="https://cursor.com/marketplace/cursor/planewx" target="_blank" rel="noopener noreferrer">cursor.com/marketplace/cursor/planewx</a>. Sign in to Cursor on that page to add the plugin, or type <code>/add-plugin planewx</code> in Cursor chat. The plugin needs Cursor 3.13 or later. When Cursor asks, sign in to PlaneWX, tick Also allow building briefings if you want scored runs, then choose Allow on the consent screen. There is no API key or client ID to set up.</p>
<p>When you connect, the assistant can read your profile, aircraft, personal minimums, saved trips, Self Debriefs (including private notes, in trimmed form) and FRATs. Only connect assistants you trust. You can disconnect anytime in PlaneWX account settings.</p>

<h2>What you can ask</h2>
<p>Cursor works from the same PlaneWX tools as every other assistant:</p>
<ul>
<li><strong>Your saved trips and briefings.</strong> The same briefing and WX Score you see in the app, without scoring again. "What upcoming trips do I have?"</li>
<li><strong>A WX Score for a route and time.</strong> "What's the WX Score for KGDJ to 8V2 Saturday at 9 AM in my Cirrus?" It uses your personal minimums and aircraft.</li>
<li><strong>Departure windows.</strong> Ranked candidate times for a route and day, and "Save that time as a trip" to add one to PlaneWX.</li>
<li><strong>Your limits.</strong> "What are my limits?" shows your real usage and what is left for today.</li>
</ul>
<p>A new WX Score, departure windows and saving a trip need Also allow building briefings. Each scored run counts toward your daily limit and doesn't change the saved briefing in the app.</p>

<h2>You're still the PIC</h2>
<p>Weather decision support only. You are pilot in command. PlaneWX never tells you to go or not to go, and neither does the connector. The assistant relays the WX Score and what drives it, and it can get things wrong, so check the full briefing in PlaneWX before you fly. The GO / NO-GO call stays with you.</p>

<h2>Who can use it</h2>
<p>The AI assistant connector is a Pro Plus Labs feature, and Pro Plus trials include it. Turn it on first under Profile, Preferences, PlaneWX Labs (the switch is labeled AI assistant connector).</p>
<p>Full steps for every assistant are in Help: <a href="https://app.planewx.ai/help/connect-ai-assistant#cursor">Connect PlaneWX to your AI assistant</a>.</p>

<p>Best Regards,<br/>Mark</p>
`,
  },
  {
    slug: "charted-obstacles-airport-airspace-facts",
    category: "Product",
    title: "Charted Obstacles and Airport Airspace Facts Now in the PlaneWX Briefing",
    excerpt:
      "FAA charted obstacles and airport airspace facts now show up in four places in your PlaneWX briefing. Facts only: they add no WX Score points and no FRAT points.",
    seoTitle: "PlaneWX Adds Charted Obstacles and Airport Airspace Facts",
    seoDescription:
      "PlaneWX briefings now show FAA charted obstacles and airport airspace facts on the route map, in Gotchas, and on the Departure and Arrival cards.",
    date: "November 18, 2026",
    isoDate: "2026-11-18",
    location: "St. Petersburg, Florida",
    heroImage: {
      src: "/news/obstacles-route-map.webp",
      alt: "PlaneWX full route map from KOWD to KBED with the Charted obstacles layer on, three tower pins near the route, and the obstacle legend box",
      width: 1824,
      height: 1448,
      caption: "The full route map with the Charted obstacles layer on and the legend box open.",
    },
    body: `
<p><strong>St. Petersburg, Florida. November 18, 2026.</strong> PlaneWX briefings now show charted obstacles from the FAA Digital Obstacle File and airport airspace facts from FAA Class Airspace data. Both are facts only. They add 0 WX Score points and 0 FRAT points, and the WX Score and the FRAT total are the same with these rows shown or hidden.</p>

<h2>Where you see it in the briefing</h2>
<p>Charted obstacles and airport airspace facts show up in four places.</p>
<ol>
<li><strong>Route map.</strong> On the full route map, the <strong>Charted obstacles</strong> layer plots the obstacles from the Gotchas line below. It starts on, and you can turn it off in the layer list. Each pin sits on the charted position and carries the height above ground. Tap a pin for its type, height in ft AGL, top in ft MSL, where it sits along the route, lighting and FAA accuracy. A ring shows the charted position accuracy. The legend names the FAA Digital Obstacle File edition in use.</li>
<li><strong>Gotchas.</strong> A line headed <strong>Potential obstacle hazard en route</strong> counts charted obstacles 200 ft AGL and taller within 4 NM of the route. With a planned altitude below 18,000 ft, it lists those whose top is within 1,000 ft of your planned altitude or higher, or within 2,000 ft over a mountainous segment. With no planned altitude, or a planned altitude of 18,000 ft or higher, the line shows tops only and does not compare them with your planned altitude. In the climb and descent it checks against a 200 ft/NM climb path and a 3 degree descent path. Each obstacle shows its distance along the route, which side of the route it is on, whether it is lit, and how far its top is below or above your altitude or path.</li>
<li><strong>Departure and Arrival cards.</strong> Each airport card now ends with two rows. <strong>Airport airspace facts</strong> joins the facts that apply: towered or no tower, a Class D top, the nearest Class B surface area or shelf with its floor and distance, and inside Mode C veil. <strong>Charted obstacles</strong> with the airport identifier names the lead flagged obstacle near the field and how many more there are. Tap Show for the full list.</li>
<li><strong>Charted obstacles along the route.</strong> A strip below the airport cards covers the route between the airports. It lists the same obstacles as the Gotchas line and the map pins.</li>
</ol>

<h2>What it covers</h2>
<p>The FAA Digital Obstacle File lists charted man-made objects such as towers, poles, windmills and buildings in the U.S. and Puerto Rico, 100 ft AGL and taller. It is not a complete list of obstacles. Objects built after the release, objects not yet charted, terrain and trees are not in it. A missing line is not a statement that nothing is there.</p>

<p>PlaneWX shows facts, not a clearance statement. It does not state a margin over an obstacle. Charts and ForeFlight remain the source of truth, and the pilot in command makes the call.</p>

<p>The full guide, including how to read the FAA accuracy codes and each airspace fact, is at <a href="https://app.planewx.ai/help/obstacles">app.planewx.ai/help/obstacles</a>.</p>

<h2>About PlaneWX</h2>
<p>Fly like it's your job. PlaneWX is the decision support system for general aviation. It gives pilots professional-grade tools and builds professional-grade habits that make flying safer. The loop is WX Score, FRAT, GO / NO-GO and Self Debrief (early access). PlaneWX never recommends GO or NO-GO. The pilot makes the call.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "caa-fuel-provider-partner",
    category: "Partnerships",
    title:
      "PlaneWX names Corporate Aircraft Association its first fuel provider partner",
    excerpt: "CAA member Jet-A prices now appear in Fuel Stop Advisor",
    date: "November 7, 2026",
    isoDate: "2026-11-07",
    location: "ST. PETERSBURG, Fla.",
    coBrand: {
      name: "Corporate Aircraft Association",
      logo: "/partners/caa-logo-rgb-gradient.svg",
      logoWidth: 612,
      logoHeight: 288,
      href: "https://www.caa.org",
      logoClassName: "h-12 sm:h-14 w-auto",
    },
    body: `
<p><strong>ST. PETERSBURG, Fla. &mdash; November 7, 2026</strong></p>

<p>PlaneWX, the pilot's decision support system, today named the Corporate Aircraft Association (CAA) its first fuel provider partner. CAA members on a PlaneWX plan that includes Fuel Advisor (Casual, Pro or Pro Plus) can now see negotiated CAA Jet-A member prices in Fuel Stop Advisor, and those prices feed the trip fuel-cost estimate.</p>

<p>CAA is a member-focused, not-for-profit association dedicated to strengthening Part 91 business aviation through savings, service, and trusted industry relationships. Through its Preferred FBO network, CAA negotiates Jet-A fuel prices for Part 91 operators.</p>

<p>Verified CAA members can see negotiated Jet-A member prices at CAA Preferred FBOs in Fuel Stop Advisor. Prices come from CAA's MemberPrices feed, refresh about every 12 hours, and appear with a CAA tag on airports and route legs. No CSV upload is required. Jet-A only.</p>

<blockquote><p>&ldquo;CAA is our first fuel provider partner for a reason. Their members already work hard to buy Jet-A well. Putting those prices next to the fuel stop plan, in the same trip picture pilots use for weather, makes the decision clearer.&rdquo;</p><cite>&mdash; Mark Wolfgang, Founder, PlaneWX</cite></blockquote>

<p>Fuel Stop Advisor is a planning tool. Pilots still confirm price and availability with the FBO before uplift. PlaneWX does not replace an EFB, and the pilot in command remains responsible for the flight.</p>

<p>CAA members on a PlaneWX plan that includes Fuel Advisor can verify their membership starting November 7, 2026. Learn more at <a href="https://www.planewx.ai">www.planewx.ai</a> and <a href="https://www.caa.org" target="_blank" rel="noopener noreferrer">www.caa.org</a>.</p>

<h2>How it works</h2>
<ol>
<li>Open Profile, edit an aircraft, expand Fuel Programs, and open CAA Membership (Jet-A).</li>
<li>Enter the email on your CAA account and confirm the 6-digit verification code.</li>
<li>Run Fuel Stop Advisor on a Jet-A trip. CAA member prices appear on CAA Preferred FBO stops, with a CAA tag, and feed the trip fuel-cost estimate.</li>
</ol>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot's decision support system for general aviation, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. It scores weather against each pilot's aircraft and personal minimums, supports FAA PAVE risk assessment, and includes planning tools such as Fuel Stop Advisor. Tagline: The confidence to go. The courage to stay. <a href="https://www.planewx.ai">www.planewx.ai</a></p>

<h2>About Corporate Aircraft Association (CAA)</h2>
<p>Corporate Aircraft Association (CAA) is a member-focused, not-for-profit association dedicated to strengthening Part 91 business aviation through savings, service, and trusted industry relationships. <a href="https://www.caa.org" target="_blank" rel="noopener noreferrer">www.caa.org</a></p>

<h2>Media contact</h2>
<p>Mark Wolfgang, Founder, PlaneWX<br/><a href="mailto:mark@planewx.ai">mark@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "planewx-connects-to-perplexity",
    category: "Product",
    title: "PlaneWX now connects to Perplexity. Which AI should we build for next?",
    excerpt:
      "Perplexity joins Claude, Grok, ChatGPT and Gemini. Want us to connect your favorite AI? Tell us and we'll build the MCP.",
    date: "October 20, 2026",
    isoDate: "2026-10-20",
    draft: false,
    body: `
<h2>Now in Perplexity</h2>
<p>PlaneWX now connects to Perplexity. It joins Claude, Grok, ChatGPT and Gemini as an assistant you can link to your PlaneWX account, so you can ask about your flying in a normal conversation and get answers from your own PlaneWX data.</p>
<p>You need a paid Perplexity plan (Pro, Max or Enterprise). On Enterprise, your admin has to allow custom connectors. In Perplexity, open Plugins in the sidebar (or Customize, Connectors), then Add custom, Connector, Add MCP connector. Choose Remote. Name it PlaneWX, enter the PlaneWX MCP URL <code>https://app.planewx.ai/api/mcp</code>, set Authentication to OAuth and leave Client ID and Client secret blank. Tick the acknowledgement box, click Add, then click the PlaneWX card to connect. Sign in to PlaneWX and press Allow. Tick Also allow building briefings if you want scored runs.</p>
<p>When you connect, the assistant can read your profile, aircraft, personal minimums, saved trips, Self Debriefs (including private notes, in trimmed form) and FRATs. Only connect assistants you trust. You can disconnect anytime in PlaneWX account settings.</p>

<h2>What you can ask</h2>
<p>Whichever assistant you use, it works from the same PlaneWX tools:</p>
<ul>
<li><strong>Your saved trips.</strong> Route, departure time, and stored WX Score, without scoring again. "What upcoming trips do I have?"</li>
<li><strong>Your saved briefing.</strong> The same briefing and WX Score you see in the app, without scoring again. If you ask for a fresh score, the assistant runs a new briefing for that route and time. That counts toward your daily limit and doesn't change the saved briefing in the app.</li>
<li><strong>A WX Score for a route and time.</strong> Ask about a flight you are thinking about, using your personal minimums and aircraft.</li>
<li><strong>Departure windows.</strong> Ranked candidate times for a route and day. "Find the best departure window Saturday from KAPA to KSDL."</li>
<li><strong>Save a time as a trip.</strong> Pick a candidate and say "Save that time as a trip." It shows up in PlaneWX with its own briefing.</li>
<li><strong>Past trips, Self Debriefs and FRATs.</strong> "Show my FRATs where I chose no-go this year."</li>
<li><strong>Your profile and airports.</strong> Look up an airport or check the minimums your WX Score uses.</li>
<li><strong>Your limits.</strong> "What are my limits?" shows your real usage and what is left for today. Set a home airport or home time zone in PlaneWX so it knows when your day starts.</li>
<li><strong>Something looks off.</strong> Ask the assistant to send a note to PlaneWX for review.</li>
</ul>
<p>A new WX Score, departure windows and saving a trip need Also allow building briefings. Each scored run counts toward your daily limit. Ask "What are my limits?" to see what is left.</p>

<h2>You're still the PIC</h2>
<p>Weather decision support only. You are pilot in command. PlaneWX never tells you to go or not to go, and neither does the connector. The assistant relays the WX Score and what drives it, and it can get things wrong, so check the full briefing in PlaneWX before you fly. The go or no-go call stays with you.</p>

<h2>Who can use it</h2>
<p>The AI assistant connector is a Pro Plus Labs feature, and Pro Plus trials include it. Turn it on first under Profile, Preferences, PlaneWX Labs (the switch is labeled AI assistant connector).</p>
<p>Full steps for every assistant, including Perplexity, are in Help: <a href="https://planewx.ai/help/connect-ai-assistant#perplexity">Connect PlaneWX to Claude, Grok, ChatGPT, Gemini and Perplexity</a>.</p>

<h2>Which AI should we build for next?</h2>
<p>Want us to connect your favorite AI? Tell us and we'll build the MCP. Tap the Feedback button in the app (on a phone it's the speech bubble icon), choose Feature, and tell us which assistant you use. If you've hidden the floating button, Send Feedback is also in the Profile menu. We read every one.</p>

<p>Blue skies,<br/>Mark</p>
`,
  },
  {
    slug: "new-beta-planewx-in-claude-and-grok",
    category: "Product",
    title: "New beta: PlaneWX in Claude, Grok, ChatGPT and Gemini",
    excerpt:
      "Ask about your trips, briefings, and departure windows in plain English, right inside Claude, Grok, ChatGPT or Gemini. Now in beta for Pro Plus.",
    date: "October 9, 2026",
    isoDate: "2026-10-09",
    body: `
<p>PlaneWX started as a weather briefing. It has grown into a full risk management system built around a simple loop: Brief, Assess, Decide, Debrief. Today we're opening a new way into that loop.</p>

<p>The PlaneWX connector is now in beta for Pro Plus pilots. It links your PlaneWX account to Claude, Grok, ChatGPT or Gemini, so you can ask about your flying in a normal conversation and get answers from your own PlaneWX data.</p>

<h2>How I'm using it</h2>
<p>Here's a real example from my own planning. I wanted to fly to Nashville on Sunday, so I just told Claude:</p>
<blockquote><p>"I want to fly to Nashville on Sunday. Check a few departure times and give me the WX Score for each."</p></blockquote>
<p>Claude ran PlaneWX briefings for three different times that day and came back with the WX Score for each one. I looked them over, picked the time that fit my day, and said:</p>
<blockquote><p>"Save that time as a trip."</p></blockquote>
<p>It saved the trip in PlaneWX, where it gets its own fresh briefing and shows up with the rest of my trips. Then I asked about getting home:</p>
<blockquote><p>"Now build a return trip for Monday or Tuesday and find me some good departure windows."</p></blockquote>
<p>Claude searched both days, ran multiple PlaneWX scoring runs using my personal minimums and aircraft, and came back with the WX Score and risk factors for each window. A few minutes of conversation and I had the outbound trip saved and the return options in front of me. The decision was still mine. It just took a lot less clicking to get there.</p>

<h2>See it in action</h2>
<p>Two short demos of the PlaneWX connector in Claude:</p>
<div class="not-prose my-8 grid gap-6 sm:grid-cols-2">
  <figure class="m-0">
    <div class="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-xl border border-white/10 bg-black" style="aspect-ratio: 9 / 16;">
      <iframe class="absolute inset-0 h-full w-full" src="https://www.youtube-nocookie.com/embed/ceqc-hAsQtE" title="Ask Claude &quot;Can I Fly Tomorrow?&quot; - PlaneWX's New MCP" loading="lazy" frameborder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
    <figcaption class="mt-3 text-center text-sm italic text-white/45">Ask Claude "Can I Fly Tomorrow?" - PlaneWX's New MCP</figcaption>
  </figure>
  <figure class="m-0">
    <div class="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-xl border border-white/10 bg-black" style="aspect-ratio: 9 / 16;">
      <iframe class="absolute inset-0 h-full w-full" src="https://www.youtube-nocookie.com/embed/N2HkQ1ubu0I" title="Claude Cross-Checked My PlaneWX Briefing Against ForeFlight - Here's What It Caught" loading="lazy" frameborder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
    <figcaption class="mt-3 text-center text-sm italic text-white/45">Claude Cross-Checked My PlaneWX Briefing Against ForeFlight - Here's What It Caught</figcaption>
  </figure>
</div>

<h2 id="ask-across-tools">Ask across your tools</h2>
<p>With the PlaneWX connector, your AI assistant can combine PlaneWX with your other connected apps in one conversation. Ask Claude for October's hours using your ForeFlight logbook connector and your PlaneWX trips, and it adds the hours you've flown to the hours you have scheduled, using flight times that account for forecast winds. Pro Plus, trials included.</p>
<figure class="not-prose my-8">
  <img src="/news/claude-october-hours.png" alt="Claude totals logged and scheduled October hours using the ForeFlight logbook connector and PlaneWX." loading="lazy" class="mx-auto w-full max-w-2xl rounded-xl border border-white/10" />
  <figcaption class="mt-3 text-center text-sm italic text-white/45">Claude totals logged and scheduled October hours using the ForeFlight logbook connector and PlaneWX.</figcaption>
</figure>

<h2>Cross-check your briefing</h2>
<p>If you also use the ForeFlight connector in Claude, you can connect both and get a second look at the same flight:</p>
<blockquote><p>"Compare the ForeFlight briefing with PlaneWX for my trip to KASE and list where they differ."</p></blockquote>
<p>Claude lays the two side by side and points out where they disagree, with likely reasons like a different station, valid time, or model run. Neither one is treated as the right answer. You see the differences and you judge what they mean.</p>

<h2>What else you can ask</h2>
<ul>
<li><strong>Your saved trips.</strong> Route, departure time, stored WX Score, plus Self Debriefs and FRATs for past trips. "What upcoming trips do I have?"</li>
<li><strong>Your saved briefing.</strong> The same briefing and WX Score you see in the app, with no re-score unless you ask to refresh. "What does my briefing for tomorrow's trip to KASE look like?"</li>
<li><strong>Departure windows.</strong> Ranked candidate times, honoring limits like arriving before sunset. "Find the best departure window Saturday from KAPA to KSDL."</li>
<li><strong>Airports and your profile.</strong> Look up an airport or check the minimums your WX Score uses.</li>
</ul>

<h2>You're still the PIC</h2>
<p>PlaneWX doesn't tell you to go or not to go, and neither does the connector. The assistant reports the WX Score, the band (Favorable, Marginal, or Unfavorable), and what drives it, and links back to the full PlaneWX briefing. The GO/NO-GO call stays with you.</p>

<h2>What gets shared</h2>
<p>The connector shares your profile, aircraft, personal minimums, saved trips, Self Debriefs, and FRATs with the assistant you connect. Self Debrief private notes are included in trimmed form; Mentors, Trip Watchers, groups, and Insights still never see them. PlaneWX never sends your password, payment details, medical certificate, logbook entries, or other pilots' data.</p>

<h2>How to connect</h2>
<ol>
<li>On Casual or Pro? Start your 14-day Pro Plus trial first (Profile, Subscription).</li>
<li>In PlaneWX, go to Profile, Preferences, PlaneWX Labs and turn on the AI assistant connector switch.</li>
<li>In your AI assistant, add a custom connector with the PlaneWX MCP URL: <code>https://app.planewx.ai/api/mcp</code></li>
<li>Sign in to PlaneWX and choose Allow on the consent screen. Tick "Also allow building briefings" for scored runs.</li>
</ol>
<p>Using ChatGPT? You need a paid ChatGPT plan. Open <a href="https://chatgpt.com/plugins/plugin_asdk_app_6ace72ff9874819192f7ceb03d1a17d1">Add PlaneWX to ChatGPT</a>, then sign in to PlaneWX.</p>
<p>Full steps are in Help: <a href="https://app.planewx.ai/help/connect-ai-assistant">Connect PlaneWX to your AI assistant</a>.</p>
<p>For an overview of what the connector can do, see <a href="/mcp">PlaneWX MCP: Aviation Weather for Claude, Grok, ChatGPT and Gemini</a>.</p>
<p>It's a Pro Plus Labs feature. It isn't part of Free, Casual, or Pro, but every Pro Plus free trial includes it: the new-signup trial and the 14-day Pro Plus upgrade trial.</p>
<p><strong>On Casual or Pro?</strong> You can try Pro Plus, connector included, free for 14 days. On the web, go to <a href="https://app.planewx.ai/?view=profile&tab=subscription">Profile, Subscription</a> and choose "Start my Pro Plus trial." You keep your current plan and rate. Pro Plus is added on top at no charge, and you go back to your plan when the 14 days are up. There's nothing to cancel. It's one trial per account, and it isn't available from the iOS app. During any trial, the connector can run up to 12 scored briefings a day.</p>

<h2>Help us shape it</h2>
<p>This is a beta, so you may run into rough edges. If something looks wrong, or you find a prompt that works great, tell me with the Feedback button in the app. I read every one.</p>

<p>Blue skies,<br/>Mark</p>
`,
  },
  {
    slug: "7-day-weather-strategy-ken-dustin",
    category: "Product",
    title: "A 7-Day Weather Strategy with PlaneWX, Aviation Weather and Your EFB (Featuring Ken Dustin of Kneeboard Pro)",
    excerpt:
      "Ken Dustin of Kneeboard Pro and IMC TV Media plans a real trip from a week out using PlaneWX, the prog charts on Aviation Weather and his EFB. Here's what to check at each step, and why.",
    date: "October 4, 2026",
    isoDate: "2026-10-04",
    heroVideo: {
      videoId: "XqYzuOc3Y4o",
      title: "7 Day Weather Strategy, IMC TV Media",
      caption: "Ken Dustin's 7 Day Weather Strategy, from IMC TV Media.",
      poster: "/news/7-day-weather-strategy-poster.jpg",
    },
    body: `
<p>Ken Dustin of <a href="https://kneeboardpro.imctvmedia.com" target="_blank" rel="noopener noreferrer">Kneeboard Pro</a> and <a href="https://www.youtube.com/@imctvmedia" target="_blank" rel="noopener noreferrer">IMC TV Media</a>, flies a full trip planning cycle in the video above: Norwood, Massachusetts (KOWD) to Cleveland and back. He checks the weather at five points on the way to departure, using PlaneWX, the prog charts on Aviation Weather and his EFB. Here's the strategy, step by step.</p>

<h2>Why long-range planning is hard</h2>
<p>Most weather tools only help you a day to three days out. Before that, you're left guessing whether the weekend trip is even worth planning. PlaneWX watches your trip continuously from a week out and scores it against your own personal minimums, so you can see the forecast take shape instead of meeting it for the first time the night before.</p>

<h2>7 days out: set up the trip</h2>
<p>Enter the trip in PlaneWX: your route, your altitude, and whether you're flying IFR or VFR. Then set your <a href="https://app.planewx.ai/help/personal-minimums">personal minimums</a>. The <a href="https://app.planewx.ai/help/wx-score">WX Score</a> always runs against minimums, yours or the defaults until you set your own, so take a few minutes to make them yours. Take a first look at the destination summary. A week out, you're reading the big picture, not the details.</p>

<h2>5 days out: test the pattern</h2>
<p>Add the return leg so PlaneWX watches both directions. Ken uses <strong>Add next leg</strong> and sets his return for Monday. Then, from your briefing, open the <strong>Open In</strong> menu and choose <strong>Aviation Weather</strong>. Your route opens on aviationweather.gov, run by the NWS Aviation Weather Center. From there, scroll the prog charts, which run about seven days out. You're looking for the pattern: where the fronts and lows are, and whether they're headed for your day. Ken also checks a TV or web forecast for his departure.</p>

<h2>3 days out: tighten it up</h2>
<p>Pull a fresh prog chart for departure day. Check MOS, the model output statistics forecast, for your airports in your EFB. As Ken notes, MOS goes out about three and a half days, so this is the first time you get airport-level numbers. Watch the WX Score trend in PlaneWX: is it holding, getting better or getting worse? This is also the time to plan your fuel and a bailout, so you know where you'd go if the weather doesn't cooperate.</p>

<h2>The night before</h2>
<p>By now the Graphical Forecasts for Aviation (GFA) cover your flight. Check the TAFs and NOTAMs. This is the time to rerun your PlaneWX briefing and, if you're flying IFR, file your flight plan. If you're leaving early, print your sheets tonight so you're not doing it at the airport.</p>

<h2>Day of</h2>
<p>Get a standard briefing and check the WX Score one more time. Then walk through the PlaneWX risk assessment, the FRAT. It's built around PAVE: pilot, aircraft, environment and external pressures. When it's time, the briefing shows that a risk assessment is recommended. Here's how Ken answers:</p>
<ul>
<li><strong>Pilot.</strong> He's a little tired, so that puts him at medium.</li>
<li><strong>Aircraft.</strong> Maintenance is current, weight and balance is done, and fuel is sufficient.</li>
<li><strong>Environment.</strong> He's flying into Bravo airspace, so it's complex.</li>
<li><strong>External pressures.</strong> None.</li>
</ul>
<p>His overall assessment comes out favorable. He makes his call, Go, and completes the risk assessment. The <a href="https://app.planewx.ai/help/frat">FRAT</a> opens 4 hours before departure, when you can honestly rate how you feel. PlaneWX never recommends GO or NO-GO. The pilot makes the call.</p>
<p>Next, Ken opens Aviation Weather once more for the prog charts and the METARs along his route, where he spots a little early fog. Then he uses <strong>Open In</strong> again and chooses <strong>Kneeboard Pro</strong>. His trip opens there already filled in. He adds the airport diagram and the ILS 28 plate, then prints his kneeboard. The <a href="https://app.planewx.ai/help/kneeboard-pro">Kneeboard Pro and Open In</a> help page shows exactly what PlaneWX sends.</p>

<h2>Take the checklist with you</h2>
<p>Ken turned the whole strategy into a printable checklist: the <a href="https://kneeboardpro.imctvmedia.com/checklists/seven-day-weather-strategy" target="_blank" rel="noopener noreferrer">7-Day Weather Strategy</a>, under <a href="https://kneeboardpro.imctvmedia.com/checklists/" target="_blank" rel="noopener noreferrer">Pilot Resources</a> at IMC TV Media. Along with the steps, it shows when each weather product becomes available, helps you set your minimums, and includes a punch-out sheet.</p>
<p>Want to try it on your next trip? <a href="https://app.planewx.ai/auth/sign-up">Start a free 14-day PlaneWX trial</a>, set your minimums, and let PlaneWX watch the week for you.</p>

<h2>About PlaneWX</h2>
<p>Fly like it's your job. PlaneWX is the decision support system for general aviation. It gives pilots professional-grade tools and instills professional-grade habits that make flying safer. The loop is WX Score, FRAT, GO / NO-GO and Self Debrief. PlaneWX never recommends GO or NO-GO. The pilot makes the call.</p>
`,
  },
  {
    slug: "self-debrief-every-plan",
    category: "Product",
    title: "Self Debrief Is Now on Every Plan, Free Included",
    excerpt:
      "Self Debrief, the look back after you land, is now on every PlaneWX plan, Free included. Start one from the post-flight email or the bell, or find it under My Flights. Safety isn't premium.",
    seoTitle: "PlaneWX Self Debrief Now Free on Every Plan",
    seoDescription:
      "Self Debrief, the look back after you land, is now on every PlaneWX plan including Free. Start from the post-flight email, the bell, or My Flights today.",
    date: "October 2, 2026",
    isoDate: "2026-10-02",
    location: "St. Petersburg, Florida",
    heroImage: {
      src: "/news/self-debrief-help.png",
      alt: "The PlaneWX Self Debrief help page, marked Every Plan, listing where the debrief shows up after you land",
      width: 812,
      height: 565,
      caption: "The Self Debrief help guide in PlaneWX.",
    },
    body: `
<p><strong>St. Petersburg, Florida. October 2, 2026.</strong> Self Debrief is now on every PlaneWX plan, Free included. It used to be a Pro Plus feature. Not anymore.</p>

<p>Here's why. The debrief is where good habits get built: how did that flight actually go, what did the weather really do, and what do you want to take into the next trip? That's a safety tool, and safety isn't premium. So every pilot gets it.</p>

<h2>What it is</h2>
<p>Your briefing supported your GO / NO-GO call. The debrief asks how it actually went, while the flight is still in your head. You work top to bottom: flight purpose, how you navigated, a rating for how you did, mental sharpness, a FRAT look-back, discipline, weather, then the phases of the flight. The stars mean how you flew, not how fun it was. It saves as you go, and it doesn't change your WX Score.</p>

<h2>Debrief it once you're on the ground</h2>
<p>You don't have to go looking for it. After you land, the post-flight review email you already get has a <strong>Debrief This Flight</strong> button. The bell at the top of the app also shows a <strong>To do</strong> item about an hour after your planned arrival. It stays until you start the debrief or mark the flight Didn't fly. Tap either one and you're in the debrief for that flight.</p>

<h2>Where to find it</h2>
<p>You can also get there yourself. Open the Profile menu and pick <strong>My Flights</strong>. On the My Flights page, choose <strong>My Debriefs</strong>.</p>

<h2>Yours by default</h2>
<p>Private notes never leave your account. Mentors, Trip Watchers, groups and your public profile never see them. A mentor or CFI sees the rest of a debrief only if you turn on <strong>Self-debrief access</strong> for that person in My Crew. It's off by default, and they can't edit your answers.</p>

<p>Self Debrief is part of PlaneWX Labs, our early access features, so it's still growing. Tell us what you'd like it to ask. The full guide is at <a href="https://app.planewx.ai/help/self-debrief">app.planewx.ai/help/self-debrief</a>.</p>

<h2>About PlaneWX</h2>
<p>Fly like it's your job. PlaneWX is the decision support system for general aviation. It gives pilots professional-grade tools and builds professional-grade habits that make flying safer. The loop is WX Score, FRAT, GO / NO-GO and Self Debrief (early access). PlaneWX never recommends GO or NO-GO. The pilot makes the call.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "aca-air-care-alliance-partnership",
    category: "Partnerships",
    title: "PlaneWX Partners with Air Care Alliance to Support Volunteer Mission Pilots",
    excerpt:
      "Compassion Flight volunteer pilots can unlock PlaneWX Pro Plus with a call sign, start a free trial, and get 30% off the annual plan for each year they're an active volunteer pilot. The partnership puts decision support behind the pilots who fly for those in need.",
    date: "September 22, 2026",
    isoDate: "2026-09-22",
    location: "St. Petersburg, Florida",
    draft: true,
    coBrand: {
      name: "Air Care Alliance",
      logo: "/partners/aca-white.svg",
      logoWidth: 369,
      logoHeight: 133,
      href: "https://aircarealliance.org",
    },
    body: `
<p><strong>DRAFT FOR REVIEW. Partner review only; not listed in the public Newsroom.</strong></p>

<p><strong>St. Petersburg, Florida, September 22, 2026.</strong> PlaneWX today announced a partnership with <a href="https://aircarealliance.org" target="_blank" rel="noopener noreferrer">Air Care Alliance</a> (ACA) to support volunteer mission pilots. Eligible Compassion Flight pilots can access PlaneWX through a dedicated volunteer offer: enter a Compassion Flight call sign, start a two-week Pro Plus trial, and receive 30% off the annual plan for each year they're an active volunteer pilot.</p>

<p>Air Care Alliance connects and supports organizations that use general aviation to help people in medical and humanitarian need. PlaneWX is the pilot&rsquo;s decision support system for go/no-go weather &mdash; a WX Score against each pilot&rsquo;s specific aircraft and personal minimums, an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework (FRAT), and a peer mentor network so planning can start up to 14 days out, not the night before.</p>

<p>Eligible pilots start at <a href="https://www.planewx.ai/volunteer?ref=ACA">www.planewx.ai/volunteer?ref=ACA</a>. A Compassion Flight call sign unlocks signup. The two-week Pro Plus trial begins from there. When the pilot continues on Pro Plus annual, they get 30% off the annual plan for each year they're an active volunteer pilot. There is no promo code to type. More on the partnership and other collaborators is at <a href="https://www.planewx.ai/partners">www.planewx.ai/partners</a>.</p>

<blockquote><p>&ldquo;I built PlaneWX to give myself a safety framework for personal and volunteer flights. Volunteer pilots give their time and money, and share the gift of private flight with people who need it. I am proud to partner with Air Care Alliance and put our Decision Support System in front of their volunteer pilots, to improve the safety of flight and to help more missions get dispatched.&rdquo;</p><cite>&mdash; Mark Wolfgang, founder of PlaneWX, Navy veteran, commercial instrument-rated pilot, and Veterans Airlift Command volunteer pilot</cite></blockquote>

<blockquote><p>&ldquo;Volunteer pilots already give extraordinary time and resources to move people who need help. Better weather decision support earlier in the planning window helps volunteer pilots go when the mission is sound, stay on the ground when it isn&rsquo;t, or move the departure to a better day or time while they still have options. I have been using PlaneWX myself since March 2026 as an early adopter, and I am glad to see it available to Compassion Flight pilots across the ACA community.&rdquo;</p><cite>&mdash; Mark Hanson, President, Air Care Alliance</cite></blockquote>

<p>PlaneWX is complementary to the electronic flight bag and official weather sources pilots already use. Its outputs are decision-support tools, not a substitute for pilot-in-command judgment.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>About Air Care Alliance</h2>
<p>Air Care Alliance is a nonprofit that supports and connects organizations and volunteer pilots who provide free air transportation for people in medical and humanitarian need. <a href="https://aircarealliance.org" target="_blank" rel="noopener noreferrer">aircarealliance.org</a></p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "why-i-built-planewx",
    category: "Company",
    title: "Why I built PlaneWX",
    excerpt:
      "I built PlaneWX so I would not kill myself and my wife. The founder essay on external pressure, personal minimums, the WX Score, the FRAT and mentor pilots.",
    date: "September 21, 2026",
    isoDate: "2026-09-21",
    location: "St. Petersburg, Florida",
    body: `
<p><em>By Mark Wolfgang, founder of PlaneWX. Originally published on <a href="https://medium.com/@markxwolfgang/i-built-an-aviation-safety-app-so-i-would-not-kill-myself-fff745833a28" target="_blank" rel="noopener noreferrer">Medium</a> on September 21, 2026. Numbers are as of that date.</em></p>

<p>I built PlaneWX selfishly so I would not kill myself and my wife. I am still building it for that reason.</p>

<p>I learned to fly at 49. I am risk averse. I aspire to fly as professionally as possible, because being a pilot is a profession. The margins are thin. The impact of risks can be catastrophic.</p>

<p>I am a founder who started as a pilot with a planning problem.</p>

<p>The core problem was timing. The weather products pilots trust most for the go/no-go call get sharp only about a day before departure, often inside the last 16 hours. By then the hotel is paid, the rental car is booked, and family is waiting. Canceling or moving the trip has already gotten expensive. So the accurate forecast arrives after the decision that mattered.</p>

<p>So the pressure to make the flight happen and to get there is very high. Friends or family on the other end, or passengers traveling with you, can add to the pressure.</p>

<p>The FAA says that these external pressures are a major causal factor in a majority of general aviation accidents.</p>

<h2>Personal Minimums</h2>

<p>Pilots are encouraged to develop personal minimums, personal standards such as:</p>

<ul>
<li>I will not fly within 20 NM of a thunderstorm.</li>
<li>I will not attempt to land at an airport if the clouds are lower than 1,000 feet above the ground.</li>
<li>I will not attempt to take off or land if the crosswind is above 15 knots.</li>
<li>If there is icing in the forecast on my route, at my altitude, I will not fly into areas of known icing unless my aircraft is certified to do so.</li>
</ul>

<p>External pressures, the need to get there despite marginal weather, cloud a pilot's judgment and cause pilots to rationalize and make poor decisions. The crosswind is 20 knots. The clouds are at 900 feet. There's some icing, but I think I can steer clear of it.</p>

<p>Ego takes over. I can handle it. It won't happen to me. I've gotten away with it before. I'll be fine.</p>

<p>I felt these external pressures soon after I received my pilot certificate.</p>

<p>My wife and I had a week-long beach vacation booked. The Airbnb cancellation policy was strict. Friends who had flown commercial were waiting on us. We wanted badly to get to the beach to relax.</p>

<p>The weather forecast the night before didn't provide the clarity I wanted. But it was too late to cancel or rearrange the trip at that point anyway. So I had to wait until the morning of for a new forecast to be published.</p>

<p>The morning forecast and live radar showed a large storm system along my planned path of travel. I was feeling the pressure to get there.</p>

<p>We took off, heading to our destination. Departing our local airport presented no threats, but that storm was in our path. I could see it clearly out the window: grey storm clouds where I needed to go. So I made the obvious choice to deviate to the right and head for blue skies.</p>

<p>I knew I needed to turn left, and I was constantly looking out the window and at the radar saying to myself, well, I'm not turning left until it's safe to do so. I knew that as long as I didn't turn left, I'd be safe. We had ample fuel on board and there were plenty of airports I could land at, take a break and wait.</p>

<p>This is when the weight of responsibility really hit me. My wife, our family and friends, and everyone we held dear were all relying on me to make the right decision. To put the external pressures and ego aside, and be smart, in order to live.</p>

<p>It was a very stressful flight, but in the end, I was able to suppress my ego and the external pressures and make smart decisions. Once the sky turned clear in the direction I needed to go, I turned left. We had an uneventful flight, and just made it to the beach before the afternoon thunderstorms arrived.</p>

<p>My realization at the time was: why aren't there longer-range weather products out there that I could rely on to adjust my plans? If I had known two or three days before my intended departure that this line of storms would potentially be there on that Friday morning, but Thursday evening was clear, I could have simply adjusted my plan to leave on Thursday and avoided the stress.</p>

<p>I realized that there actually is an abundance of localized and big-picture weather products available. In fact, it's almost overwhelming how much information is out there.</p>

<p>The problem is, it's all just raw weather products, and the synthesis and analysis is left solely up to the pilot. Weather is a big topic in pilot training, but I am not a meteorologist, and some of the most useful weather products aren't written for pilots. They're written for other meteorologists.</p>

<p>I tried to increase my studies to become smarter in meteorology, but it was pretty overwhelming, and the stakes were high if I got something wrong. The manual workload to read, comprehend, and synthesize all the information was too much, so I turned to AI for help.</p>

<p>Through a lot of experimentation, I learned that I could build software to retrieve the latest weather products as soon as they were published and hand them to an LLM, which could synthesize a big picture along my route of travel, at my altitude.</p>

<p>It could then objectively quantify the weather risk by giving me a score, derived from my personal minimums and aircraft capabilities.</p>

<p>It could refresh my weather briefing each time new weather products came out, give me a new score and show me how my trip was trending, and point me in the right direction while I still had time to reschedule. Perhaps it would be three days before planned departure, so I could have the conversation with my wife: honey, Friday morning is looking bad, we may need to leave on Thursday afternoon instead.</p>

<h2>Objective #1: Build a High-Quality Weather Briefing and WX Score</h2>

<p>The goal was a high-quality weather briefing with a quantifiable weather score, updated as soon as new forecasts or models published, with insight up to 14 days out.</p>

<p>Our weather briefing still isn't perfect. It's a hard thing to get right, but based on feedback from our pilot users, most are very happy with the quality of the weather briefing. Our average score across 1,724 briefing feedback submissions is 8.7 out of 10, and it is continually improving.</p>

<p>The weather briefing is the foundation of PlaneWX, arguably the most important part, but more elements were needed.</p>

<p>The airlines and charter companies are required to use a Safety Management System. Such a system incorporates many tools to objectively evaluate the risks and hazards of a particular flight, and one of the main tools is the FRAT, the Flight Risk Assessment Tool. A FRAT is a self-assessment that evaluates the Pilot, the Aircraft, the environmental factors, and the external pressures. The FAA training I went through for my private pilot certificate was great at teaching this in theory, but it was mostly done on paper, and to this day, most general aviation pilots don't conduct a thorough self-assessment before flying.</p>

<h2>Objective #2: The FRAT</h2>

<p>Build a smart, easy-to-use FRAT that pilots would willingly adopt to hold themselves accountable. The smart FRAT on PlaneWX would be aware of a pilot's flight history. It would present any known maintenance issues with the aircraft. It would point out environmental hazards such as bad weather, or a busy airport in complex airspace. It would identify the stacking of risks. Many accidents happen because multiple risk factors compound, not from any single risk factor.</p>

<p>It would tell a pilot: &ldquo;Hey, this flight has you arriving at night, and the cloud ceiling is right at your personal minimum of 1,000 feet, and by the way, you are landing in the mountains. We know that you live in Kansas. We know that you have not landed at night for 45 days. We know that you have not landed at a high-elevation airport for a while, despite more than 1,500 hours total time. Multiple risks are stacking against you.&rdquo;</p>

<p>Our FRAT uptake still has room to improve, and it varies by the type of aircraft on a pilot's profile.</p>

<p>In total, 1,367 FRATs have been completed by PlaneWX pilots. On confirmed flown flights, about 12% have a FRAT.</p>

<p>Among pilots with that aircraft on their profile, the share who have completed at least one FRAT is:</p>

<ul>
<li>Piston aircraft (anything from Cessna 172 trainers to high-performance Cirrus SR22s): 24.5%</li>
<li>Turboprop and turbojet aircraft: 32.5%</li>
</ul>

<p>FRAT adoption on PlaneWX is higher among pilots with turboprops and jets on their profiles than among piston pilots, and highest among TBM pilots in our turboprop group. We have 78 Daher TBM aircraft on the platform. Among turboprop types, the share of pilots who have completed at least one FRAT is:</p>

<ul>
<li>TBM pilots: 43%</li>
<li>Pilatus PC-12 pilots: 35% (smaller sample: 29 pilots)</li>
<li>Other turboprop aircraft: 27%</li>
</ul>

<p>On that same measure, Cirrus pilots sit a bit above Cessna pilots:</p>

<ul>
<li>Cirrus pilots: 27%</li>
<li>Cessna pilots: 22%</li>
<li>Other piston aircraft: 25%</li>
</ul>

<p>My goal is to provide a systematized, repeatable process for pilots to conduct a self-assessment of flight risk, and to normalize and increase the use of a FRAT in preflight planning. We have a ways to go, and I myself am not perfect at conducting a FRAT for every single flight. Sometimes I forget.</p>

<p>Something else I realized early on after getting my pilot certificate was that I would often call a friend for advice before making my go/no-go decision. I needed a second set of eyes: a more experienced pilot to look at the weather, my route, and my aircraft, and give me their opinion.</p>

<p>The problem was, I only had two or three other pilot friends I could call, so I was relying on them being available at 6 AM on a Saturday morning when I was trying to make my decision. Only one of my friends flew the same aircraft I did, so he understood the capabilities and limitations of my plane, but he was not as experienced as my other friend. And that friend didn't know my plane.</p>

<h2>Objective #3: Mentor Pilots</h2>

<p>Build a mentor matchmaking network on PlaneWX so users could be rapidly matched with volunteer mentor pilots who understood their experience level, their concerns, their plane, and the environment they were about to enter, and could give high-quality advice. I am still the pilot in command, and I still make the final call, but I am open to hearing the opinion of a pilot more experienced than me.</p>

<p>So I built a robust mentor matchmaking service on PlaneWX so no pilot ever has to make the decision alone. A pilot looking at a concerning weather briefing can click a button that reads Need Help Now, which broadcasts a request by text message to the mentor pilots who have marked themselves available at that date and time. The mentor pilot can see the exact same weather briefing, review the pilot's FRAT, and then choose whether to mentor the pilot.</p>

<p>I have used this service myself several times, and it works. I also watched a newly minted pilot use it. His WX Score was sitting at 0%, but he wanted to fly his wife to their vacation home several states away, so he clicked the Need Help Now button. I'm a mentor, so I received a text that read something like:</p>

<blockquote><p>Bill has an urgent mentor request for flight KSQL to KSEZ. Here's a link to his briefing. Don't accept this mentor request unless you can talk with him in the next 30 mins.</p></blockquote>

<p>I chose to wait and watch. While I could possibly have mentored this pilot, I don't have the most experience with coastal marine layers, and I wanted to see if another mentor would accept the request. A few minutes went by, and a match was made. They had their discussion, and when I checked FlightAware later that day, I saw that the pilot had made the flight safely. It worked!</p>

<p>For whatever reason, use of the mentor service is very low, less than 1% of all confirmed flights. This is another area I want to see improve. In my view, almost everyone can use a mentor on some of their low-scoring flights. I have likely used the service more than anyone else on the platform, and I don't say this to brag. I am very open and willing to hear others' opinions.</p>

<p>I want to normalize the use of mentors in general aviation.</p>

<h2>A Decision Support System</h2>

<p>These three features, the high-quality quantified weather briefing, the FRAT, and the mentor matchmaking service, became what I call a pilot Decision Support System for general aviation.</p>

<p>I believe pilots who use a decision support system such as PlaneWX are safer pilots. Our aviation insurance partner, 5X5, agrees: PlaneWX Pro Plus members are eligible for up to 10% off their annual aircraft insurance premium, subject to 5X5's underwriting. Our interests align perfectly.</p>

<p>I started building PlaneWX in 2024, went full time in early November 2025, and launched it publicly on March 1, 2026. Today it has 2,200+ pilots in 35 countries around the world.</p>

<p>Yes, we have paid tiers of service, but the basic decision support system is free. I refuse to charge pilots money to use the decision support system. Free users get the same high-quality weather briefing, the FRAT, and the mentor matchmaking service as paid users. They just don't get a lot of the automation and advanced features not related to safety of flight.</p>

<p>My goal with PlaneWX is to make a measurable impact on general aviation safety by equipping non-professional pilots with professional-grade tools, and to normalize the use of the FRAT and mentors when conditions look sub-par.</p>

<h2>About the Author</h2>

<p>Mark Wolfgang is the founder of PlaneWX and a commercial, multi-engine, instrument-rated pilot. He learned to fly at 49 after selling his information security company, progressed from a Diamond DA40 to a Cirrus SR22T and now a TBM 900, and built PlaneWX as a pilot decision support system so he would not kill himself, his wife, or the people who fly with him. He has logged over 1,000 hours of flight time in a little over two years.</p>

<p>He is a U.S. Navy veteran and flies volunteer missions for <a href="https://www.veteransairlift.org/" target="_blank" rel="noopener noreferrer">Veterans Airlift Command</a>. He documents his flying on YouTube at <a href="https://www.youtube.com/@markflieshigh" target="_blank" rel="noopener noreferrer">Mark Flies High</a>. More about Mark and PlaneWX on the <a href="/about">About page</a>.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the decision support system for general aviation. It gives pilots professional-grade tools and instills professional-grade habits that make flying safer. 2,200+ pilots in 35 countries use PlaneWX. Fly like it's your job. <a href="https://www.planewx.ai">www.planewx.ai</a></p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "frat",
    category: "Product",
    title: "PlaneWX FRAT Is Live",
    excerpt:
      "PlaneWX autocalculates day/night, unfamiliar destinations, airport environment signals, runway notes, and briefing weather into FRAT. When risks stack, you see it. You still decide. Help at app.planewx.ai/help/frat.",
    date: "September 16, 2026",
    isoDate: "2026-09-16",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; September 16, 2026 &mdash;</strong> PlaneWX FRAT is live. FRAT is the product name for flight risk assessment in PlaneWX. Underneath it sits the FAA&rsquo;s PAVE framework (Pilot, Aircraft, enVironment, External). PAVE is the foundation. FRAT is how you work it.</p>

<p>PlaneWX autocalculates many of the inputs so you are not starting from a blank form. Day or night comes from planned departure and arrival against local solar. Unfamiliar destination comes from your flown history. Airport environment signals appear when a source supports them (volume, SID/STAR, seasonal, training-heavy). When there is no source, those signals stay silent. Runway notes are checked against your mins. Weather stays tied to the briefing for the trip you are actually flying.</p>

<p>When risks start stacking, PlaneWX surfaces it. Elevated factors can trip a three-strikes, elevated-factor stacking banner so you see the pile-up in one place. There is no auto NO-GO. You still decide. The point is a thorough, intentional self-assessment: work TEAM mitigations, keep the PAVE model underneath, and own the call as pilot in command.</p>

<p>The in-app guide is at <a href="https://app.planewx.ai/help/frat">app.planewx.ai/help/frat</a>.</p>

<p>PlaneWX is complementary to the electronic flight bag and official weather sources. Its outputs are decision-support tools, not a substitute for pilot-in-command judgment.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "skydemon-share",
    category: "Product",
    title: "Share a SkyDemon Route into PlaneWX",
    excerpt:
      "Bring a SkyDemon route into PlaneWX as a trip — Share, .flightplan, or paste — without retyping. Help at app.planewx.ai/help/route-paste.",
    date: "September 15, 2026",
    isoDate: "2026-09-15",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; September 15, 2026 &mdash;</strong> PlaneWX now takes a <a href="https://www.skydemon.aero/" target="_blank" rel="noopener noreferrer">SkyDemon</a> route and opens it as a trip &mdash; without making you type the route twice.</p>

<p>Share from SkyDemon, send a <code>.flightplan</code> file, or paste the route. Either way, the trip opens prefilled. That is a handoff, not a briefing. You still pick the date, the airplane, and the flight rules, then run the weather.</p>

<p>The in-app walkthrough is at <a href="https://app.planewx.ai/help/route-paste">app.planewx.ai/help/route-paste</a>.</p>

<p>PlaneWX is complementary to the electronic flight bag. <a href="https://www.skydemon.aero/" target="_blank" rel="noopener noreferrer">SkyDemon</a> remains the place many pilots build the route. PlaneWX is the decision support on that same route.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "visibility-in-meters",
    category: "Product",
    title: "Show Visibility in Meters",
    excerpt:
      "A new preference for pilots who brief in meters. Ceiling stays in feet. The WX Score does not change.",
    date: "September 9, 2026",
    isoDate: "2026-09-09",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; September 9, 2026 &mdash;</strong> PlaneWX now lets you show visibility in meters.</p>

<p>Profile &rarr; Preferences &rarr; Show visibility in meters. Off by default.</p>

<p>When it is on, visibility labels use ICAO METAR meter reporting &mdash; four digits under 10 km, rounded down. Below 50 m reads 0000. Below 800 m steps in 50s. Below 5,000 m steps in 100s. Below 10 km steps in 1,000s. At 10 km and above you see 9999 / 10+ km.</p>

<p>Ceiling stays in feet. Scoring and the personal minimums you stored stay in statute miles. This is display only.</p>

<p>The scale is sourced from ICAO METAR practice. Built for European users who asked for it &mdash; including Sven.</p>

<p>Now live for every account.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "tbm-boldface-ga-customs-app-store",
    category: "Product",
    title: "PlaneWX Ships Two Free Apps on the App Store",
    excerpt:
      "TBM Boldface and GA Customs are free on the App Store. Memory items for TBM pilots, and U.S. Airport of Entry hours, fees, and South Arrival for crossings.",
    date: "September 8, 2026",
    isoDate: "2026-09-08",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; September 8, 2026 &mdash;</strong> PlaneWX today released two free companion iOS apps on the App Store. Both are free of charge. No login. No account setup. No personal information collected.</p>

<p><a href="/boldface"><strong>TBM Boldface</strong></a> is for TBM memory items. Study, test, and chair-fly the procedures before the airplane asks. Free on the App Store: <a href="https://apps.apple.com/us/app/tbm-boldface/id6804532133" target="_blank" rel="noopener noreferrer">apps.apple.com/us/app/tbm-boldface/id6804532133</a> and on the site at <a href="/boldface">/boldface</a>.</p>

<p><a href="/ga-customs"><strong>GA Customs</strong></a> is for general aviation pilots who need U.S. Airport of Entry hours, notice, and fees. It works offline. Tap to call the port. Pilot reviews. Coming back from Canada, Mexico, the Caribbean, or anywhere else, it helps you find a customs airport and plan the first landing.</p>

<p><strong>South Arrival.</strong> If you are coming from the south and you do not have an overflight exemption, the first landing has to be a designated airport. Those airports are the CBP list in 19 CFR 122.24. From Canada or the north, you do not need that permit, and there is no designated list. User-fee airports come from the CBP list in 19 CFR 122.15. Always confirm with the airport. Hours and procedures come from U.S. Customs and Border Protection. Always verify with CBP before you fly.</p>

<p>GA Customs on the App Store: <a href="https://apps.apple.com/us/app/ga-customs/id6758804419" target="_blank" rel="noopener noreferrer">apps.apple.com/us/app/ga-customs/id6758804419</a> and on the site at <a href="/ga-customs">/ga-customs</a>.</p>

<p>Both apps are listed at <a href="/apps">/apps</a>. They are brought to you by PlaneWX. PlaneWX remains the pilot&rsquo;s decision support system for go/no-go weather. Complementary to the electronic flight bag and official weather sources. Outputs are decision-support tools, not a substitute for pilot-in-command judgment.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "free-apps-testflight-boldface-ga-customs",
    category: "Product",
    title: "PlaneWX Launches Two Free Apps on TestFlight",
    excerpt:
      "TBM Boldface and GA Customs are in TestFlight beta now, free of charge — memory items for TBM pilots, and U.S. Airport of Entry hours & fees.",
    date: "August 25, 2026",
    isoDate: "2026-08-25",
    location: "St. Petersburg, Florida",
    body: `
<p>Both apps are now on the App Store &mdash; <a href="https://apps.apple.com/us/app/tbm-boldface/id6804532133" target="_blank" rel="noopener noreferrer">TBM Boldface</a> and <a href="https://apps.apple.com/us/app/ga-customs/id6758804419" target="_blank" rel="noopener noreferrer">GA Customs</a>. See <a href="/news/tbm-boldface-ga-customs-app-store">PlaneWX Ships Two Free Apps on the App Store</a>.</p>

<p><strong>St. Petersburg, Florida &mdash; August 25, 2026 &mdash;</strong> PlaneWX today launched two free companion iOS apps for GA pilots. Both are in TestFlight beta, and both are free of charge.</p>

<p><a href="/boldface"><strong>TBM Boldface</strong></a> is built for TBM memory items &mdash; study, test, and chair-fly the procedures before the airplane asks. Join the public TestFlight beta at <a href="https://testflight.apple.com/join/T5VnWRgb" target="_blank" rel="noopener noreferrer">testflight.apple.com/join/T5VnWRgb</a>.</p>

<p><a href="/ga-customs"><strong>GA Customs</strong></a> covers U.S. Airport of Entry hours and fees for pilots planning a crossing. Join the public TestFlight beta at <a href="https://testflight.apple.com/join/WnAf8xTj" target="_blank" rel="noopener noreferrer">testflight.apple.com/join/WnAf8xTj</a>.</p>

<p>TestFlight is Apple&rsquo;s free app for installing iOS betas before they are on the App Store. Open an invite on iPhone or iPad and TestFlight installs the app.</p>

<p>Both apps are listed together at <a href="/apps">planewx.ai/apps</a>. They are brought to you by PlaneWX.</p>

<p>PlaneWX remains the pilot&rsquo;s decision support system for go/no-go weather &mdash; complementary to the electronic flight bag and official weather sources pilots already use. Its outputs are decision-support tools, not a substitute for pilot-in-command judgment.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "5x5-aviation-insurance-exclusive-partner",
    category: "Partnerships",
    title: "PlaneWX Names 5X5 Aviation Insurance Its Exclusive Insurance Partner",
    excerpt:
      `Verified PlaneWX Pro Plus members are eligible for risk-based premium credits through 5X5's Safety Rewards program. ${FIVE_X_FIVE_SEES_LINE}`,
    date: "August 17, 2026",
    isoDate: "2026-08-17",
    location: "St. Petersburg, Florida",
    coBrand: {
      name: "5X5 Aviation Insurance",
      logo: "/logos/5x5-wordmark-white.webp",
      logoWidth: 1000,
      logoHeight: 327,
      href: "https://www.5x5insurance.com",
    },
    body: `
<p><strong>St. Petersburg, Florida &mdash; August 17, 2026 &mdash;</strong> PlaneWX, the pilot&rsquo;s decision support system, today named <a href="https://www.5x5insurance.com" target="_blank" rel="noopener noreferrer">5X5 Aviation Insurance</a> its exclusive insurance partner. Verified PlaneWX Pro Plus members are eligible for risk-based premium credits through 5X5&rsquo;s Safety Rewards program &mdash; recognition, in the underwriting process, of the preparation pilots already do before they fly. <a href="/privacy#insurance-partners">${FIVE_X_FIVE_SEES_LINE}</a></p>

<p>PlaneWX was built for the gap every EFB leaves open. TAFs cover about 24 hours, and most trips are planned well before that. PlaneWX synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums into a WX Score, feeds that briefing into an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network so no one has to make a hard go/no-go call alone. That picture is available up to 14 days out.</p>

<blockquote><p>&ldquo;PlaneWX doesn&rsquo;t tell you not to fly. It gives you the information to make that decision yourself &mdash; days earlier, when you still have options. 5X5 is the first insurer I&rsquo;ve seen that treats that kind of preparation as something worth underwriting.&rdquo;</p><cite>&mdash; Mark Wolfgang, founder of PlaneWX, a Navy veteran and commercial instrument-rated pilot</cite></blockquote>

<p>Verified PlaneWX Pro Plus members earn a 5% risk-based premium credit at quote and bind, subject to 5X5 underwriting guidelines. At renewal, members who continue their PlaneWX Pro Plus membership may receive additional credit available for pilots who use the platform on at least 75% of their flights. Eligible pilots can receive up to 10% in total premium credits through the program. All credits are risk-based, trace to a documented loss-mitigation rationale, and are subject to 5X5&rsquo;s underwriting guidelines and applicable filings.</p>

<p>The partnership rewards using the process. <a href="/privacy#insurance-partners">${FIVE_X_FIVE_SEES_LINE}</a></p>

<blockquote><p>&ldquo;We believe the way a pilot prepares and operates tells us something about risk. PlaneWX gives pilots another tool to make better decisions before they fly, and our job is to recognize that behavior in the underwriting process. Safe and smart is how we describe our policies.&rdquo;</p><cite>&mdash; Doug Tibbs, Managing Director of 5X5 Aviation Insurance</cite></blockquote>

<p>PlaneWX is complementary to the tools pilots already use. It does not replace an electronic flight bag or an official weather source, and its outputs are decision-support tools rather than a substitute for pilot-in-command judgment. What it does is the synthesis those tools leave to the pilot &mdash; against this aircraft, these minimums, this route &mdash; early enough that a change of plan is still a change of plan, not a last-minute call with bags packed.</p>

<p>PlaneWX does not evaluate, recommend, or warrant the suitability of any insurance product for any pilot, and receives no compensation tied to the sale, quotation, or renewal of any insurance policy. PlaneWX members remain free to insure with any carrier they choose. 5X5 and PlaneWX have a paid co-marketing relationship supporting joint safety content.</p>

<p>Pilots can learn more at <a href="https://www.planewx.ai">www.planewx.ai</a>. Coverage and credits are available through 5X5 at <a href="https://www.5x5insurance.com" target="_blank" rel="noopener noreferrer">www.5x5insurance.com</a>, subject to eligibility and underwriting guidelines. The two companies will also publish joint content on weather and better decision-making, including a video series and a quarterly newsletter.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>About 5X5 Aviation Insurance</h2>
<p>5X5 Aviation Insurance is an aviation insurance service company headquartered in Minneapolis, Minnesota. With a data-driven, direct-to-consumer model, 5X5 provides coverage to pilots and owners of fixed-wing, high-performance aircraft in 38 states and plans to expand underwriting to all 48 contiguous states. 5X5 writes on AM Best A- (Excellent) rated paper, backed by strong financial reserves and full compliance with all capitalization and regulatory requirements. 5X5 Aviation Insurance is an Invenshure-built company. <a href="https://www.5x5insurance.com" target="_blank" rel="noopener noreferrer">www.5x5insurance.com</a></p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "pro-plus-launch",
    category: "Product",
    title: "PlaneWX Launches Pro Plus",
    excerpt:
      `A new plan for pilots who fly enough that the briefing should follow the airplane — Ground Protection, Auto-Brief, a pre-flight text, and eligibility for 5X5's risk-based premium credits. ${FIVE_X_FIVE_SEES_LINE}`,
    date: "August 17, 2026",
    isoDate: "2026-08-17",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; August 17, 2026 &mdash;</strong> PlaneWX today launched Pro Plus, a new plan for pilots who fly enough that weather intelligence should follow the airplane, not the other way around.</p>

<p>Pro Plus is the same decision support system &mdash; a WX Score against your aircraft and your personal minimums, an integrated risk assessment built on the FAA&rsquo;s PAVE framework, and a mentor who can see the full briefing. What changes is the busywork. The briefing follows the flight you actually filed. A text reaches you on the walk out. And someone is watching the airplane when you are not.</p>

<p><strong>Ground Protection</strong> watches the weather at your parked airplane and texts you before hail, damaging wind, or freezing rain gets there. You do not have to remember to check.</p>

<p><strong>Auto-Brief</strong> means filing a flight plan is the trigger. If you already built a briefing, PlaneWX finds it, updates it to the time you actually filed, and refreshes it. If you never got around to building one, it creates it. Think about the normal morning: you brief an 0800 departure the night before, something slips, and you file 0900. Until now that meant going back in and waiting on a new briefing. Now the briefing follows the flight plan you filed.</p>

<p><strong>Pre-Flight Text</strong> sends your WX Score and the go/no-go picture about 30 minutes before departure, while you&rsquo;re walking out to the airplane.</p>

<p><strong>On-Demand Briefing Refresh</strong> lets you pull fresh weather when you want it, instead of waiting on a schedule.</p>

<p><strong>Contract Fuel Pricing</strong> and <strong>Briefed Fuel Stops</strong> apply the fuel programs you already belong to, so the stop we recommend is the one that actually saves you money.</p>

<p><strong>PlaneWX Labs</strong> is early access to what we&rsquo;re still building &mdash; including Pilot Debrief, which closes the loop after the flight: plan it, fly it, write down what you learned. Labs features are beta, and we label them that way in the app.</p>

<p>Pro Plus also raises the ceiling: 25 monitored flights, 10 aircraft, unlimited saved routes, and 25 Corridor Watch routes.</p>

<p>The same day, <a href="/news/5x5-aviation-insurance-exclusive-partner">5X5 Aviation Insurance named PlaneWX its exclusive insurance partner</a>. Verified Pro Plus members are eligible for risk-based premium credits through 5X5&rsquo;s Safety Rewards program &mdash; 5% at quote and bind, with more available at renewal for members who stay on the plan and use it. Credits are subject to 5X5&rsquo;s underwriting guidelines. PlaneWX does not sell insurance and receives no compensation tied to any policy. <a href="/privacy#insurance-partners">${FIVE_X_FIVE_SEES_LINE}</a></p>

<p>Pro Plus is $29.99 a month or $249 a year. Through October 1, annual plans can be locked for two years &mdash; Pro Plus is $498 for 24 months. After October 1 that option goes away. Existing locks are honored. Pro and Casual are still there. Safety is not a premium feature: every briefing uses the same engine. We limit how much you can use PlaneWX, not how well it works.</p>

<p>Pilots can start at <a href="https://www.planewx.ai">www.planewx.ai</a>. PlaneWX is complementary to the electronic flight bag and official weather sources pilots already use. Its outputs are decision-support tools, not a substitute for pilot-in-command judgment.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "per-airport-personal-minimums",
    category: "Product",
    title: "Personal Minimums per Airport",
    excerpt:
      "Home field and a hard strip are not the same standard. Set ceiling, visibility, and crosswind per airport so the briefing scores that field honestly. Help at app.planewx.ai/help/personal-minimums.",
    date: "August 16, 2026",
    isoDate: "2026-08-16",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; August 16, 2026 &mdash;</strong> PlaneWX now supports personal minimums per airport. The briefing uses that airport&rsquo;s mins when a row exists, not only a single global set.</p>

<p>One global set is a compromise. Set it to the easy home field and a mountain strip, coastal field, or short one-way runway scores too generously. Set it to the hard field and every routine home trip looks like a no-go. Night into an unfamiliar Class B is not the same risk as a daylight pattern at home. A short runway with a higher personal bar deserves its own numbers.</p>

<p>What you can set per airport: ceiling (VFR and IFR, comfort/soft and max/hard), visibility (VFR and IFR, comfort/soft and max/hard), and crosswind (comfort/soft and max/hard). Turbulence and icing stay global. Storm avoidance stays global. Leave a field blank and it inherits your global or aircraft limit. Cap is 25 airports. Find it under Profile &rarr; Minimums &rarr; Airport-specific minimums. When a briefing scores departure or arrival weather and a row exists for that airport, those mins apply.</p>

<p>The in-app guide is at <a href="https://app.planewx.ai/help/personal-minimums">app.planewx.ai/help/personal-minimums</a>.</p>

<p>PlaneWX is complementary to the electronic flight bag and official weather sources. Its outputs are decision-support tools, not a substitute for pilot-in-command judgment.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "foreflight-share-to-planewx",
    category: "Product",
    title: "Send a ForeFlight Plan to PlaneWX Without Retyping",
    excerpt:
      "On iPhone, ForeFlight’s Send To sheet can hand the route to PlaneWX. On any device, paste still works. Either way, the trip opens prefilled — it does not brief itself.",
    date: "August 12, 2026",
    isoDate: "2026-08-12",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; August 12, 2026 &mdash;</strong> PlaneWX now takes a flight plan out of ForeFlight without making you type the route twice. On iPhone, use ForeFlight&rsquo;s <strong>Send To</strong> sheet and pick PlaneWX. The app extracts the plan &mdash; route text, a Flight Documents PDF, or GPX &mdash; and opens <strong>Watch a New Trip</strong> already filled in.</p>

<p>That is a handoff, not a briefing. You still pick the date, the airplane, and the flight rules, then run the weather. PlaneWX does not file the flight, and it does not auto-brief on share.</p>

<p>ForeFlight&rsquo;s Share FPL web link is still behind ForeFlight&rsquo;s login wall, so that path is not supported. If Send To is not on the phone you have, paste the route string into New Trip the way you already can from ForeFlight, Garmin Pilot, or a printed plan. Airways get stripped. Origin and destination fill from the first and last fix &mdash; including international routes.</p>

<p>Long multi-leg navlogs can exceed the share payload. If that happens, paste the route instead. The in-app walkthrough is at <a href="https://app.planewx.ai/help/route-paste">app.planewx.ai/help/route-paste</a>.</p>

<p>PlaneWX is complementary to the electronic flight bag. ForeFlight remains the place many pilots build the route. PlaneWX is the decision support on that same route &mdash; a WX Score against this airplane and these minimums, early enough that a change of plan is still a change of plan.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "ifr-wx-score-on-vfr-briefing",
    category: "Product",
    title: "The Same Weather, Scored as IFR",
    excerpt:
      "If you are instrument-rated and the airplane is IFR-certified, a VFR WX Score crushed by ceilings is not the whole story. PlaneWX now shows the IFR number on the same briefing — and lets you switch the leg with one tap.",
    date: "August 12, 2026",
    isoDate: "2026-08-12",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; August 12, 2026 &mdash;</strong> A VFR WX Score in the basement is often ceilings and visibility, not ice or storms. If you are instrument-rated and the airplane is IFR-certified, that number is answering the wrong rules. PlaneWX now shows what the same weather scores under IFR &mdash; on the briefing you already have.</p>

<p>The idea came from Wayne (<a href="https://app.planewx.ai/pilot/waynemcc">@waynemcc</a>), a PlaneWX mentor: a second number on the same weather, not a second briefing, and not a silent rules change.</p>

<p>When it qualifies, a green <strong>X% if IFR*</strong> appears next to the VFR WX Score. The asterisk is the currency note. PlaneWX assumes you are instrument current. It does not check.</p>

<p>All four have to be true, or you will not see it:</p>
<ul>
<li>The leg is VFR</li>
<li>Your pilot profile has an instrument rating</li>
<li>The aircraft is marked IFR-certified</li>
<li>IFR would actually help &mdash; at least 20 points, and at least 20 of those points from ceiling, visibility, or IMC rules, not from ice, turbulence, or storms that still apply</li>
</ul>

<p>Switch to IFR &amp; re-brief on the briefing or in Path to Favorable. Confirm, and that leg becomes IFR at that score. Ice, turbulence, and convection still count. Filing IFR does not erase a thunderstorm.</p>

<p>Owner-only. Shared, public, and group views never show the dual score or the switch. It does not flip you automatically.</p>

<p>The in-app guide is at <a href="https://app.planewx.ai/help/switch-to-ifr">app.planewx.ai/help/switch-to-ifr</a>.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "international-pilots",
    category: "Product",
    title: "PlaneWX Works Worldwide — and We Keep Adding What Each Country Needs",
    excerpt:
      "Pilots in 30 countries are using PlaneWX, with briefings filed in 35. The briefing is not a U.S. product with a few extras bolted on. When a new country shows up, we add the products that route actually needs.",
    date: "August 11, 2026",
    isoDate: "2026-08-11",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; August 11, 2026 &mdash;</strong> PlaneWX is used by pilots in 30 countries, with briefings filed in 35. That is not a U.S. tool that happens to accept a foreign ICAO code. Any four-letter ICAO airport can be a departure or an arrival. The briefing is built for that route.</p>

<p>Outside the continental U.S., ECMWF is the primary global model &mdash; winds, temperature, and icing on a grid that covers the planet. International SIGMETs for severe turbulence, icing, volcanic ash, and tropical cyclones are checked against the corridor. U.S.-only products such as G-AIRMETs and WPC discussions drop off so the briefing is not full of empty American sections. When both airports sit outside FAA jurisdiction, a regulatory context block names the rule set that applies: EASA, Transport Canada, or ICAO Annex 2 VFR minima.</p>

<p>The customizations keep coming because the pilots keep writing. Canada is the largest group outside the United States. Those routes pick up Environment Canada&rsquo;s HRDPS where the domain covers the flight, and Canadian RSC runway reports map to the same RWYCC 0&ndash;6 scale as U.S. FICON. Europe gets Germany&rsquo;s DWD models &mdash; ICON EU at 7 km and ICON D2 at 2 km &mdash; and, as of today, M&eacute;t&eacute;o-France AROME at 2.5 km on western European routes where both endpoints qualify. AROME does not replace ICON. On a qualifying London or Paris leg you can have five independent icing models instead of two globals. ICON D2 is the one that sees Alpine lenticulars and valley fog the coarse grids miss. European briefings also get a GRAMeT cross-section along the actual route and time.</p>

<p>Regional wind names are in the engine when they matter: F&ouml;hn, Bora, Mistral, Tramontane, Chinook, Norwester, Zonda. Tropical cyclones within 500 NM of the path are flagged. Worldwide navaids resolve. You can paste an international route string and the Mexican, Canadian, and Caribbean fixes come with it.</p>

<p>We are not done. A new country is an invitation, not a corner case. Email what the briefing is missing and we will go find the product that country actually files. Some things are still U.S.-only &mdash; Ground Protection evaluation is U.S. airports, and international NOTAMs are not in the briefing yet. Always supplement with the local AIS, the AIP, and the MET office that owns that airspace. The WX Score was calibrated on U.S. flights; treat the international number as a strong indicator, not a certified measurement.</p>

<p>Alaska, Hawaii, Puerto Rico, and the Pacific territories stay FAA jurisdiction. You get the domestic briefing, not the international caveats.</p>

<p>The in-app guide is at <a href="https://app.planewx.ai/help/international-airports">app.planewx.ai/help/international-airports</a>. Pilots can start at <a href="https://www.planewx.ai">www.planewx.ai</a>.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "forecast-office-on-briefing",
    category: "Product",
    title: "Your Forecast Office, In Your Own Briefing",
    excerpt:
      "Four times a day a meteorologist at your NWS office writes what they think the weather is doing and why. PlaneWX now puts that office — and their own sentence — on the home airport card, the morning digest, and the briefing.",
    date: "August 9, 2026",
    isoDate: "2026-08-09",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; August 9, 2026 &mdash;</strong> A TAF will tell you the wind shifts at 18Z. It will not tell you the forecaster thinks the front may stall before it gets to you. That sentence lives in the Area Forecast Discussion &mdash; the product almost nobody reads. PlaneWX now reads all 123 of those discussions and puts your office on the briefing.</p>

<p>This is part of Synoptic Intelligence&trade;, and it is on every plan, including Free.</p>

<p>On the home airport card you get the boundary your office is tracking and where it stands: approaching, moving through, or already past. Underneath it, the forecaster&rsquo;s own sentence, quoted. If that text is not in the published discussion, the quote is dropped rather than shown. The card carries issuance age, and it shifts to past tense once a newer discussion has replaced it. The office name links to that office&rsquo;s weather.gov page so you can read the whole thing.</p>

<p>Frontal timing in the briefing now comes from the office responsible for your airport, resolved against your departure time &mdash; not against the moment you hit refresh, and not against a generic guess about how fast fronts move. A front approaching this afternoon may already be past by tomorrow&rsquo;s departure, and the briefing says so. Departure-window suggestions are framed around that boundary: leave ahead of it, or wait for it to clear. The morning digest carries the same read.</p>

<p>A front near your airport is not a front coming to your airport. Forecasters write about boundaries they expect to stall, weaken, or slide by to the north. PlaneWX now reads whether the office actually expects it to reach their area. When they do not, the briefing describes the day-to-day airmass change instead of putting you on the wrong side of a line that never passes.</p>

<p>Coverage is every office that issues an Area Forecast Discussion: the continental U.S., Alaska, Hawaii, Puerto Rico, the U.S. Virgin Islands, Guam, and American Samoa.</p>

<p>The in-app guide is at <a href="https://app.planewx.ai/help/forecast-office">app.planewx.ai/help/forecast-office</a>.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "live-radar-convective-score",
    category: "Product",
    title: "Live Radar Now Changes the Thunderstorm Score",
    excerpt:
      "Models answer whether storms could fire. MRMS radar answers whether they are on your path right now. When the corridor is empty, that thunderstorm deduction can go away — CONUS, near-term, and only downward.",
    date: "July 29, 2026",
    isoDate: "2026-07-29",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; July 29, 2026 &mdash;</strong> A loaded airmass is not the same thing as storms on your route. PlaneWX already scored thunderstorms from the models. As of today, live radar from NOAA&rsquo;s Multi-Radar/Multi-Sensor mosaic can change that number &mdash; but only in one direction, and only when it has actually looked at the corridor you fly.</p>

<p>Convective Watch now shows two badges on the same segment bar: what the atmosphere supports, and what is painting. Model is potential. Radar is now. When they disagree and radar is the more credible of the pair, the route-coverage thunderstorm deduction can come down. If the corridor is quiet, that deduction can go to zero instead of leaving a few points behind on a clear day.</p>

<p>Quiet is strict. Nothing at or above 30 dBZ within 10 nautical miles of the course, no lightning, and nothing at 45 dBZ there in the past hour. A single moderate cell on your path is not quiet. Radar never adds a thunderstorm deduction. Convective SIGMETs, TAF and METAR thunderstorms, and your personal-minimum hard limits are untouched. A quiet corridor cannot undo a ceiling that has already grounded the flight.</p>

<p>Radar is a nowcast, not a 14-day forecast. It attaches when part of the flight falls inside roughly the next two hours, the route has MRMS coverage &mdash; the continental U.S. and nearby mosaic &mdash; and the image is fresher than 20 minutes. Farther out, the models keep the call. If radar has seen less than 70 percent of the route points, it does not get to vouch for the rest.</p>

<p>This is not a crystal ball. It is the difference between &ldquo;the airmass could support storms&rdquo; and &ldquo;the scope is empty on the path you will actually fly.&rdquo;</p>

<p>The in-app guide is at <a href="https://app.planewx.ai/help/live-radar">app.planewx.ai/help/live-radar</a>.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "oshkosh-wildfire-smoke",
    category: "Product",
    title: "Wildfire Smoke on the Briefing — and 104 Journeys Into Oshkosh",
    excerpt:
      "Smoke can wreck VFR visibility a long way from the fire, while both METARs still look fine. PlaneWX now scores that corridor. During AirVenture week, 104 PlaneWX journeys were planned into Wittman Regional.",
    date: "July 21, 2026",
    isoDate: "2026-07-21",
    location: "Oshkosh, Wisconsin",
    heroImage: {
      src: "/news/oshkosh-flight-map.png",
      alt: "Map of PlaneWX journeys converging on Oshkosh, colored by WX Score",
      width: 1024,
      height: 860,
      caption:
        "PlaneWX journeys into Wittman Regional (KOSH). Color is WX Score. Solid lines are flown (ADS-B); dashed are planned.",
    },
    body: `
<p><strong>Oshkosh, Wisconsin &mdash; July 21, 2026 &mdash;</strong> EAA AirVenture is underway, and 104 PlaneWX journeys are on the map into Wittman Regional. That is not a claim that we got anyone here. Those pilots planned the trip, ran the briefing, and made the call. The map is the community looking at the same week from every coast.</p>

<p>A lot of those routes crossed wildfire smoke. METARs at departure and arrival can still look VFR while the corridor between them is haze. You need to see the ground and the next waypoint. As of July 15, PlaneWX samples smoke along the route so that problem shows up before you are airborne.</p>

<p>When NOAA&rsquo;s Hazard Mapping System detects smoke near the route, a plume draws on the map. Corridor points show estimated visibility where particulate data exists. The briefing names severity, how much of the route is affected, and the lowest estimated visibility. For VFR, that visibility is scored against your personal minimums &mdash; the same soft and hard limits you already use at the airports, applied en-route. Below the hard minimum, the briefing marks a hard-limit exceedance and the breakdown names en-route smoke. Between soft and hard is a caution on the same curve, not a separate smoke scale. You need a VFR visibility hard minimum on file for smoke to produce a NO-GO. Soft-only profiles still see the overlay.</p>

<p>IFR flights still show the smoke. Smoke alone does not change an IFR WX Score. Instrument rules are not visibility-limited the same way.</p>

<p>The push to treat smoke as a first-class input came from Steve, <a href="https://www.youtube.com/@FlightChops" target="_blank" rel="noopener noreferrer">FlightChops</a>, PlaneWX&rsquo;s YouTube partner. He walked through it in <a href="https://www.youtube.com/watch?v=EJ5s4XzmQ2M" target="_blank" rel="noopener noreferrer">this video</a>. A YouTube video does not make a go/no-go. The score does not either. It puts the plume on the same briefing as the rest of the weather, against the minimums you set.</p>

<p>Data is NOAA HMS plume outlines plus PM2.5 where we have it. Plumes are broad. They can extend past the air that is actually thick. Always look out the window, and always use the official weather you already file with.</p>

<p>If you are on the field this week: Mark Wolfgang is giving <a href="https://events.rdmobile.com/Sessions/Details/3567392" target="_blank" rel="noopener noreferrer">Advanced Aviation Risk Management</a> tomorrow, Wednesday, July 22, 4:00&ndash;5:15 p.m. CDT, Forum Stage 10. Meetup at 11 a.m. at Flyte Booth 337. Details at <a href="https://www.planewx.ai/osh">planewx.ai/osh</a>.</p>

<p>The in-app guide is at <a href="https://app.planewx.ai/help/wildfire-smoke">app.planewx.ai/help/wildfire-smoke</a>.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "ground-protection",
    category: "Product",
    title: "Ground Protection Watches the Airplane After You Land",
    excerpt:
      "A briefing card answers whether the destination ramp is safe to leave the airplane on. Then, if you want it, texts keep watching — and you can tell PlaneWX hangar, ramp, or home from your phone.",
    date: "July 16, 2026",
    isoDate: "2026-07-16",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; July 16, 2026 &mdash;</strong> PlaneWX today named Ground Protection as an always-on watch for parked aircraft, with optional text alerts. The same weather engine already appears on the briefing as <strong>While You&rsquo;re There</strong> &mdash; so the hangar, preheat, and wind picture is on the trip before you leave, not after you&rsquo;re standing on someone else&rsquo;s ramp.</p>

<p>A WX Score answers whether you should fly. It does not answer whether the airplane is safe sitting there for the next few days. Hail, a gust front, freezing rain, and a hard freeze do not care that you already landed. While You&rsquo;re There is that second question. It does not change the WX Score or a go/no-go call. It tells you whether you need a hangar, a preheat, or a harder look at the tie-downs.</p>

<h2>On the briefing, before you go</h2>
<p>On eligible U.S. trips, the briefing shows a card titled <strong>While You&rsquo;re There</strong> after the Gotchas. PlaneWX infers how long the airplane will sit: a later leg from the same airport, a separately saved return trip, or a stated 72-hour assumption if no return is on the books yet. Day-by-day detail follows the NWS point forecast, about seven days. Farther out is a lower-confidence preview.</p>

<p>When an Urgent or Alert advisory is in the stay window, the card says hangar or shade is recommended. The advisories underneath are the reason to call the FBO early &mdash; hangar space fills &mdash; not a reservation. PlaneWX does not book hangars.</p>

<p>What the engine actually watches:</p>
<ul>
<li><strong>Convective</strong> &mdash; tornado and severe thunderstorm watches and warnings, hail, and convective wind</li>
<li><strong>Wind</strong> &mdash; forecast wind against the aircraft&rsquo;s advisory and critical limits, plus high-wind products</li>
<li><strong>Cold</strong> &mdash; overnight at or below the preheat threshold, below POH minimum operating temperature, freezing rain or drizzle, and likely snow</li>
<li><strong>Heat</strong> &mdash; highs at or above 95&deg;F, with a stronger alert at 105&deg;F</li>
<li><strong>Regional</strong> &mdash; ice storm, hurricane and tropical, flood, and similar NWS events that matter to a parked airplane</li>
</ul>
<p>Typical guidance is practical: arrange engine preheat or hangar overnight; ensure the airplane is tied down or hangared when wind is above the aircraft limit; hangar now if freezing rain is coming. It is not frost monitoring. There is no frost check in the engine.</p>

<p>You can tell the briefing how the airplane will be stored on that stay &mdash; open ramp, tie-downs, shade hangar, hangar, or climate-controlled hangar. An enclosed hangar demotes the wind and storm advisories to reference. A climate hangar also covers cold and heat. Tie-downs alone do not silence an Urgent watch.</p>

<h2>Then the texts, if you want them</h2>
<p>Ground Protection is the always-on version of the same watch. Turn it on for an aircraft and PlaneWX keeps evaluating the parked location on an hourly cycle. New Urgent or Alert threats can come by text, outside quiet hours (10 p.m. to 7 a.m. by default). You can also watch without texts.</p>

<p>Texts require a verified phone number and an opt-in. First evaluation seeds what is already in play, so you are not spammed with current weather as if it were new.</p>

<p>Reply with a keyword. The parser is keywords, not a sentence:</p>
<ul>
<li><strong>HANGAR</strong> (or HANGARED, SECURED) &mdash; the airplane is in a hangar</li>
<li><strong>RAMP</strong> (or OPEN, UNHANGAR) &mdash; it is back on the open ramp</li>
<li><strong>HOME</strong> &mdash; clear the away override and resume the home or standby airport</li>
<li><strong>WX</strong> &mdash; a weather snapshot for the watch airport, even during quiet hours</li>
<li><strong>STATUS</strong> &mdash; what is being watched</li>
<li><strong>HELP</strong> &mdash; the command list</li>
</ul>
<p>Add a tail if you have more than one airplane on the watch: <code>HANGAR N916CM</code> or the last three, <code>RAMP 6CM</code>.</p>

<h2>Where it thinks the airplane is</h2>
<p>Ground Protection does not move the watch off live ADS-B. The location is parked override, then standby airport, then home airport. You set that in the app or by texting HANGAR, RAMP, or HOME.</p>

<p>If the tail is in FlightAware history and you turn on Follow Me, the morning digest can use the last landing airport. When that lookup shows the airplane back at home after it was away, PlaneWX clears the parked override &mdash; the same effect as texting HOME. A missed FlightAware lookup does not wipe an away airport. If FlightAware never saw the flight, the override you set by hand stays put.</p>

<h2>Who gets it</h2>
<p>While You&rsquo;re There is on eligible briefings for Pro and above. Always-on Ground Protection and the texts are Pro Plus (up to three aircraft) and Enterprise. Evaluation is U.S. airports. It is complementary to the EFB and official weather you already use, and it is not a substitute for PIC judgment or a call to the FBO.</p>

<p>Pro Plus is <a href="/news/pro-plus-launch">$29.99 a month or $249 a year</a>. Pilots can start at <a href="https://www.planewx.ai">www.planewx.ai</a>. The in-app guide is at <a href="https://app.planewx.ai/help/ground-weather">app.planewx.ai/help/ground-weather</a>.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
  {
    slug: "oshkosh-talk-advanced-aviation-risk-management",
    category: "Company",
    title: "Mark Wolfgang to Speak at EAA AirVenture Oshkosh",
    excerpt:
      "The PlaneWX founder gives Advanced Aviation Risk Management on Wednesday, July 22, 4:00–5:15 p.m. CDT, Forum Stage 10 — WX Score inside a PAVE risk assessment, and why the decision has to start before the TAF.",
    date: "July 12, 2026",
    isoDate: "2026-07-12",
    location: "St. Petersburg, Florida",
    body: `
<p><strong>St. Petersburg, Florida &mdash; July 12, 2026 &mdash;</strong> Mark Wolfgang, founder of PlaneWX, will give a forum talk at EAA AirVenture Oshkosh 2026: <a href="https://events.rdmobile.com/Sessions/Details/3567392" target="_blank" rel="noopener noreferrer">Advanced Aviation Risk Management</a>. Wednesday, July 22, 4:00&ndash;5:15 p.m. CDT, Forum Stage 10, sponsored by Poly Fiber Inc.</p>

<p>The session is about the go/no-go that starts weeks out, not the night before. Automation &mdash; and a little AI &mdash; can pull the weather products together, run them against your personal minimums and the airplane you actually fly, and put a WX Score inside a PAVE risk assessment. That is the job PlaneWX was built for: The confidence to go. The courage to stay.</p>

<p>Wolfgang is a Navy veteran and commercial instrument-rated pilot. He built PlaneWX because TAFs cover about 24 hours and most trips are planned well before that. The talk walks through how a personalized score, an integrated risk assessment, and a mentor who can see the full briefing change that timeline.</p>

<p>Same day, earlier: a PlaneWX meetup at 11:00 a.m. CDT at Flyte Booth 337 &mdash; Mark and Sara, drinks, and a giveaway (must be present to win). There is also a drawing at the talk. Details and calendar files are at <a href="https://www.planewx.ai/osh">planewx.ai/osh</a>.</p>

<p>AirVenture runs July 20&ndash;26, 2026, at Wittman Regional Airport. The EAA listing is <a href="https://events.rdmobile.com/Sessions/Details/3567392" target="_blank" rel="noopener noreferrer">events.rdmobile.com/Sessions/Details/3567392</a>.</p>

<h2>About PlaneWX</h2>
<p>PlaneWX is the pilot&rsquo;s decision support system, founded in 2025 by Mark Wolfgang, a Navy veteran and commercial instrument-rated pilot. Its WX Score synthesizes authoritative weather data against each pilot&rsquo;s specific aircraft and personal minimums, feeds an integrated flight risk assessment built on the FAA&rsquo;s PAVE framework, and connects pilots to a peer mentor network &mdash; so go/no-go planning can start up to 14 days out, not the night before. Tagline: The confidence to go. The courage to stay.</p>

<h2>Media contact</h2>
<p>Mark Wolfgang, PlaneWX<br/><a href="mailto:hello@planewx.ai">hello@planewx.ai</a><br/><a href="https://www.planewx.ai">www.planewx.ai</a></p>
`,
  },
]

export function getNewsItem(slug: string): NewsItem | undefined {
  return NEWS_ITEMS.find((n) => n.slug === slug)
}

/** Public Newsroom list + sitemap. Drafts stay reachable by direct slug URL. */
export function getPublishedNewsItems(): NewsItem[] {
  return NEWS_ITEMS.filter((n) => !n.draft)
}
