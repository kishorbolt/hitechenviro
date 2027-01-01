import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Compass,
  Cpu,
  HardHat,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { SERVICE_PAGES } from "@/data/servicePages";
import { LOCATION_PAGES } from "@/data/locations";
import { PROJECTS } from "@/data/projects";
import { INDUSTRIES } from "@/data/industries";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon, IndustryIcon } from "@/components/ServiceIcon";
import { ProjectCard } from "@/components/ProjectCard";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { HeroVideo } from "@/components/HeroVideo";
import { buildSignedHlsBundle } from "@/lib/hlsManifest";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute:
      "PEB Contractors & Industrial Fabrication in Rajakkal, Vellore | Hitech Enviro Solutions",
  },
  description:
    "Looking for PEB contractors, engineers and industrial fabrication services in Rajakkal, Pernambut or Vellore? Explore Hitech Enviro Solutions for industrial buildings, structural steel fabrication, roofing and cladding solutions.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${COMPANY.domain}/`,
    siteName: COMPANY.name,
    title:
      "PEB Contractors & Industrial Fabrication in Rajakkal, Vellore | Hitech Enviro Solutions",
    description:
      "PEB contractors, PEB engineers, industrial shed construction, heavy steel fabrication, roofing & cladding, and ETP/STP/ZLD systems in Rajakkal, Pernambut, Vellore & Ambur.",
    images: [
      {
        url: COMPANY.assets.homepageHero,
        width: COMPANY.assets.homepageHeroWidth,
        height: COMPANY.assets.homepageHeroHeight,
        alt: "Hitech Enviro Solutions ISO 9001:2015 Certified PEB & Steel Fabrication Facility in Rajakkal, Pernambut, Vellore District",
      },
    ],
  },
};

