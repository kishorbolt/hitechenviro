import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Cpu,
  ShieldCheck,
  Wrench,
  Activity,
  Gauge,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Our Infrastructure — Pernambut Steel Fabrication Hub, Vellore",
  description:
    "Explore Hitech Enviro Solutions' ISO 9001:2015 certified manufacturing & heavy steel fabrication facility in Pernambut, Vellore District, CAD design workflow, and instrumentation capabilities.",
  alternates: { canonical: "/infrastructure" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl("/infrastructure"),
    siteName: COMPANY.name,
    title: `Our Infrastructure | ${COMPANY.name}`,
    description:
      "ISO 9001:2015 certified structural steel & PEB fabrication facility in Pernambut Taluk, Vellore District with overhead EOT crane bays.",
    images: [
      {
        url: COMPANY.assets.homepageHero,
        width: COMPANY.assets.homepageHeroWidth,
        height: COMPANY.assets.homepageHeroHeight,
        alt: "Hitech Enviro Solutions heavy steel fabrication facility in Pernambut, Vellore District",
      },
    ],
  },
};

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing & Engineering Infrastructure"
        title="Shop-Fabricated Precision & Field Execution Strength"
        description="Backed by our ISO 9001:2015 certified fabrication facility in Pernambut, Vellore District, high-tensile material standards, CAD detailing, and certified field engineering teams."
        breadcrumbLabel="Our Infrastructure"
        breadcrumbPath="/infrastructure"
      />

      {/* Facility Highlight with Supplied Photo */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
                <Image
                  src={COMPANY.assets.homepageHero}
                  alt="Hitech Enviro Solutions Manufacturing and Heavy Steel Fabrication Facility in Pernambut, Vellore District, Tamil Nadu"
                  width={COMPANY.assets.homepageHeroWidth}
                  height={COMPANY.assets.homepageHeroHeight}
                  className="h-auto w-full object-contain"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-[#0B1F3A] px-5 py-3 text-xs text-slate-200">
                  <span className="font-semibold text-white">
                    Fabrication &amp; Assembly Bays — Dual Overhead Crane Access
                  </span>
                  <span className="font-mono text-emerald-400">
                    {COMPANY.certification}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="border-l-2 border-emerald-600 pl-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                Fabrication Facility
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Dedicated Structural &amp; Environmental Manufacturing Hub
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Located at Kadambur Main Road, Pernambut Taluk, Vellore District,
                our facility integrates wide-bay structural fabrication,
                overhead crane material handling, and equipment assembly for
                steel structures, Pre-Engineered Buildings, and treatment plant
                skids.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {[
                  "High-tensile structural steel & built-up 'I' section fabrication",
                  "Overhead EOT crane bays for heavy beam, column & truss handling",
                  "Dedicated machinery zones for cutting, drilling & precision assembly",
                  "Integrated staging for ETP, RO, filtration & pipeline skids",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <span>Schedule a Technical Discussion</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Operational Workflow & Material Standards */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <div className="border-l-2 border-emerald-600 pl-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              Engineering &amp; Equipment
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Design, Fabrication &amp; Instrumentation Capabilities
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Cpu,
                title: "CAD Modeling & Design",
                desc: "Advanced CAD structural detailing, primary/secondary PEB member optimization, and hydraulic process design aligned with international standards.",
              },
              {
                icon: ShieldCheck,
                title: "High-Grade Materials",
                desc: "High-tensile structural steel, Galvalume profiled roofing, insulated PUF panels, ACP facades, and industrial-grade membranes.",
              },
              {
                icon: Wrench,
                title: "Certified Field Erection",
                desc: "Dedicated site erection teams executing safe rigging, bolted structural assembly, cladding installation, and pipeline laying across India.",
              },
              {
                icon: Gauge,
                title: "Process & Monitoring Gear",
                desc: "Supply and integration of electromagnetic flow meters, multi-effect evaporators, Lamella clarifiers, and online stack/air gas analyzers.",
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal
                  key={card.title}
                  delay={idx * 0.05}
                  className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0B1F3A] text-emerald-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0B1F3A]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {card.desc}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specialized Equipment Supply */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-slate-200 bg-[#0B1F3A] p-8 text-white sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-400">
                  <Activity className="h-4 w-4" aria-hidden="true" />
                  <span>Environmental Monitoring &amp; Process Systems</span>
                </div>
                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                  Specialized Treatment &amp; Compliance Equipment
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Alongside turnkey plant construction, Hitech Enviro Solutions
                  supplies and integrates critical process and environmental
                  monitoring hardware required for continuous regulatory
                  compliance.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
                {[
                  "Electromagnetic Flow Meters",
                  "Multi-Effect Evaporators (ZLD)",
                  "Online Stack & Air Gas Analyzers",
                  "Lamella Clarifier Assemblies",
                  "UF & RO Membrane Modules",
                  "Automated Dosing & Control Skids",
                ].map((eq) => (
                  <div
                    key={eq}
                    className="flex items-center gap-2 rounded border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-slate-200"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span>{eq}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryCtaBanner />
    </>
  );
}
