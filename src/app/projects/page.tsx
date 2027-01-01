import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { PageHero } from "@/components/PageHero";
import { ProjectsCatalog } from "@/components/ProjectsCatalog";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Projects Portfolio — Structural Steel, PEB & Water Treatment",
  description:
    "Explore completed industrial projects by Hitech Enviro Solutions across Tamil Nadu and India: 50,000 sq. ft. structural steel mezzanine floors, Pre-Engineered Building factory sheds, Galvalume cladding, and ETP/RO/ZLD systems.",
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl("/projects"),
    siteName: COMPANY.name,
    title: `Projects Portfolio | ${COMPANY.name}`,
    description:
      "Completed structural steel fabrication, Pre-Engineered Buildings (PEB), cladding & glazing, and water treatment executions across India.",
    images: [
      {
        url: COMPANY.assets.homepageHero,
        width: COMPANY.assets.homepageHeroWidth,
        height: COMPANY.assets.homepageHeroHeight,
        alt: "Hitech Enviro Solutions Industrial Engineering Projects Portfolio",
      },
    ],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project Portfolio"
        title="Industrial & Environmental Engineering Executions"
        description="Filter our completed projects and verified division scopes across Structural Steel Fabrication, Pre-Engineered Buildings (PEB), Cladding & Glazing, and Water & Wastewater Treatment."
        breadcrumbLabel="Projects"
        breadcrumbPath="/projects"
      />

      <section className="bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsCatalog />
        </div>
      </section>

      <EnquiryCtaBanner />
    </>
  );
}
