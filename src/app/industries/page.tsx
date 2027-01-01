import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/data/company";
import { INDUSTRIES } from "@/data/industries";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { IndustryIcon } from "@/components/ServiceIcon";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Industries We Serve — Industrial Steel & Water Treatment",
  description:
    "Hitech Enviro Solutions serves Pharmaceuticals, Textile Industries, Power Plants, Laboratories & R&D, Commercial Buildings & IT Parks, and Automotive & Manufacturing facilities across Vellore, Tamil Nadu & India.",
  alternates: { canonical: "/industries" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl("/industries"),
    siteName: COMPANY.name,
    title: `Industries We Serve | ${COMPANY.name}`,
    description:
      "Structural infrastructure and turnkey ETP/STP/RO/ZLD water treatment solutions for pharmaceuticals, textiles, automotive, power plants, and IT parks.",
    images: [
      {
        url: COMPANY.assets.homepageHero,
        width: COMPANY.assets.homepageHeroWidth,
        height: COMPANY.assets.homepageHeroHeight,
        alt: "Industries served by Hitech Enviro Solutions across Vellore and Tamil Nadu",
      },
    ],
  },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries Served"
        title="Sector-Specific Engineering & Environmental Solutions"
        description="Tailored structural infrastructure and water treatment systems engineered for demanding manufacturing, utility, research, and commercial sectors."
        breadcrumbLabel="Industries We Serve"
        breadcrumbPath="/industries"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {INDUSTRIES.map((industry, idx) => (
              <Reveal
                key={industry.id}
                delay={idx * 0.05}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#0B1F3A] text-emerald-400">
                    <IndustryIcon
                      name={industry.iconName}
                      className="h-6 w-6"
                    />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Sector 0{idx + 1}
                    </span>
                    <h2 className="mt-0.5 text-2xl font-bold text-[#0B1F3A]">
                      {industry.name}
                    </h2>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {industry.shortDesc}
                </p>

                <div className="mt-5 rounded-md border border-slate-200 bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                    Typical Operational Requirements
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {industry.challenges}
                  </p>
                </div>

                <div className="mt-5 flex-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                    Solutions Delivered
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {industry.solutionsDelivered.map((sol) => (
                      <li key={sol} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    <span>Discuss a {industry.name} Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaBanner />
    </>
  );
}
