import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Ruler,
  Clock,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { PROJECTS } from "@/data/projects";
import { SERVICE_PAGES } from "@/data/servicePages";
import { EngineeringSchematic } from "@/components/EngineeringSchematic";
import { ProjectCard } from "@/components/ProjectCard";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { JsonLd } from "@/components/StructuredData";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildServiceSchema,
} from "@/lib/seo";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  const canonicalPath = `/projects/${project.slug}`;
  return {
    title: project.seoTitle,
    description: project.seoDescription,
    keywords: project.serviceKeywords,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url: absoluteUrl(canonicalPath),
      siteName: COMPANY.name,
      title: project.seoTitle,
      description: project.seoDescription,
      images: [
        {
          url: project.image ?? COMPANY.assets.homepageHero,
          width: project.imageWidth ?? COMPANY.assets.homepageHeroWidth,
          height: project.imageHeight ?? COMPANY.assets.homepageHeroHeight,
          alt: project.imageAlt,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }

  const canonicalPath = `/projects/${project.slug}`;
  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);
  const relatedServices = SERVICE_PAGES.filter((s) =>
    project.relatedServiceSlugs.includes(s.slug)
  );

  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Projects Portfolio", path: "/projects" },
    { name: project.title, path: canonicalPath },
  ]);

  const serviceJsonLd = buildServiceSchema({
    name: project.title,
    serviceType: project.category,
    description: project.description,
    path: canonicalPath,
    areaServed: [project.location, "Vellore District", "Tamil Nadu", "India"],
  });

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={serviceJsonLd} />

      {/* Header Banner */}
      <section className="bg-[#0B1F3A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 hover:text-emerald-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Project Portfolio</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="rounded bg-emerald-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {project.category}
            </span>
            <span className="rounded border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
              {project.status}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>

          <div className="mt-5 flex flex-wrap gap-6 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              {project.location}
            </span>
            {project.areaOrCapacity && (
              <span className="inline-flex items-center gap-2 font-mono">
                <Ruler className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                {project.areaOrCapacity}
              </span>
            )}
            {project.duration && (
              <span className="inline-flex items-center gap-2 font-mono">
                <Clock className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                {project.duration}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Visual + Overview */}
            <div className="space-y-8 lg:col-span-8">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-[#081A33] shadow-md">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={project.imageWidth ?? 1200}
                    height={project.imageHeight ?? 900}
                    className="h-auto w-full object-contain"
                    priority
                  />
                ) : (
                  <EngineeringSchematic
                    kind={project.schematic}
                    tag={project.category}
                    title={project.title}
                    className="aspect-[16/9] w-full"
                  />
                )}
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A]">
                  Project Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {project.description}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A]">
                  Executed Scope of Work
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.scopeOfWork.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Service Capabilities */}
              {relatedServices.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold text-[#0B1F3A]">
                    Engineering Capabilities Applied
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {relatedServices.map((srv) => (
                      <Link
                        key={srv.slug}
                        href={`/services/${srv.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-emerald-600 hover:bg-white hover:text-emerald-700"
                      >
                        <span>{srv.shortTitle}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Technical Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>Technical Summary</span>
                </div>
                <ul className="mt-4 divide-y divide-slate-200 text-sm">
                  {project.technicalHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="py-3 font-medium text-[#0B1F3A]"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    <span>Request Similar Project Proposal</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="text-sm font-bold text-[#0B1F3A]">
                  Engineering Schematic Preview
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Reference division architecture for {project.category}
                </p>
                <div className="mt-4 overflow-hidden rounded-md">
                  <EngineeringSchematic
                    kind={project.schematic}
                    tag={project.category}
                    className="aspect-[16/10] w-full"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                  Regional Engineering Desks
                </h3>
                <div className="mt-3 space-y-2 text-xs">
                  <Link
                    href="/steel-fabrication-vellore"
                    className="block font-semibold text-emerald-700 hover:underline"
                  >
                    Steel Fabrication Works in Vellore &rarr;
                  </Link>
                  <Link
                    href="/steel-fabrication-ambur"
                    className="block font-semibold text-emerald-700 hover:underline"
                  >
                    Industrial Steel Fabrication in Ambur &rarr;
                  </Link>
                  <Link
                    href="/industrial-fabrication-pernambut"
                    className="block font-semibold text-emerald-700 hover:underline"
                  >
                    Industrial Fabrication in Pernambut &rarr;
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[#0B1F3A]">
              More From Our Portfolio
            </h2>
            <Link
              href="/projects"
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              All Projects &rarr;
            </Link>
          </div>
          <div className="mt-8 grid gap-7 md:grid-cols-3">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaBanner />
    </>
  );
}
