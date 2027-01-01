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
    default: `Steel Fabrication Works in Vellore, PEB & Water Treatment | ${COMPANY.name}`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Hitech Enviro Solutions (Hitech Engineering and Enviro Solutions Private Limited) — ISO 9001:2015 Certified steel fabrication works in Vellore, heavy steel fabrication near Ambur & Pernambut, PEB contractors in Vellore, industrial sheds, cladding, and ETP/STP/RO/ZLD water treatment plants across Tamil Nadu & India.",
  keywords: [
    "Hitech Enviro Solutions",
    "Hitech Engineering and Enviro Solutions Private Limited",
    "Steel Fabrication Works in Vellore",
    "Heavy Steel Fabrication in Vellore",
    "Industrial Steel Fabrication in Ambur",
    "Structural Steel Fabrication in Tamil Nadu",
    "PEB Contractors in Vellore",
    "Industrial Shed Manufacturers in Vellore",
    "Heavy Fabrication Contractors near Ambur",
    "ETP STP RO ZLD Systems Tamil Nadu",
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
