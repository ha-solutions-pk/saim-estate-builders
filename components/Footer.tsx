import Link from "next/link";
import { PhoneIcon, MapPinIcon, ClockIcon } from "@heroicons/react/24/outline";
import { agency, hoursNote } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-100">
      <div className="container-responsive grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-extrabold tracking-tight text-white">
            {agency.name}
          </p>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed">
            A DHA-registered estate agency in DHA Phase 1, Lahore — houses,
            plots and commercial property for sale, purchase and rent, plus
            construction under the Saim Builders name. Owner-led by{" "}
            {agency.owner.name}.
          </p>
          <p className="mt-4 flex items-center gap-2 text-[0.95rem] font-semibold text-white">
            <span className="text-gold" aria-hidden="true">
              ◆
            </span>
            DHA-registered dealer
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            Visit us
          </p>
          <p className="mt-3 flex items-start gap-2 text-[0.95rem] leading-relaxed">
            <MapPinIcon className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            <a
              href={agency.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-2 hover:text-white hover:underline"
            >
              {agency.address}
            </a>
          </p>
          <p className="mt-3 flex items-center gap-2 text-[0.95rem]">
            <PhoneIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <a
              href={`tel:${agency.phoneTel}`}
              className="font-semibold text-white underline-offset-2 hover:underline"
            >
              {agency.phoneDisplay}
            </a>
          </p>
          <p className="mt-3 text-[0.95rem] leading-relaxed">
            Landline: {agency.landlineDisplay}
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            Opening hours
          </p>
          <p className="mt-3 flex items-start gap-2 text-[0.95rem] leading-relaxed">
            <ClockIcon className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            {hoursNote}
          </p>
          <p className="mt-3 text-[0.95rem] leading-relaxed">
            Head office — DHA Phase 1. Other branches use different numbers.
          </p>
          <Link
            href="#enquire"
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-50"
          >
            Enquire now
          </Link>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            Enquire the easy way
          </p>
          <p className="mt-3 text-[0.95rem] leading-relaxed">
            WhatsApp is the fastest way to reach the agency — send a message
            and the team will get back to you there.
          </p>
          <a
            href={agency.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1eb856]"
          >
            WhatsApp {agency.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-responsive flex flex-col gap-2 py-5 text-sm text-navy-200 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {agency.name} · {agency.address}
          </p>
          <p>
            Preview website built from public information — details can be
            corrected on request. Photography: Unsplash.
          </p>
        </div>
      </div>
    </footer>
  );
}
