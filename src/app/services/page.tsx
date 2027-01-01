import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { SERVICE_PAGES } from "@/data/servicePages";
import { LOCATION_PAGES } from "@/data/locations";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { EngineeringSchematic } from "@/components/EngineeringSchematic";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { JsonLd } from "@/components/StructuredData";
import { absoluteUrl, buildServiceSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "PEB, Steel Fabrication & ETP/STP Engineering Services",
  description:
    "ISO 9001:2015 PEB fabrication company in Tamil Nadu and roofing & cladding contractors serving Rajakkal, Pernambut, Vellore & Ambur with Pre-Engineered Buildings, heavy structural steel fabrication, industrial sheds, ETP/STP/ZLD & RO systems.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl("/services"),
    siteName: COMPANY.name,
    title: `Engineering Divisions & Services | ${COMPANY.name}`,
    description:
      "Pre-Engineered Buildings (PEB), Heavy Steel Fabrication, Structural Steel, Cladding, Industrial Warehousing, ETP/STP Plants, RO Systems & Pipeline Works.",
    images: [
      {
        url: COMPANY.assets.homepageHero,
        width: COMPANY.assets.homepageHeroWidth,
        height: COMPANY.assets.homepageHeroHeight,
        alt: "Hitech Enviro Solutions Steel Fabrication, PEB & Water Treatment Services",
      },
    ],
  },
};

export default function ServicesPage() {
  const structural = SERVICES.filter(
    (s) => s.division === "Structural & Industrial Engineering"
  );
  const environmental = SERVICES.filter(
    (s) => s.division === "Environmental & Water Treatment"
  );

  const overviewServiceSchema = buildServiceSchema({
    name: "Industrial Steel Fabrication, PEB & Water Treatment Engineering",
    serviceType: "Structural Engineering & Environmental Contracting",
    description:
      "Integrated Pre-Engineered Buildings (PEB), structural steel fabrication, cladding & glazing, and turnkey ETP, STP, RO & Zero Liquid Discharge systems across Vellore, Tamil Nadu & India.",
    path: "/services",
  });

  return (
    <>
      <JsonLd data={overviewServiceSchema} />

      <PageHero
        eyebrow="Engineering Divisions & Services"
        title="Integrated Industrial Structures & Environmental Treatment Systems"
        description="End-to-end engineering, fabrication, installation, and maintenance services across Pre-Engineered Buildings, structural steel, cladding & glazing, and turnkey water & wastewater plants."
        breadcrumbLabel="Our Services"
        breadcrumbPath="/services"
      />

      {/* Sticky Section Anchor Navigation */}
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 sm:px-6 lg:px-8">
          <span className="mr-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Jump to:
          </span>
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-emerald-600 hover:text-emerald-700"
            >
              {service.shortTitle}
            </a>
          ))}
        </div>
      </div>

      {/* Division 1 */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border-b border-slate-200 pb-6">
            <span className="rounded bg-[#0B1F3A] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Division 01
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#0B1F3A]">
              Structural Steel, Pre-Engineered Buildings &amp; Building Envelopes
            </h2>
            <p className="mt-2 max-w-3xl text-base text-slate-600">
              High-tensile structural engineering, shop fabrication, and rapid
              on-site erection for factories, warehouses, commercial tech parks,
              and cold storage facilities.
            </p>
          </div>

          <div className="space-y-10">
            {structural.map((service, idx) => (
              <Reveal
                key={service.id}
                delay={idx * 0.05}
                className="scroll-mt-32 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
              >
                <div id={service.id} className="grid lg:grid-cols-12">
                  <div className="p-7 sm:p-9 lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0B1F3A] text-emerald-400">
                        <ServiceIcon
                          kind={service.schematic}
                          className="h-5 w-5"
                        />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                          {service.division}
                        </span>
                        <h3 className="text-2xl font-bold text-[#0B1F3A]">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.description}
                    </p>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                          Technical Scope
                        </h4>
                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                          {service.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                          Key Applications
                        </h4>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {service.applications.map((app) => (
                            <span
                              key={app}
                              className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                            >
                              {app}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 border-t border-slate-100 pt-5">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                      >
                        <span>Enquire About {service.shortTitle}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 lg:col-span-5 lg:border-t-0 lg:border-l">
                    <EngineeringSchematic
                      kind={service.schematic}
                      tag={service.shortTitle}
                      title={service.title}
                      className="h-full min-h-[260px]"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Division 2 */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border-b border-slate-200 pb-6">
            <span className="rounded bg-emerald-700 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Division 02
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#0B1F3A]">
              Environmental, Water &amp; Wastewater Treatment Systems
            </h2>
            <p className="mt-2 max-w-3xl text-base text-slate-600">
              Turnkey treatment plants, Zero Liquid Discharge (ZLD) recovery,
              industrial fluid piping, compliance instrumentation, and ongoing
              plant Operation &amp; Maintenance.
            </p>
          </div>

          <div className="space-y-10">
            {environmental.map((service, idx) => (
              <Reveal
                key={service.id}
                delay={idx * 0.05}
                className="scroll-mt-32 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
              >
                <div id={service.id} className="grid lg:grid-cols-12">
                  <div className="p-7 sm:p-9 lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-md bg-emerald-700 text-white">
                        <ServiceIcon
                          kind={service.schematic}
                          className="h-5 w-5"
                        />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                          {service.division}
                        </span>
                        <h3 className="text-2xl font-bold text-[#0B1F3A]">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.description}
                    </p>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                          Technical Scope
                        </h4>
                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                          {service.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                          Key Applications
                        </h4>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {service.applications.map((app) => (
                            <span
                              key={app}
                              className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                            >
                              {app}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 border-t border-slate-100 pt-5">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 rounded-md bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                      >
                        <span>Enquire About {service.shortTitle}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 lg:col-span-5 lg:border-t-0 lg:border-l">
                    <EngineeringSchematic
                      kind={service.schematic}
                      tag={service.shortTitle}
                      title={service.title}
                      className="h-full min-h-[260px]"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Service Pages & Regional Hubs */}
      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0B1F3A]">
            Specialized Engineering Service Guides
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Browse detailed technical specifications and execution scopes for
            each industrial discipline:
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_PAGES.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-emerald-600 hover:bg-white hover:text-emerald-700"
              >
                <span>{srv.shortTitle}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>

          <h3 className="mt-10 text-lg font-bold text-[#0B1F3A]">
            Regional Service Coverage — Rajakkal, Pernambut, Vellore &amp; Ambur
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LOCATION_PAGES.map((loc) => (
              <Link
                key={loc.slug}
                href={`/${loc.slug}`}
                className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-emerald-700 transition-colors hover:border-emerald-600"
              >
                <span>{loc.breadcrumbLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaBanner />
    </>
  );
}
