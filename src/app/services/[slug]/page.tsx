import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICE_PAGES } from "@/data/servicePages";
import { PROJECTS } from "@/data/projects";
import { LOCATION_PAGES } from "@/data/locations";
import { PageHero } from "@/components/PageHero";
import { EngineeringSchematic } from "@/components/EngineeringSchematic";
import { ProjectCard } from "@/components/ProjectCard";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { JsonLd } from "@/components/StructuredData";
import { absoluteUrl, buildServiceSchema } from "@/lib/seo";

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICE_PAGES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_PAGES.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  const canonicalPath = `/services/${service.slug}`;
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: absoluteUrl(canonicalPath),
      siteName: COMPANY.name,
      title: service.seoTitle,
      description: service.seoDescription,
      images: [
        {
          url: COMPANY.assets.homepageHero,
          width: COMPANY.assets.homepageHeroWidth,
          height: COMPANY.assets.homepageHeroHeight,
          alt: `${service.title} — ${COMPANY.name} (${COMPANY.legalName})`,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = SERVICE_PAGES.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  const canonicalPath = `/services/${service.slug}`;
  const relatedProjects = PROJECTS.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );
  const relatedLocations = LOCATION_PAGES.filter((l) =>
    service.relatedLocationSlugs.includes(l.slug)
  );
  const otherServices = SERVICE_PAGES.filter((s) => s.slug !== service.slug);

  const serviceJsonLd = buildServiceSchema({
    name: service.title,
    serviceType: service.division,
    description: service.seoDescription,
    path: canonicalPath,
  });

  return (
    <>
      <JsonLd data={serviceJsonLd} />

      <PageHero
        eyebrow={service.heroEyebrow}
        title={service.title}
        description={service.heroDescription}
        breadcrumbLabel={service.shortTitle}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Our Services", path: "/services" },
          { name: service.shortTitle, path: canonicalPath },
        ]}
      />

      {/* Core Overview & Engineering Schematic */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 hover:text-emerald-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Engineering Divisions</span>
            </Link>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>{COMPANY.certification} Engineering &amp; Execution</span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl">
                Technical Capabilities &amp; Delivery Scope
              </h2>

              {service.overviewParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-slate-600"
                >
                  {paragraph}
                </p>
              ))}

              <div>
                <h3 className="text-lg font-bold text-[#0B1F3A]">
                  Key Engineering Specifications
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.specifications.map((spec) => (
                    <div
                      key={spec}
                      className="flex items-start gap-2.5 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#0B1F3A]">
                  Execution Workflow
                </h3>
                <div className="mt-4 space-y-3">
                  {service.engineeringProcess.map((stage, idx) => (
                    <div
                      key={stage.step}
                      className="rounded-lg border border-slate-200 bg-white p-5"
                    >
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700">
                        Stage 0{idx + 1}
                      </span>
                      <h4 className="mt-1 text-base font-bold text-[#0B1F3A]">
                        {stage.step}
                      </h4>
                      <p className="mt-1 text-sm text-slate-600">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                <EngineeringSchematic
                  kind={service.schematic}
                  tag={service.shortTitle}
                  title={service.title}
                  className="aspect-[16/10] w-full"
                />
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
                  Primary Industrial Applications
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {service.applications.map((app) => (
                    <li key={app} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-slate-200 pt-5 space-y-3">
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    <span>Request Technical Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={COMPANY.phoneHref}
                    className="flex w-full items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-100"
                  >
                    <Phone className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span>{COMPANY.phone}</span>
                  </a>
                </div>
              </div>

              {/* Regional Service Coverage */}
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Regional Industrial Service Areas</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Executed from our manufacturing hub in {COMPANY.address.city},{" "}
                  {COMPANY.address.state}:
                </p>
                <div className="mt-3 space-y-2">
                  {relatedLocations.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/${loc.slug}`}
                      className="flex items-center justify-between rounded border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-emerald-600 hover:text-emerald-700"
                    >
                      <span>{loc.breadcrumbLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#0B1F3A]">
                Relevant Project Portfolio
              </h2>
              <Link
                href="/projects"
                className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                View All Projects &rarr;
              </Link>
            </div>
            <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Engineering Services */}
      <section className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[#0B1F3A]">
            Explore Other Specialized Services
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="rounded-md border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-emerald-600 hover:bg-white hover:text-emerald-700"
              >
                {item.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaBanner />
    </>
  );
}
