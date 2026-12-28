import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProjectsCatalog } from "@/components/ProjectsCatalog";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";

export const metadata: Metadata = {
  title: "Projects Portfolio",
  description:
    "Explore Hitech Enviro Solutions' structural steel fabrication, Pre-Engineered Buildings (PEB), cladding & glazing, and water & wastewater treatment projects across India.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project Portfolio"
        title="Industrial & Environmental Engineering Executions"
        description="Filter our completed projects and verified division scopes across Structural Steel Fabrication, Pre-Engineered Buildings (PEB), Cladding & Glazing, and Water & Wastewater Treatment."
        breadcrumbLabel="Projects"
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
