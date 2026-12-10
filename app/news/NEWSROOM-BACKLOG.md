# Newsroom article backlog

Newsroom is listed: homepage / variant nav + footer, and `/sitemap.xml`.
Do not invent numbers. Re-verify every stat at write time.

## On the page (this branch)

| Slug | Date | Notes |
|---|---|---|
| `planewx-in-cursor-marketplace` | Dec 9, 2026 | **Draft (`draft: true`)**: off `/news`, `/news?embed=1` and `/sitemap.xml`; direct URL renders with noindex. PlaneWX in the Cursor Marketplace (listing + `/add-plugin planewx`), links Help `/help/connect-ai-assistant`. Flip `draft` to `false` only on Mark's go. At publish: set `date` / `isoDate` to the publish day and move the item into newest-first position in `NEWS_ITEMS` (`getPublishedNewsItems()` keeps array order and `/news` renders it), and confirm the app Help page has the `#cursor` section live (app PR #3870). When `draft` flips to `false`, update `lib/news-cursor-marketplace.test.ts` in the same change so it requires published status (`draft` falsy) and inclusion in `getPublishedNewsItems()`; until then it keeps the draft guard. |
| `caa-fuel-provider-partner` | Nov 7, 2026 | CAA first fuel provider partner press release. Quote-clean + Mark 5:06/5:07 sentence edits. Newest on `/news` and `/news?embed=1` (in-app News drawer). |
| `planewx-connects-to-perplexity` | Oct 20, 2026 | On `main` / prior newest. |
| `new-beta-planewx-in-claude-and-grok` | Oct 9, 2026 | MCP connector beta (Claude, Grok), Pro Plus Labs. Two Shorts as 9:16 nocookie iframes. Help `/help/connect-ai-assistant` is admin-only until launch; merge with launch. Mismatch-report tool omitted (admin-only). |
| `why-i-built-planewx` | Sep 21, 2026 | Founder Medium essay pointer. Title: Why I built PlaneWX. Full essay: *I Built an Aviation Safety App So I Would Not Kill Myself*. No Help link. |
| `frat` | Sep 16, 2026 | FRAT product name; PAVE underneath. Dynamic briefing + airport complexity chips; pilot self-rates. Help `/help/frat`. |
| `skydemon-share` | Sep 15, 2026 | Share / `.flightplan` / paste into New Trip. Help `/help/route-paste`. No platform counts. |
| `visibility-in-meters` | Sep 9, 2026 | Display preference; ceiling stays feet; WX Score unchanged. |
| `tbm-boldface-ga-customs-app-store` | Sep 8, 2026 | Two free App Store apps. |
| `free-apps-testflight-boldface-ga-customs` | Aug 25, 2026 | TestFlight launch; App Store follow-up linked. |
| `pro-plus-launch` | Aug 17, 2026 | On `main` |
| `5x5-aviation-insurance-exclusive-partner` | Aug 17, 2026 | On `main` |
| `per-airport-personal-minimums` | Aug 16, 2026 | Briefing uses that airport’s mins, not only a global set. |
| `foreflight-share-to-planewx` | Aug 12, 2026 | iOS Send To + paste fallback. App Store still a follow-up in the spec — copy does not claim the store. |
| `ifr-wx-score-on-vfr-briefing` | Aug 12, 2026 | Wayne / 20-point ceiling-vis gate |
| `international-pilots` | Aug 11, 2026 | 30 countries / 35 briefed (replica `community_stats` 2026-08-16). AROME/ICON named because dateline is Aug 11. |
| `forecast-office-on-briefing` | Aug 9, 2026 | What's New listed Aug 5; dated Aug 9 per backlog. |
| `live-radar-convective-score` | July 29, 2026 | MRMS can only reduce. CONUS / ~2 hour nowcast. |
| `oshkosh-wildfire-smoke` | July 21, 2026 | **104 journeys** into KOSH in July (replica dest count + community map). Not 116 — that figure did not verify. 84 unique dest pilots. FlightChops video linked. Map: `/news/oshkosh-flight-map.png`. |
| `ground-protection` | July 16, 2026 | On `main` |
| `oshkosh-talk-advanced-aviation-risk-management` | July 12, 2026 | Forum Stage 10, Wed Jul 22 4:00–5:15 CDT. EAA listing + `/osh`. |

## Maybe later

- Fuel plan on the briefing (Aug 14)
- WX Score History (Aug 13)
- European models as their own piece (already carried in the Aug 11 international story)

## Skip

Billing/checkout, phone verify, feed comments, community groups, admin
triage, Labs debrief until it is out of beta. Auto-Brief and Pre-Flight
Text are already in the Pro Plus story.

## Parked (not articles)

- Frost advisory spec: `v0-planewx-v0-1/docs/ground-frost-advisory-spec.md`
- GP location: briefing destination + scheduled arrival, **not** ADS-B.
  Last-landing correction is a future product choice.

## Unpublished sources (not in NEWS_ITEMS)

- (none currently — CAA release moved into `NEWS_ITEMS`)
