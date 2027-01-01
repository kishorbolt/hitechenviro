import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/StructuredData";
import { buildGlobalSchemaGraph } from "@/lib/seo";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.domain),
  title: {
    default: `PEB Contractors & Industrial Fabrication in Rajakkal, Vellore | ${COMPANY.name}`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Looking for PEB contractors, engineers and industrial fabrication services in Rajakkal, Pernambut or Vellore? Explore Hitech Enviro Solutions for industrial buildings, structural steel fabrication, roofing and cladding solutions.",
  keywords: [
    "PEB contractors in Rajakkal",
    "PEB engineers in Rajakkal",
    "PEB construction company in Rajakkal",
    "PEB developers in Rajakkal",
    "PEB workers in Rajakkal",
    "Steel fabrication in Rajakkal",
    "PEB building contractors in Vellore",
    "Heavy industrial fabrication in Vellore",
    "Structural steel fabrication in Ambur",
    "Industrial shed contractors in Pernambut",
    "PEB fabrication company in Tamil Nadu",
    "Roofing and cladding contractors in Tamil Nadu",
    "Hitech Engineering and Enviro Solutions Private Limited",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/hitechlogo.png", sizes: "1630x965", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${COMPANY.domain}/`,
    siteName: COMPANY.name,
    title: `${COMPANY.name} | Steel Fabrication, PEB & Environmental Engineering`,
    description:
      "ISO 9001:2015 Certified structural steel fabrication in Pernambut, Vellore District, serving Ambur & Tamil Nadu with PEB sheds, roofing & cladding, and ETP/STP/RO/ZLD systems.",
    images: [
      {
        url: COMPANY.assets.homepageHero,
        width: COMPANY.assets.homepageHeroWidth,
        height: COMPANY.assets.homepageHeroHeight,
        alt: "Hitech Enviro Solutions — ISO 9001:2015 Certified Structural Steel Fabrication & PEB Facility in Pernambut, Vellore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | Steel Fabrication Works in Vellore & PEB Contractors`,
    description:
      "Pre-Engineered Buildings (PEB), Heavy Steel Fabrication in Vellore & Ambur, Cladding & Glazing, and Turnkey ETP/STP/RO/ZLD Systems.",
    images: [COMPANY.assets.homepageHero],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col bg-white text-[#0B1F3A] antialiased">
        <JsonLd data={buildGlobalSchemaGraph()} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
