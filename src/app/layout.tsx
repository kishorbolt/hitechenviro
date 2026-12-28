import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.domain),
  title: {
    default: `${COMPANY.name} | Pre-Engineered Buildings, Structural Steel & Water Treatment`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "ISO 9001:2015 Certified industrial engineering partner in Tamil Nadu delivering Pre-Engineered Buildings (PEB), structural steel fabrication, cladding & glazing, and turnkey ETP/STP/RO/ZLD water treatment solutions across India.",
  keywords: [
    "Hitech Enviro Solutions",
    "Pre-Engineered Buildings PEB India",
    "Structural Steel Fabrication Tamil Nadu",
    "Effluent Treatment Plant ETP",
    "Sewage Treatment Plant STP",
    "Zero Liquid Discharge ZLD",
    "Cladding and Glazing Vellore",
    "Industrial Engineering Pernambut Vellore",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY.domain,
    siteName: COMPANY.name,
    title: `${COMPANY.name} | Industrial Engineering & Environmental Solutions`,
    description:
      "ISO 9001:2015 Certified engineering company specializing in Pre-Engineered Buildings (PEB), heavy structural steel fabrication, cladding & glazing, and ETP/STP/RO/ZLD wastewater systems.",
    images: [
      {
        url: COMPANY.assets.homepageHero,
        width: 1200,
        height: 900,
        alt: "Hitech Enviro Solutions — ISO 9001:2015 Certified Manufacturing & Fabrication Facility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | Industrial Engineering & Environmental Solutions`,
    description:
      "Pre-Engineered Buildings (PEB), Structural Steel Fabrication, Cladding & Glazing, and Turnkey Water & Wastewater Treatment Systems.",
    images: [COMPANY.assets.homepageHero],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    url: COMPANY.domain,
    logo: `${COMPANY.domain}${COMPANY.assets.logo}`,
    image: `${COMPANY.domain}${COMPANY.assets.homepageHero}`,
    telephone: COMPANY.phone,
    email: COMPANY.emailPrimary,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "No. 346-2B & 2C, Rajakkal Village & Post, Near Kalleri Mount, Kadambur Main Road",
      addressLocality: "Pernambut Taluk, Vellore District",
      addressRegion: "Tamil Nadu",
      postalCode: "635805",
      addressCountry: "IN",
    },
    areaServed: "IN",
  };

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col bg-white text-[#0B1F3A] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
