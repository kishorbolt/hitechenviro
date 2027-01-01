import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { PROJECTS } from "@/data/projects";
import { LOCATION_PAGES, type LocationLandingData } from "@/data/locations";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { JsonLd } from "@/components/StructuredData";
import { buildServiceSchema } from "@/lib/seo";

export function LocationLandingPage({
  location,
}: {
  location: LocationLandingData;
}) {
  const canonicalPath = `/${location.slug}`;
  const featuredProjects = PROJECTS.filter((p) =>
    location.featuredProjectSlugs.includes(p.slug)
  );
  const nearbyLocations = LOCATION_PAGES.filter((l) =>
    location.nearbyLocationSlugs.includes(l.slug)
  );

  const serviceJsonLd = buildServiceSchema({
    name: location.h1,
    serviceType: "Steel Fabrication, PEB & Industrial Environmental Engineering",
    description: location.seoDescription,
    path: canonicalPath,
    areaServed: [
      location.city,
      "Pernambut",
      "Ambur",
      "Vellore District",
      "Tamil Nadu",
    ],
  });

  return (
    <>
      <JsonLd data={serviceJsonLd} />

      <PageHero
        eyebrow={location.eyebrow}
        title={location.h1}
        description={location.heroDescription}
        breadcrumbLabel={location.breadcrumbLabel}
        breadcrumbPath={canonicalPath}
      />

      {/* Local Capabilities Overview */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>
                  {COMPANY.name} ({COMPANY.legalName}) &bull;{" "}
                  {COMPANY.certification}
                </span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl">
                {location.regionalContextTitle}
              </h2>

              {location.regionalContextParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-slate-600"
                >
                  {paragraph}
                </p>
              ))}

              <div className="grid gap-4 pt-2 sm:grid-cols-3">
                {location.corridorAdvantages.map((adv) => (
                  <div
                    key={adv.title}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <h3 className="text-sm font-bold text-[#0B1F3A]">
                      {adv.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {adv.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Service Coverage Around Our Rajakkal Facility
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Every project is engineered and dispatched from our registered
                  facility in Rajakkal (Rajakal Village), Pernambut Taluk,
                  Vellore District — with no fabricated branch locations.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {location.serviceCoverageAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#0B1F3A]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified Local Contact Card */}
            <aside className="rounded-lg border border-slate-200 bg-slate-50 p-6 lg:col-span-5 sm:p-7">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Head Office &amp; Fabrication Hub
              </span>
              <h3 className="mt-1.5 text-xl font-bold text-[#0B1F3A]">
                {COMPANY.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {COMPANY.legalName}
              </p>

              <div className="mt-5 space-y-4 border-t border-slate-200 pt-5 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <address className="not-italic leading-relaxed text-slate-700">
                    {COMPANY.address.full}
                  </address>
                </div>

                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-2.5 font-bold text-[#0B1F3A] hover:text-emerald-700"
                >
                  <Phone className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>{COMPANY.phone}</span>
                </a>

                <div className="flex items-start gap-2.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <a
                      href={`mailto:${COMPANY.emailPrimary}`}
                      className="block font-semibold text-[#0B1F3A] hover:text-emerald-700 break-all"
                    >
                      {COMPANY.emailPrimary}
                    </a>
                    <a
                      href={`mailto:${COMPANY.emailSecondary}`}
                      className="block text-slate-600 hover:text-emerald-700 break-all"
                    >
                      {COMPANY.emailSecondary}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <span>Request Quotation for {location.city}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={COMPANY.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-100"
                >
                  View Facility on Google Maps
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Core Offerings */}
      <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0B1F3A] sm:text-3xl">
            Engineering Services Available in {location.city}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {location.coreOfferings.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#0B1F3A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <Link
                    href={`/services/${item.serviceSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    <span>Explore Service Specifications</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-slate-200 bg-white p-6">
            <h3 className="text-base font-bold text-[#0B1F3A]">
              Industrial Applications Across {location.districtOrState}
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {location.industrialApplications.map((app) => (
                <div
                  key={app}
                  className="flex items-start gap-2 text-sm text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{app}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Representative Projects */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[#0B1F3A]">
              Verified Execution Track Record
            </h2>
            <Link
              href="/projects"
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              All Projects &rarr;
            </Link>
          </div>
          <div className="mt-8 grid gap-7 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Other Regional Service Hubs */}
      <section className="border-t border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[#0B1F3A]">
            Nearby Industrial Corridors We Serve
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nearbyLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/${loc.slug}`}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-emerald-600 hover:text-emerald-700"
              >
                <span>{loc.breadcrumbLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaBanner />
    </>
  );
}
