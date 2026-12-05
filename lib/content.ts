/**
 * Saim Estate & Builders — site content.
 *
 * VERIFIED = from the 6 Dec 2026 research file
 * (pakistan-niche-targets-dec-6.md): DHA Lahore official registered-dealer
 * list (dhalahore.org, June 2026 PDF, mirrored on ideasbeat.com), the
 * agency's Google Business listing, blogpakistan.pk 2022 dealer list, and
 * a Facebook post watermarked with the number.
 * UNIVERSAL = standard services/content every estate-agency website has,
 * added at the agency's discretion. Do not invent prices, ratings,
 * reviews, awards, property listings or sold figures.
 *
 * NOTES — read before reusing these facts:
 * - Phone 0300 4576123 is confirmed on the DHA registered-dealer list,
 *   blogpakistan.pk, the Google listing and a Facebook post watermarked
 *   with the number. This is the PHASE 1 HEAD OFFICE number ONLY — other
 *   branches use different numbers (e.g. Phase 6 / Bahria Orchard
 *   0301-4700503 — do NOT use). Landline 042-35728833-4.
 * - Address: 18-G CCA / Sector G Commercial, DHA Phase 1, Lahore (HQ).
 * - Hours: Mon–Sat 9:00 AM–7:00 PM (Google). Sunday hours NOT published.
 * - Rating: NONE FOUND anywhere — do NOT quote any rating or review
 *   count anywhere on this site. The trust signal is DHA registration.
 * - Lead person: Shaukat Ali, owner/CEO (branches.pk; GharPulse Reg
 *   3/262). No experience figure or biography is published — none is
 *   claimed here.
 * - Services: DHA property sale, purchase and rent; builders. No service
 *   beyond this scope is claimed.
 * - NO email is used on this site. branches.pk lists info@saimestate.com
 *   in the "website URL" field — that is an email, not a site, and it is
 *   unverified as a contact address. WhatsApp-first only.
 * - The agency has NO website of its own. This is a FIRST-site pitch,
 *   not a redesign.
 * - ZERO prices: no commission rate, no property prices, no "Rs/PKR"
 *   anywhere in the built HTML. The featured-property cards are SAMPLES,
 *   clearly labelled as illustrative only — they are not live listings.
 */

export const agency = {
  name: "Saim Estate & Builders",
  shortName: "Saim Estate",
  tagline: "DHA property sale, purchase & rent · DHA Phase 1, Lahore",
  // VERIFIED (DHA registered-dealer list + blogpakistan.pk + Google
  // listing + Facebook post): 0300 4576123 — Phase 1 HQ number only.
  phoneDisplay: "0300 4576123",
  phoneTel: "+923004576123",
  // VERIFIED: landline 042-35728833-4.
  landlineDisplay: "042 35728833",
  landlineTel: "+924235728833",
  whatsappUrl:
    "https://wa.me/923004576123?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20ask%20about%20a%20property%20in%20DHA%20Lahore.",
  // Prefilled message for the floating WhatsApp button and the enquiry form.
  whatsappBookUrl:
    "https://wa.me/923004576123?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20enquire%20about%20a%20property%20with%20Saim%20Estate%20%26%20Builders.",
  // No verifiable email — intentionally absent.
  // VERIFIED (DHA list + directories): 18-G CCA, Sector G Commercial,
  // DHA Phase 1, Lahore (head office).
  address: "18-G CCA, Sector G Commercial, DHA Phase 1, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Saim+Estate+Builders+DHA+Phase+1+Lahore",
  // VERIFIED (branches.pk; GharPulse Reg 3/262): Shaukat Ali, owner/CEO.
  owner: {
    name: "Shaukat Ali",
    title: "Owner & CEO",
    initials: "SA",
    bio: "Shaukat Ali leads Saim Estate & Builders from its DHA Phase 1 head office. The agency deals in DHA houses, plots and commercial property — buying, selling and renting — and also builds, under the Saim Builders name. One office, one number, and the owner is the person you deal with.",
  },
};

// VERIFIED (Google Business listing): Mon–Sat 9:00 AM–7:00 PM.
// Sunday hours are NOT published anywhere.
export const hoursNote =
  "Monday–Saturday 9:00 AM – 7:00 PM · Sunday hours not published — call to confirm.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Services below are VERIFIED from the research file (DHA property sale,
