import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { PageHero } from "@/components/PageHero";
import { GalleryGrid } from "@/components/GalleryGrid";
import { EnquiryCtaBanner } from "@/components/EnquiryCtaBanner";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Facility & Engineering Gallery",
  description:
    "View facility photography of Hitech Enviro Solutions in Pernambut, Vellore District alongside structural steel, PEB, cladding, and ETP/STP/ZLD engineering visuals.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl("/gallery"),
    siteName: COMPANY.name,
    title: `Media & Technical Gallery | ${COMPANY.name}`,
    description:
      "Facility photography, corporate identity, and engineering visuals from Hitech Enviro Solutions in Vellore District, Tamil Nadu.",
    images: [
      {
        url: COMPANY.assets.homepageHero,
        width: COMPANY.assets.homepageHeroWidth,
        height: COMPANY.assets.homepageHeroHeight,
        alt: "Hitech Enviro Solutions fabrication facility and engineering gallery",
      },
    ],
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Media & Technical Gallery"
        title="Facility Photography & Engineering Visuals"
        description="Inspect our ISO 9001:2015 certified fabrication facility alongside structural steel, Pre-Engineered Building, cladding, and water treatment engineering schematics."
        breadcrumbLabel="Gallery"
        breadcrumbPath="/gallery"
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
