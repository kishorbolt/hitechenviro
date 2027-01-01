import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Target,
  Eye,
  Leaf,
  Award,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Hitech Enviro Solutions (Hitech Engineering and Enviro Solutions Private Limited) — an ISO 9001:2015 Certified engineering company in Pernambut, Vellore District, Tamil Nadu specializing in PEB, structural steel fabrication, and ETP/STP/ZLD systems.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl("/about"),
    siteName: COMPANY.name,
    title: `About Us | ${COMPANY.name}`,
    description:
      "ISO 9001:2015 Certified industrial engineering partner in Vellore District, Tamil Nadu specializing in steel fabrication, PEB, cladding, and water treatment.",
    images: [
      {
        url: COMPANY.assets.homepageHero,
        width: COMPANY.assets.homepageHeroWidth,
        height: COMPANY.assets.homepageHeroHeight,
        alt: "Hitech Enviro Solutions ISO 9001:2015 Certified Facility in Pernambut, Vellore District",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Hitech Enviro Solutions"
        title="Engineering Excellence & Environmental Responsibility"
        description="An ISO 9001:2015 Certified industrial engineering partner delivering heavy structural steel fabrication, Pre-Engineered Buildings, and sustainable water treatment systems across India."
        breadcrumbLabel="About Us"
        breadcrumbPath="/about"
      />

      {/* Company Introduction & Facility Overview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="border-l-2 border-emerald-600 pl-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                Company Introduction
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Built for Industrial Reliability Across Structural &amp;
                Environmental Domains
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Operating from our manufacturing and engineering facility in
                Pernambut Taluk, Vellore District, Tamil Nadu,{" "}
                <strong className="text-[#0B1F3A]">{COMPANY.name}</strong> (
                <span className="font-medium text-[#0B1F3A]">
                  {COMPANY.legalName}
                </span>
                ) serves industrial, commercial, and infrastructure clients
                across India.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Our dual-division model integrates structural steel fabrication,
                Pre-Engineered Buildings (PEB), and architectural cladding &amp;
                glazing with turnkey Effluent Treatment Plants (ETP), Sewage
                Treatment Plants (STP), Reverse Osmosis (RO), Zero Liquid
                Discharge (ZLD), pipeline works, and plant Operation &amp;
                Maintenance (O&amp;M).
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4">
                {COMPANY.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="font-mono text-xl font-bold text-emerald-700">
                      {m.value}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#0B1F3A]">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-md">
                <Image
                  src={COMPANY.assets.homepageHero}
                  alt="Hitech Enviro Solutions (Hitech Engineering and Enviro Solutions Private Limited) ISO 9001:2015 Certified Manufacturing Facility in Pernambut, Vellore"
                  width={COMPANY.assets.homepageHeroWidth}
                  height={COMPANY.assets.homepageHeroHeight}
                  className="h-auto w-full object-contain"
                />
                <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs text-slate-600">
                  <strong className="text-[#0B1F3A]">
                    {COMPANY.name} — {COMPANY.certification}
                  </strong>{" "}
                  &bull; {COMPANY.address.city}, {COMPANY.address.state}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0B1F3A] text-emerald-400">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#0B1F3A]">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {COMPANY.vision}
              </p>
            </Reveal>

            <Reveal
              delay={0.08}
              className="rounded-lg border border-slate-200 bg-[#0B1F3A] p-8 text-white shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-emerald-600 text-white">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-white">
                Our Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                {COMPANY.mission}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Four Pillars: Quality, Engineering, Environment, Customer Satisfaction */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <div className="border-l-2 border-emerald-600 pl-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              Operating Standards
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Four Pillars of Corporate Commitment
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: ShieldCheck,
                title: "Commitment to Quality (ISO 9001:2015)",
                desc: "Our ISO 9001:2015 certified quality management framework governs material traceability, high-tensile steel fabrication tolerances, weld inspections, and water treatment commissioning parameters.",
                points: [
                  "Standardized shop-floor quality checks and dimensional inspection",
                  "Code-compliant structural design and tested membrane/filtration assemblies",
                ],
              },
              {
                icon: Award,
                title: "Engineering Excellence",
                desc: "Every structure and treatment plant begins with rigorous site assessment and CAD/hydraulic engineering to achieve safe load performance, rapid erection, and reliable plant uptime.",
                points: [
                  "Primary 'I' section and secondary Z/C member optimization for PEB",
                  "High-rate Lamella clarification, UF, RO, and ZLD process integration",
                ],
              },
              {
                icon: Leaf,
                title: "Environmental Responsibility",
                desc: "We engineer wastewater recovery systems designed to conserve water, eliminate liquid discharge, and keep industrial facilities aligned with statutory environmental regulations.",
                points: [
                  "Zero Liquid Discharge (ZLD) and closed-loop water recycling systems",
                  "Online monitoring instruments for continuous stack and effluent tracking",
                ],
              },
              {
                icon: Users,
                title: "Customer Satisfaction",
                desc: "From initial consultation through post-handover Operation & Maintenance (O&M), we align schedules, budgets, and technical support with client plant priorities.",
                points: [
                  "On-schedule project delivery (e.g., 50,000 sq. ft. builds in 6 months)",
                  "Dedicated O&M / AMC contracts for sustained operational efficiency",
                ],
              },
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal
                  key={pillar.title}
                  delay={idx * 0.05}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-7"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-[#0B1F3A] text-emerald-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0B1F3A]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {pillar.desc}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-700">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="border-l-2 border-emerald-600 pl-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                Corporate Ethos
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Our Core Values
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              <span>View Completed Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY.values.map((val, idx) => (
              <Reveal
                key={val.title}
                delay={idx * 0.04}
                className="rounded-lg border border-slate-200 bg-white p-6"
              >
                <span className="font-mono text-xs font-bold text-emerald-700">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#0B1F3A]">
                  {val.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaBanner />
    </>
  );
}
