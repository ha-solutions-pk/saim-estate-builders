# Saim Estate & Builders — Build QC

Built 5 Dec 2026 (evening, for the 6 Dec pitch batch). Next.js 15 + React 19
+ Tailwind 3, static export. Design: deep forest green `#123524` + brass
`#b98a2f` + warm stone `#f7f4ee`; keyline double-rule divider motif; house
mark (drawn, no logo exists). Distinct from all dental palettes/motifs.

## Verified facts used (sources in lib/content.ts header)
- Name: Saim Estate & Builders, DHA Phase 1, Lahore
- Address: 18-G CCA, Sector G Commercial, DHA Phase 1, Lahore (HQ)
- Phone/WhatsApp: **0300 4576123** — Phase 1 HQ number ONLY (DHA official
  registered-dealer list + blogpakistan.pk + Google listing + Facebook post
  watermarked with the number). Landline 042-35728833-4.
- Hours: Mon–Sat 9:00 AM–7:00 PM (Google). Sunday hours NOT published.
- Owner: Shaukat Ali, Owner & CEO (branches.pk; GharPulse Reg 3/262).
- Services: DHA property sale, purchase and rent; builders.
- **No rating found anywhere** — no rating/review count is quoted anywhere.
  Trust signal is DHA registration.
- **No email used** — info@saimestate.com appears in a directory's
  "website URL" field (an email, not a site) and is unverified.
- **First-site pitch** (no website of its own) — brand site, NOT a listings
  portal (Zameen owns discovery).

## Deliberately NOT on the site
- No prices of any kind: no commission rate, no property prices, no Rs/PKR
  anywhere in the built HTML (verified: 0 word-boundary matches).
- No invented property listings: the 3 featured-property cards are SAMPLES,
  each badged "SAMPLE — illustrative only", no prices, no invented details.
- No other branch numbers: Phase 6 / Bahria Orchard 0301-4700503 and any
  other branch number are NOT used (verified: 0 occurrences in built HTML).
- No email, no social links (none verified).
- No experience/years figure, no sold figures, no awards (none published).

## Playwright QC — 20/20 passed (qc/qc.py, results in qc/results.json)
- Desktop 1440 + mobile 390: 0px horizontal overflow both widths; single
  h1; hero animation runs; all 44 reveals fire on a full slow scroll;
  menu opens (mobile); banner dismisses; FAQ opens; form validates empty
  submit and composes a wa.me/923004576123 message (verified via
  window.open stub — sandbox browser has no external network); form
  success state shows on both widths; 16 wa.me links, ALL to 0300 4576123;
  5 tel: links; no JS errors.
- Screenshots visually reviewed (qc/*.png): hero, services, featured,
  why-us, enquire, footer — clean layout, no overflow, no clipping.
  Image boxes render blank in the sandbox ONLY (proxy blocks Unsplash +
  Google Fonts there — known sandbox artifact, not a defect): all 10
  Unsplash photo URLs curl-verified HTTP 200 before use.
- Fixes made during QC: added public/favicon.ico (was a 404 in console);
  reveal check needed a true slow scroll (was 36/44 on a jumpy scroll —
  test artifact, not a site defect).

## Build
- `npm run build` clean (Next.js 15.5.29). out/index.html = 180,773 bytes.
- Note: node_modules in this folder is a SYMLINK to the Advance Dental
  Concepts project's node_modules (same Next 15.1 stack) — do not copy
  it to the repo; run `npm install` fresh on deploy.

## Open items / flags for the pitch
- Sunday hours unknown — site says "call to confirm".
- The agency has other branches with different numbers; the pitch must
  make clear this preview is for the Phase 1 head office (site states
  this in the Visit section and FAQ).
- Featured properties are samples — real listings needed from the agency
  before launch.
