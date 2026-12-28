import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { GalleryGrid } from "@/components/GalleryGrid";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View facility photography, corporate brand assets, and technical engineering visuals from Hitech Enviro Solutions.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Media & Technical Gallery"
        title="Facility Photography & Engineering Visuals"
        description="Inspect our ISO 9001:2015 certified fabrication facility alongside structural steel, Pre-Engineered Building, cladding, and water treatment engineering schematics."
        breadcrumbLabel="Gallery"
      />

      <section className="bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>

      <EnquiryCtaBanner />
    </>
  );
}