export default async function HomePage() {
  const reqHeaders = await headers();
  const ua = reqHeaders.get("user-agent") ?? "";
  const isSafariNative =
    /Safari/i.test(ua) && !/Chrome|Chromium|Edg|OPR|Android/i.test(ua);

  const hlsBundle = buildSignedHlsBundle();

  // Inline early prefetch starts seg_000 & seg_001 immediately at HTML parse time
  // matched to RAM & network speed (360p for <=2GB/slow 3G, 480p for 4G/desktop).
  const prefetchScript = !isSafariNative
    ? `(function(){try{var c=navigator.connection;var dm=navigator.deviceMemory;var hc=navigator.hardwareConcurrency||4;var slow=!!(c&&(c.saveData||c.effectiveType==="2g"||c.effectiveType==="slow-2g"||c.effectiveType==="3g"));var lowRam=(typeof dm==="number"&&dm<=2)||(window.matchMedia("(max-width:767px)").matches&&hc<=4);var urls=(slow||lowRam)?${JSON.stringify(
        hlsBundle.lowInitialSegUrls
      )}:${JSON.stringify(
        hlsBundle.standardInitialSegUrls
      )};if(c&&c.saveData)urls=urls.slice(0,1);window.__hitechSegs={};urls.forEach(function(u){var t0=performance.now();window.__hitechSegs[u]={startMs:t0,promise:fetch(u,{credentials:"same-origin"}).then(function(r){var tf=performance.now();return r.ok?r.arrayBuffer().then(function(b){return{buf:b,res:r,firstMs:tf,endMs:performance.now()};}):null;}).catch(function(){return null;})};});}catch(e){}})();`
    : null;

  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);
  const structuralServices = SERVICES.filter(
    (s) => s.division === "Structural & Industrial Engineering"
  );
  const enviroServices = SERVICES.filter(
    (s) => s.division === "Environmental & Water Treatment"
  );

  return (
    <>
      {prefetchScript && (
        <script dangerouslySetInnerHTML={{ __html: prefetchScript }} />
      )}
      {/* 1. FIRST SECTION — UNOBSTRUCTED FULL-SCREEN DRONE VIDEO ONLY */}
      <HeroVideo bundle={hlsBundle} isSafariNative={isSafariNative} />

      {/* 2. SECOND SECTION — COMPANY INTRODUCTION (SEPARATE DEEP NAVY SECTION) */}
      <section className="border-t border-white/10 bg-[#0B1F3A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>{COMPANY.certification.toUpperCase()}</span>
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-300">
                  HITECH ENVIRO SOLUTIONS &bull; RAJAKKAL, PERNAMBUT &amp; VELLORE
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                PEB Contractors, Industrial Steel Fabrication &amp; Water
                Solutions
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
                Engineered by our PEB engineers and steel fabrication teams in
                Rajakkal, Pernambut Taluk — delivering Pre-Engineered Buildings
                (PEB), heavy industrial sheds, roofing &amp; cladding, and
                turnkey ETP, STP, RO &amp; Zero Liquid Discharge systems across
                Vellore, Ambur &amp; India.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row shrink-0">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-500"
              >
                <span>Explore Our Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <span>Request a Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THIRD SECTION — COMPANY STATISTICS */}
      <section className="border-t border-white/10 bg-[#071426] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-4 sm:divide-y-0">
          {COMPANY.metrics.map((metric) => (
            <div key={metric.label} className="px-5 py-6 sm:px-6">
              <div className="font-mono text-2xl font-bold text-emerald-400 sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-white">
                {metric.label}
              </div>
              <div className="mt-1 text-xs leading-relaxed text-slate-400">
                {metric.detail}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. ABOUT HITECH ENVIRO SOLUTIONS */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="border-l-2 border-emerald-600 pl-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                Corporate Profile
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
                Integrated Structural Engineering &amp; Environmental
                Compliance
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Headquartered at Rajakkal Village (Rajakal) in Pernambut Taluk,
                Vellore District, Tamil Nadu,{" "}
                <strong className="text-[#0B1F3A]">{COMPANY.name}</strong> (
                <span className="font-medium text-[#0B1F3A]">
                  {COMPANY.legalName}
                </span>
                ) serves businesses seeking dependable PEB contractors, PEB
                developers, heavy industrial steel fabrication in Vellore, and
                structural steel fabrication in Ambur &amp; Ranipet District.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                With over 10 years of engineering excellence and 100+ projects
                delivered across India, our teams unite shop-fabricated steel
                precision with regulatory-compliant ETP, STP, Reverse Osmosis,
                and Zero Liquid Discharge installations.
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <span>Read Company Profile</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/infrastructure"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50"
                >
                  <span>Explore Our Infrastructure</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                  Our Vision
                </span>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {COMPANY.vision}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-[#0B1F3A] p-6 text-white">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
                  Our Mission
                </span>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  {COMPANY.mission}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-6 sm:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
                      Single-Source Turnkey Accountability
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      From CAD structural modeling and steel fabrication to
                      effluent treatment commissioning and ongoing O&amp;M.
                    </p>
                  </div>
                  <Link
                    href="/services"
                    className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap"
                  >
                    All Capabilities &rarr;
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES SHOWCASE */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="border-l-2 border-emerald-600 pl-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                Core Capabilities
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
                Two Specialized Engineering Divisions
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Purpose-built industrial structures and compliant environmental
                treatment systems engineered to international and statutory
                standards.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-emerald-700"
            >
              <span>View Complete Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          {/* Division 1: Structural & Industrial */}
          <div className="mt-12">
            <div className="mb-5 flex items-center gap-3">
              <span className="rounded bg-[#0B1F3A] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-white">
                Division 01
              </span>
              <h3 className="text-lg font-bold text-[#0B1F3A]">
                Structural Steel, Pre-Engineered Buildings &amp; Building
                Envelopes
              </h3>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {structuralServices.map((service, idx) => (
                <Reveal
                  key={service.id}
                  delay={idx * 0.05}
                  className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-emerald-600/40 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0B1F3A] text-emerald-400">
                    <ServiceIcon kind={service.schematic} className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-[#0B1F3A]">
                    {service.title}
                  </h4>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-700">
                    {service.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={(() => {
                      const matched = SERVICE_PAGES.find(
                        (sp) => sp.anchorId === service.id
                      );
                      return matched
                        ? `/services/${matched.slug}`
                        : `/services#${service.id}`;
                    })()}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    <span>Explore Specifications</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Division 2: Environmental & Water Treatment */}
          <div className="mt-12">
            <div className="mb-5 flex items-center gap-3">
              <span className="rounded bg-emerald-700 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-white">
                Division 02
              </span>
              <h3 className="text-lg font-bold text-[#0B1F3A]">
                Environmental, Water &amp; Wastewater Treatment Systems
              </h3>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {enviroServices.map((service, idx) => (
                <Reveal
                  key={service.id}
                  delay={idx * 0.05}
                  className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-emerald-600/40 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-emerald-700 text-white">
                    <ServiceIcon kind={service.schematic} className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-[#0B1F3A]">
                    {service.title}
                  </h4>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-700">
                    {service.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={(() => {
                      const matched = SERVICE_PAGES.find(
                        (sp) => sp.anchorId === service.id
                      );
                      return matched
                        ? `/services/${matched.slug}`
                        : `/services#${service.id}`;
                    })()}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    <span>Explore Specifications</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS SECTION */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="border-l-2 border-emerald-600 pl-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                Project Portfolio
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
                Featured Industrial Executions
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Documented structural steel, Pre-Engineered Building, cladding,
                and environmental engineering scopes delivered across India.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          {/* Regional Service Hubs & Dedicated Disciplines */}
          <div className="mt-12 rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 md:flex-row md:items-center">
              <div>
                <h3 className="text-lg font-bold text-[#0B1F3A]">
                  Regional PEB &amp; Steel Fabrication Coverage Across Rajakkal,
                  Pernambut, Vellore &amp; Ambur
                </h3>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  Engineered and dispatched directly from our facility on
                  Kadambur Main Road, Rajakkal Village (Pernambut Taluk) to
                  industrial hubs across Vellore, Ambur, Ranipet District &amp;
                  Tamil Nadu.
                </p>
              </div>
              <Link
                href="/services"
                className="text-xs font-semibold uppercase tracking-wider text-emerald-700 hover:underline whitespace-nowrap"
              >
                All 8 Specialized Services &rarr;
              </Link>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {LOCATION_PAGES.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/${loc.slug}`}
                  className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-emerald-600 hover:text-emerald-700 sm:text-sm"
                >
                  <span>{loc.breadcrumbLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES SERVED */}
      <section className="border-t border-slate-200 bg-[#0B1F3A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="border-l-2 border-emerald-400 pl-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-400">
                Sectors We Serve
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Engineering Across Critical Industrial Sectors
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Supporting process industries, heavy manufacturing, and
                commercial developments requiring strict environmental compliance
                and resilient steel structures.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
            >
              <span>Explore All Industries</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry, idx) => (
              <Reveal
                key={industry.id}
                delay={idx * 0.04}
                className="rounded-lg border border-white/10 bg-white/5 p-6 transition-colors hover:border-emerald-400/40 hover:bg-white/[0.08]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded bg-emerald-500/15 text-emerald-400">
                  <IndustryIcon name={industry.iconName} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">
                  {industry.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {industry.shortDesc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ENGINEERING CAPABILITIES & WHY CHOOSE US */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Engineering Workflow */}
            <Reveal className="lg:col-span-6">
              <div className="border-l-2 border-emerald-600 pl-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                Execution Methodology
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Engineering &amp; Technical Capabilities
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Every project follows a disciplined four-stage engineering
                lifecycle from site evaluation to commissioning.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  {
                    step: "01",
                    title: "Site Consultation & Feasibility Assessment",
                    desc: "Structural load profiling, effluent characterization, and layout planning aligned with statutory norms.",
                    icon: Compass,
                  },
                  {
                    step: "02",
                    title: "CAD Modeling & Process Engineering",
                    desc: "Detailed structural steel & PEB member sizing, hydraulic flow diagrams, and membrane recovery design.",
                    icon: Cpu,
                  },
                  {
                    step: "03",
                    title: "Precision Shop Fabrication & Quality Control",
                    desc: "High-tensile steel fabrication, welding checks, and equipment assembly at our ISO 9001:2015 certified facility.",
                    icon: ShieldCheck,
                  },
                  {
                    step: "04",
                    title: "On-Site Erection, Commissioning & O&M",
                    desc: "Certified field erection teams, pipeline pressure testing, online analyzer integration, and ongoing AMC support.",
                    icon: HardHat,
                  },
                ].map((stage) => {
                  const Icon = stage.icon;
                  return (
                    <div
                      key={stage.step}
                      className="flex gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-xs"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#0B1F3A] font-mono text-xs font-bold text-emerald-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                          Stage {stage.step}
                        </div>
                        <h3 className="text-base font-bold text-[#0B1F3A]">
                          {stage.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">
                          {stage.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            {/* Why Choose Hitech Enviro Solutions */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="border-l-2 border-emerald-600 pl-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                Why Choose Us
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Built on Precision, Compliance &amp; Accountability
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Industrial clients partner with Hitech Enviro Solutions for
                integrated infrastructure delivery and reliable environmental
                performance.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "ISO 9001:2015 Certified",
                    desc: "Documented quality management across fabrication, structural erection, and water treatment delivery.",
                  },
                  {
                    title: "Dual-Division Integration",
                    desc: "Combine PEB factory sheds, structural steel, cladding, and ETP/STP utilities under one engineering partner.",
                  },
                  {
                    title: "Regulatory & ZLD Focus",
                    desc: "Water recovery systems engineered for Zero Liquid Discharge compliance and resource conservation.",
                  },
                  {
                    title: "10+ Years & 100+ Projects",
                    desc: "Demonstrated pan-India execution across Tamil Nadu, Maharashtra, and industrial corridors.",
                  },
                  {
                    title: "High-Tensile Steel Standards",
                    desc: "Primary built-up sections, secondary Z/C members, and Galvalume/PUF envelopes built to code.",
                  },
                  {
                    title: "Dedicated O&M Support",
                    desc: "Continued plant reliability through trained operators, preventive maintenance, and flow instrumentation.",
                  },
                ].map((reason) => (
                  <div
                    key={reason.title}
                    className="rounded-lg border border-slate-200 bg-white p-5"
                  >
                    <h3 className="text-sm font-bold text-[#0B1F3A]">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {reason.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Direct Corporate Contact Card */}
              <div className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
                  Direct Corporate Office Contact
                </h3>
                <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <a
                    href={COMPANY.phoneHref}
                    className="flex items-center gap-2.5 font-semibold text-[#0B1F3A] hover:text-emerald-700"
                  >
                    <Phone className="h-4 w-4 text-emerald-600" />
                    <span>{COMPANY.phone}</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY.emailPrimary}`}
                    className="flex items-center gap-2.5 font-medium text-slate-700 hover:text-emerald-700 break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{COMPANY.emailPrimary}</span>
                  </a>
                  <div className="flex items-start gap-2.5 text-xs text-slate-600 sm:col-span-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{COMPANY.address.full}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. PROJECT ENQUIRY CTA */}
      <EnquiryCtaBanner />
    </>
  );
}