// purchase and rent; builders). Blurbs are factual descriptions of what
// each service means, not claims about this agency's track record.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Buying a home in DHA",
    blurb:
      "Looking for a house, plot or flat in DHA Lahore? Tell us your budget and your preferred phase, and we will show you genuine options — with the paperwork checked before you commit to anything.",
    items: [
      "Houses, plots and flats in DHA",
      "Genuine options, matched to your budget",
      "Paperwork checked before you commit",
    ],
    // Stock photo (Unsplash): handing over house keys — the buying moment.
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A hand holding house keys in front of a home",
  },
  {
    title: "Selling your property",
    blurb:
      "Selling a house, plot or commercial property in DHA? We put it in front of serious buyers and handle the negotiation and documentation with you, step by step.",
    items: [
      "Your property shown to serious buyers",
      "Negotiation handled with you, not for you",
      "Documentation and transfer guided through",
    ],
    // Stock photo (Unsplash): a modern house at dusk.
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A modern house at dusk with warm lights on",
  },
  {
    title: "Renting — homes & commercial",
    blurb:
      "A home to live in, or a shop or office to run your business from. We deal in DHA rentals — houses, portions and commercial spaces — and match you with a place that fits your budget.",
    items: [
      "Houses, portions and flats to rent",
      "Shops and offices for your business",
      "Matched to your budget, not pushed beyond it",
    ],
    // Stock photo (Unsplash): a bright apartment living room.
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A bright, furnished apartment living room",
  },
  {
    title: "DHA files & plots",
    blurb:
      "Files and plots are the starting point for many buyers in DHA. We deal in residential and commercial files and plots across DHA Lahore — ask us what is available in your budget.",
    items: [
      "Residential and commercial plots",
      "DHA files, bought and sold",
      "Ask what is available in your budget",
    ],
  },
  {
    title: "Commercial property",
    blurb:
      "Shops, offices and commercial plots in DHA — for your own business or as an investment. Commercial dealing needs a dealer who knows the area; this office sits in DHA Phase 1 itself.",
    items: [
      "Shops and offices in DHA",
      "Commercial plots",
      "For your business or as an investment",
    ],
  },
  {
    title: "Builders & construction",
    blurb:
      "Saim Estate & Builders — the building side of the business. Construction work under the Saim Builders name; ask on WhatsApp about current projects and what is being built now.",
    items: [
      "Construction under the Saim Builders name",
      "Ask about current projects",
      "One team for buying land and building on it",
    ],
  },
];

// VERIFIED numbers only — days open per week (Google hours), the count of
// core services, the single Phase 1 office, and the two phone numbers
// (mobile + landline). No rating, no review count, no years figure —
// none could be verified.
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 6, label: "Days open every week", sub: "Monday to Saturday, 9 AM – 7 PM" },
  { value: 3, label: "Ways to deal", sub: "Buy, sell and rent" },
  { value: 1, label: "Head office", sub: "DHA Phase 1 — 18-G CCA" },
  { value: 2, label: "Numbers to reach us", sub: "Mobile and landline" },
];

// SAMPLE featured properties — clearly labelled illustrative cards, NOT
// live listings. No prices, no invented sizes beyond the standard DHA
// plot categories (1 kanal / 10 marla are standard categories, not
// claims about a specific property). Real listings replace these once
// the agency shares them.
export type SampleProperty = {
  kind: string;
  area: string;
  detail: string;
  image: string;
  imageAlt: string;
};

export const sampleProperties: SampleProperty[] = [
  {
    kind: "1 Kanal House",
    area: "DHA Phase 1",
    detail: "A family house in the phase this office knows best.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A modern house exterior (sample photo)",
  },
  {
    kind: "10 Marla House",
    area: "DHA Phase 1",
    detail: "A practical family home, close to the main boulevard.",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A white modern house exterior (sample photo)",
  },
  {
    kind: "1 Kanal Residential Plot",
    area: "DHA Phase 1",
    detail: "A plot to build your own house on, in a settled block.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A house with a garden and pool (sample photo)",
  },
];

// No real photo of this agency's office exists publicly. The hero and
// service images are stock (Unsplash), noted in code and in the footer.
export const heroImage = {
  // Stock photo (Unsplash): a modern house exterior at dusk.
  src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
  alt: "A modern house exterior at dusk",
};

// Stock photo (Unsplash): a bright modern home interior.
export const interiorImage = {
  src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
  alt: "A bright, modern home interior",
};

// Stock photo (Unsplash): a modern house exterior.
export const enquiryImage = {
  src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80",
  alt: "A modern house exterior (stock photo)",
};

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Monday to Saturday, 9:00 AM to 7:00 PM. Sunday hours are not published — call or WhatsApp 0300 4576123 to confirm before you visit on a Sunday.",
  },
  {
    q: "Where exactly is your office?",
    a: "18-G CCA, Sector G Commercial, DHA Phase 1, Lahore. This is the head office — other branches use different numbers, so use 0300 4576123 for this office.",
  },
  {
    q: "What do you deal in?",
    a: "DHA houses, plots and commercial property — buying, selling and renting — plus construction under the Saim Builders name. Ask on WhatsApp about anything in DHA Lahore.",
  },
  {
    q: "I want to sell my house. What happens first?",
    a: "WhatsApp or call us and tell us about the property — where it is, what size, and what you are expecting. We will arrange a visit, and take it from there with you.",
  },
  {
    q: "Do you also build houses?",
    a: "Yes — construction is part of the business, under the Saim Builders name. Ask on WhatsApp about current projects and what is being built now.",
  },
  {
    q: "How much will a deal cost me?",
    a: "Every property is different, so there is no fixed list. WhatsApp us with what you are buying or selling and we will tell you the cost involved before anything is agreed.",
  },
];

// Backwards-compatible alias used by the shared skeleton components.
export const clinic = agency;
