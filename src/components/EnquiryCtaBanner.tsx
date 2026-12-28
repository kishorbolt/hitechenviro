import Link from "next/link";
import { ArrowRight, Phone, Mail } from "lucide-react";
import { COMPANY } from "@/data/company";

interface EnquiryCtaBannerProps {
  title?: string;
  subtitle?: string;
}

export function EnquiryCtaBanner({
  title = "Discuss Your Industrial Infrastructure or Environmental Project",
  subtitle = "Connect with our engineering team for PEB structures, heavy steel fabrication, cladding, ETP/STP/ZLD water treatment plants, and O&M contracts.",
}: EnquiryCtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B1F3A] text-white">
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 rounded-lg border border-white/15 bg-white/5 p-8 lg:flex-row lg:items-center lg:p-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-emerald-400">
              Project Consultation &amp; Proposals
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-500"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>{COMPANY.phone}</span>
            </a>
            <a
              href={`mailto:${COMPANY.emailPrimary}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 xl:hidden"
            >
              <Mail className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
