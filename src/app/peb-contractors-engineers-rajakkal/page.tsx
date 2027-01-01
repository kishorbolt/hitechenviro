import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { LOCATION_PAGES } from "@/data/locations";
import { LocationLandingPage } from "@/components/LocationLandingPage";
import { absoluteUrl } from "@/lib/seo";

const location = LOCATION_PAGES.find(
  (l) => l.slug === "peb-contractors-engineers-rajakkal"
)!;

export const metadata: Metadata = {
  title: location.seoTitle,
  description: location.seoDescription,
  keywords: location.keywords,
  alternates: { canonical: `/${location.slug}` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl(`/${location.slug}`),
    siteName: COMPANY.name,
    title: location.seoTitle,
    description: location.seoDescription,
    images: [
      {
        url: COMPANY.assets.homepageHero,
        width: COMPANY.assets.homepageHeroWidth,
        height: COMPANY.assets.homepageHeroHeight,
        alt: `${location.h1} — ${COMPANY.name} (${COMPANY.legalName})`,
      },
    ],
  },
};

export default function PebContractorsEngineersRajakkalPage() {
  return <LocationLandingPage location={location} />;
}
