import {
  ShieldCheckIcon,
  UserGroupIcon,
  CheckCircleIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  ChatBubbleLeftRightIcon,
  HomeIcon,
  KeyIcon,
  BuildingOfficeIcon,
  BuildingOffice2Icon,
  DocumentTextIcon,
  WrenchIcon,
  ClipboardDocumentCheckIcon,
} from "@heroicons/react/24/outline";
import {
  agency,
  hoursNote,
  serviceGroups,
  sampleProperties,
  faqs,
  heroImage,
  interiorImage,
  enquiryImage,
} from "@/lib/content";
import { BookForm } from "@/components/BookForm";
import { Reveal } from "@/components/Reveal";
import { Stats } from "@/components/Stats";

const GROUP_ICONS = [
  KeyIcon,
  HomeIcon,
  BuildingOfficeIcon,
  DocumentTextIcon,
  BuildingOffice2Icon,
  WrenchIcon,
];

function SectionHeading({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <span className="mb-4 block h-1 w-10 rounded-full bg-accent" aria-hidden="true" />
      <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function HomePage() {
  const featured = serviceGroups.filter((g) => g.image);
  const rest = serviceGroups.filter((g) => !g.image);
  const owner = agency.owner;

  return (
    <div id="top">
      {/* ---------- HERO (photo-led) ---------- */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-navy-50 via-ice to-mist"
        aria-labelledby="hero-heading"
      >
        <div className="container-responsive py-10 md:py-20">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <p className="inline-flex animate-hero items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-navy-800 shadow-sm">
                <ShieldCheckIcon className="h-4 w-4 text-accent" aria-hidden="true" />
                DHA-registered dealer · DHA Phase 1, Lahore
              </p>
              <h1
                id="hero-heading"
                className="mt-5 animate-hero animate-hero-delay-1 text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-[3.4rem]"
              >
                Buy, sell or rent in DHA — with a registered dealer you can
                call directly.
              </h1>
              <div className="mt-5 animate-hero-photo animate-hero-delay-2 md:hidden">
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                  className="h-auto w-full rounded-2xl shadow-xl"
                />
              </div>
              <p className="mt-5 animate-hero animate-hero-delay-2 max-w-prose text-lg leading-relaxed text-muted">
                Saim Estate &amp; Builders in DHA Phase 1, Lahore — houses,
                plots and commercial property for sale, purchase and rent,
                plus construction under the Saim Builders name. Owner-led by{" "}
                {owner.name}.
              </p>
              <div className="mt-7 flex animate-hero animate-hero-delay-3 flex-col gap-3 sm:flex-row">
                <a
                  href={agency.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white shadow-lg shadow-accent/30 transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-xl"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp to enquire
                </a>
                <a
                  href={`tel:${agency.phoneTel}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-navy-800 px-7 py-3 font-bold text-navy-800 transition duration-300 hover:-translate-y-0.5 hover:bg-navy-50"
                >
                  <PhoneIcon className="h-5 w-5" aria-hidden="true" />
                  Call {agency.phoneDisplay}
                </a>
              </div>
              <div className="mt-8 flex animate-hero animate-hero-delay-4 flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-muted">
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  DHA-registered dealer
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  Owner-led — {owner.name}
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  Open 6 days a week
                </span>
              </div>
            </div>
            <div className="relative hidden animate-hero-photo animate-hero-delay-2 md:block">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                  className="h-[480px] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 max-w-[320px] rounded-2xl bg-white px-5 py-4 shadow-xl">
                <p className="flex items-center gap-2 text-base font-extrabold text-ink">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-sm font-bold text-white">
                    {owner.initials}
                  </span>
                  {owner.name}
                </p>
                <p className="mt-1.5 text-sm leading-snug text-muted">
                  Owner &amp; CEO — Saim Estate &amp; Builders, DHA Phase 1
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Keyline divider strip — the Saim motif, under the hero. */}
        <div className="text-navy-600">
          <div className="container-responsive pb-4">
            <div className="keyline-divider" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ---------- STATS — animated counters, verified numbers only ---------- */}
      <Stats />

      {/* ---------- THE OWNER ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="owner-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Owner-led, not a call centre"
              intro="One head office in DHA Phase 1, one number — and the owner is the person you deal with. No layers, no passing you around."
            />
          </Reveal>
          <Reveal>
            <article className="mt-10 rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-navy-800 font-display text-3xl font-bold text-white">
                  {owner.initials}
                </span>
                <div>
                  <h3 id="owner-heading" className="font-display text-2xl font-bold text-ink md:text-3xl">
                    {owner.name}
                  </h3>
                  <p className="mt-1 font-semibold text-navy-700">{owner.title}</p>
                  <p className="mt-3 max-w-prose text-lg leading-relaxed text-muted">
                    {owner.bio}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {[
                      "DHA-registered dealer",
                      "Owner & CEO — Shaukat Ali",
                      "Head office — DHA Phase 1",
                      "Sale · Purchase · Rent · Builders",
                    ].map((chip) => (
                      <li
                        key={chip}
                        className="rounded-full border border-navy-200 bg-navy-50 px-3.5 py-1.5 text-sm font-semibold text-navy-800"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="scroll-mt-24 border-t border-navy-100 bg-navy-50/60 py-16 md:py-24" aria-labelledby="services-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Buying, selling, renting — and building"
              intro="Six services from one DHA Phase 1 office. Whatever you need in DHA Lahore, start with a WhatsApp message and we will take it from there."
            />
          </Reveal>

          {/* Featured services — photo-topped cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featured.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 3) as 0 | 1 | 2}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="overflow-hidden">
                      <img
                        src={group.image}
                        alt={group.imageAlt ?? ""}
                        width={1600}
                        height={1067}
                        loading="lazy"
                        className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                        {group.title}
                      </h3>
                      <p className="mt-2 flex-1 leading-relaxed text-muted">{group.blurb}</p>
                      <ul className="mt-4 space-y-1.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                            <CheckCircleIcon
                              className="mt-0.5 h-5 w-5 shrink-0 text-navy-600"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={agency.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex min-h-11 items-center font-bold text-navy-800 underline-offset-4 hover:underline"
                      >
                        WhatsApp to enquire
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Remaining services — compact cards */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 3) as 0 | 1 | 2}>
                  <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-ink">
                      {group.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">{group.blurb}</p>
                    <ul className="mt-4 space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                          <CheckCircleIcon
                            className="mt-0.5 h-5 w-5 shrink-0 text-navy-600"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED PROPERTIES (samples, clearly labelled) ---------- */}
      <section id="featured" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="featured-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Featured properties"
              intro="The kind of homes and plots this office deals in. These three cards are samples, showing how your properties would appear here — real listings go in once the agency shares them."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {sampleProperties.map((p, i) => (
              <Reveal key={p.kind} delay={(i % 3) as 0 | 1 | 2}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      width={1600}
                      height={1067}
                      loading="lazy"
                      className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-navy-900/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                      Sample — illustrative only
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-bold text-ink">
                      {p.kind}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 font-semibold text-navy-700">
                      <MapPinIcon className="h-4 w-4" aria-hidden="true" />
                      {p.area}
                    </p>
                    <p className="mt-2 flex-1 leading-relaxed text-muted">{p.detail}</p>
                    <a
                      href={agency.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex min-h-11 items-center font-bold text-navy-800 underline-offset-4 hover:underline"
                    >
                      Ask on WhatsApp for current availability
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              No prices are shown on this preview. When a property is listed
              here for real, its price and details come from the agency —
              nothing is invented.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- WHY US (dark band) ---------- */}
      <section id="why" className="scroll-mt-24 bg-navy-900 py-16 md:py-24" aria-labelledby="why-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal variant="left">
            <div>
              <span className="mb-4 block h-1 w-10 rounded-full bg-accent" aria-hidden="true" />
              <h2 id="why-heading" className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                A registered dealer in the phase itself.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-navy-100">
                This office sits on CCA in DHA Phase 1 — the same phase it
                deals in. You are not dealing with a listing website; you are
                dealing with a registered dealer whose office you can walk
                into.
              </p>
              <a
                href={agency.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp to enquire
              </a>
              <div className="mt-8 overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={interiorImage.src}
                  alt={interiorImage.alt}
                  width={1600}
                  height={1067}
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
          <ul className="space-y-5">
              {[
                {
                  title: "DHA-registered dealer",
                  body: "Listed on DHA Lahore's official registered-dealer list. That registration is the first thing to check with any dealer — and it checks out here.",
                },
                {
                  title: "Owner-led, one office",
                  body: "Shaukat Ali, the owner, runs the Phase 1 head office himself. One office, one number — you deal with the person in charge, not a call centre.",
                },
                {
                  title: "Buy, sell, rent — and build",
                  body: "Houses, plots and commercial property in DHA, plus construction under the Saim Builders name. One team can take you from buying land to building on it.",
                },
                {
                  title: "Straight answers on WhatsApp",
                  body: "Ask what a property costs, what is available in your budget, or what a deal involves — and get a direct answer before you commit to anything.",
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                  <li className="flex gap-4">
                    <CheckCircleIcon
                      className="mt-1 h-6 w-6 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-white">{item.title}</p>
                      <p className="mt-1 leading-relaxed text-navy-100">{item.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
        </div>
      </section>

      {/* ---------- COSTS ---------- */}
      <section id="costs" className="scroll-mt-24 border-t border-navy-100 bg-navy-50/60 py-16 md:py-24" aria-labelledby="costs-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading
                title="What a deal costs"
                intro="Every property is different, so there is no fixed price list. We tell you the cost involved before anything is agreed — no surprises later."
              />
            </Reveal>
            <p className="mt-5 leading-relaxed text-muted">
              Tell us what you are buying or selling — the area, the size,
              and what you are expecting — and we will tell you what the deal
              involves before you commit to anything.
            </p>
            <a
              href={agency.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy-800 px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-navy-900"
            >
              <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
              Ask about costs — {agency.phoneDisplay}
            </a>
          </div>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink">Before anything is agreed, we tell you</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "What the deal involves, in full, before you commit",
                  "What documents you will need",
                  "How long each step takes",
                  "What you can expect at every stage",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-muted">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                No fixed fees are published here — ask us about your specific
                property and we will give you a clear answer.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FIRST TIME ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="first-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading
                title="First time dealing with us? Three simple steps"
                intro="No forms, no waiting room. You will know exactly what happens next before you walk in."
              />
            </Reveal>
            <ol className="mt-8 space-y-6">
              {[
                {
                  title: "WhatsApp or call",
                  body: "Tell us what you need — buying, selling, renting, or building. We will ask the few questions that matter: where, what size, and what budget.",
                },
                {
                  title: "We show you genuine options",
                  body: "We match what you asked for with what is actually available, and arrange a visit for the ones that fit.",
                },
                {
                  title: "We take it from there",
                  body: "Negotiation, documentation and transfer — guided through with you, step by step, until the deal is done.",
                },
              ].map((step, i) => (
                <Reveal key={step.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-lg font-extrabold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-ink">{step.title}</p>
                      <p className="mt-1 leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal variant="right">
            <div>
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={enquiryImage.src}
                  alt={enquiryImage.alt}
                  width={1600}
                  height={1067}
                  loading="lazy"
                  className="h-64 w-full object-cover"
                />
              </div>
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
                <h3 className="font-display text-xl font-bold text-ink">What to have ready</h3>
                <ul className="mt-4 space-y-3">
                  {[
                    "Your CNIC",
                    "Property documents, if you are selling",
                    "Your budget range, if you are buying",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-muted">
                      <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm leading-relaxed text-muted">
                  Buying for the first time? Tell us when you enquire — we
                  will explain each step as it comes.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- ENQUIRE ---------- */}
      <section id="enquire" className="scroll-mt-24 border-y border-navy-100 bg-navy-50 py-16 md:py-24" aria-labelledby="enquire-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal variant="left">
            <div>
              <Reveal>
                <SectionHeading
                  title="Enquire now"
                  intro="Fill in the form and it lands directly in the agency's WhatsApp — no waiting for a call-back, no email queue. Prefer to talk now? WhatsApp or call us directly."
                />
              </Reveal>
              <p className="mt-6 flex items-center gap-3 text-lg font-bold text-navy-800">
                <ChatBubbleLeftRightIcon className="h-6 w-6" aria-hidden="true" />
                <a href={agency.whatsappUrl} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                  WhatsApp {agency.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 flex items-center gap-3 text-lg font-bold text-navy-800">
                <PhoneIcon className="h-6 w-6" aria-hidden="true" />
                <a href={`tel:${agency.phoneTel}`} className="underline-offset-4 hover:underline">
                  {agency.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 flex items-start gap-3 text-muted">
                <ClockIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {hoursNote}
              </p>
              <p className="mt-3 flex items-start gap-3 text-muted">
                <MapPinIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {agency.address}
              </p>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <BookForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="faq-heading">
        <div className="container-responsive max-w-3xl">
          <Reveal>
            <SectionHeading
              title="Questions people ask"
              intro="Answers from the agency's public information. Anything else — call or WhatsApp and ask."
            />
          </Reveal>
          <div className="mt-8">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) as 0 | 1}>
                <details className="group border-t border-slate-200 py-5 last:border-b">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-2xl font-normal text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-prose leading-relaxed text-muted">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- VISIT ---------- */}
      <section id="visit" className="scroll-mt-24 border-t border-slate-200 py-16 md:py-24" aria-labelledby="visit-heading">
        <div className="container-responsive grid gap-10 md:grid-cols-2">
          <Reveal variant="left">
            <div>
              <Reveal>
                <SectionHeading
                  title="Visit us"
                  intro="18-G CCA, Sector G Commercial, DHA Phase 1, Lahore."
                />
              </Reveal>
              <dl className="mt-8 space-y-4">
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Monday – Saturday</dt>
                  <dd className="text-right text-muted">9:00 AM – 7:00 PM</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Sunday</dt>
                  <dd className="text-right text-muted">Not published — call to confirm</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Phone / WhatsApp</dt>
                  <dd className="text-right font-semibold tabular-nums text-ink">{agency.phoneDisplay}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Landline</dt>
                  <dd className="text-right font-semibold tabular-nums text-ink">{agency.landlineDisplay}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Owner</dt>
                  <dd className="text-right text-muted">{owner.name} — Owner &amp; CEO</dd>
                </div>
              </dl>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-2xl bg-navy-800 p-6 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8">
              <h3 className="font-display text-xl font-bold">Getting here</h3>
              <p className="mt-3 leading-relaxed text-navy-100">
                {agency.address}. In the CCA commercial area of DHA Phase 1
                — call or WhatsApp if you need directions.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={agency.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-navy-900 transition-colors hover:bg-navy-50"
                >
                  <MapPinIcon className="h-5 w-5" aria-hidden="true" />
                  Get directions
                </a>
                <a
                  href={agency.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/60 px-6 py-3 font-bold text-white transition-colors hover:bg-white/10"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp us
                </a>
              </div>
              <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-navy-100">
                <UserGroupIcon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                This is the Phase 1 head office. Other branches use different
                numbers — use {agency.phoneDisplay} for this office.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="bg-navy-900 py-16 md:py-20" aria-labelledby="closing-heading">
        <div className="text-navy-300">
          <div className="container-responsive pb-10">
            <div className="keyline-divider" aria-hidden="true" />
          </div>
        </div>
        <Reveal>
          <div className="container-responsive max-w-3xl text-center md:text-left">
            <h2 id="closing-heading" className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              Thinking of buying, selling or renting in DHA? WhatsApp us.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-navy-100 md:mx-0">
              WhatsApp us and tell us what you need — a house, a plot, a shop,
              or a builder. We will tell you what is available and what it
              involves, before you commit to anything.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-start">
              <a
                href={agency.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp {agency.phoneDisplay}
              </a>
              <a
                href="#enquire"
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/60 px-7 py-3 font-bold text-white transition-colors hover:bg-white/10"
              >
                Send an enquiry
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
