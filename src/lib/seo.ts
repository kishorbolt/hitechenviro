import { COMPANY } from "@/data/company";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function absoluteUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return cleanPath === "/" ? `${COMPANY.domain}/` : `${COMPANY.domain}${cleanPath}`;
}

export function buildPostalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress:
      "No. 346-2B & 2C, Rajakkal Village & Post, Near Kalleri Mount, Kadambur Main Road",
    addressLocality: "Pernambut Taluk, Vellore District",
    addressRegion: COMPANY.address.state,
    postalCode: COMPANY.address.postalCode,
    addressCountry: COMPANY.address.country,
  };
}

export function buildGlobalSchemaGraph() {
  const domain = COMPANY.domain;
  const address = buildPostalAddress();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${domain}/#organization`,
        name: COMPANY.name,
        legalName: COMPANY.legalName,
        alternateName: [COMPANY.legalName, COMPANY.shortName],
        url: `${domain}/`,
        logo: {
          "@type": "ImageObject",
          "@id": `${domain}/#logo`,
          url: `${domain}${COMPANY.assets.logo}`,
          contentUrl: `${domain}${COMPANY.assets.logo}`,
          width: COMPANY.assets.logoWidth,
          height: COMPANY.assets.logoHeight,
          caption: `${COMPANY.name} (${COMPANY.legalName}) — ${COMPANY.certification}`,
        },
        image: {
          "@id": `${domain}/#facility-image`,
        },
        telephone: COMPANY.phone,
        email: COMPANY.emailPrimary,
        address,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-9715616589",
            email: COMPANY.emailPrimary,
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Tamil"],
          },
        ],
        areaServed: [
          { "@type": "Place", name: "Rajakkal" },
          { "@type": "Place", name: "Rajakal" },
          { "@type": "City", name: "Pernambut" },
          { "@type": "City", name: "Ambur" },
          { "@type": "City", name: "Vellore" },
          { "@type": "AdministrativeArea", name: "Ranipet District" },
          { "@type": "State", name: "Tamil Nadu" },
          { "@type": "Country", name: "India" },
        ],
        knowsAbout: [
          "Pre-Engineered Buildings (PEB)",
          "PEB Engineering and Construction",
          "Industrial Shed Construction",
          "Heavy Steel Fabrication",
          "Structural Steel Fabrication",
          "Roofing and Cladding Systems",
          "Industrial Warehousing Solutions",
          "Effluent Treatment Plants (ETP)",
          "Sewage Treatment Plants (STP)",
          "Zero Liquid Discharge (ZLD) Systems",
          "Industrial Reverse Osmosis (RO) & Filtration Systems",
          "Pipeline and Industrial Installation Works",
        ],
      },
      {
        "@type": "GeneralContractor",
        "@id": `${domain}/#localbusiness`,
        name: COMPANY.name,
        legalName: COMPANY.legalName,
        url: `${domain}/`,
        image: {
          "@type": "ImageObject",
          "@id": `${domain}/#facility-image`,
          url: `${domain}${COMPANY.assets.homepageHero}`,
          width: COMPANY.assets.homepageHeroWidth,
          height: COMPANY.assets.homepageHeroHeight,
          caption:
            "Hitech Enviro Solutions ISO 9001:2015 certified PEB and heavy steel fabrication facility in Rajakkal, Pernambut, Vellore District, Tamil Nadu",
        },
        logo: { "@id": `${domain}/#logo` },
        telephone: COMPANY.phone,
        email: COMPANY.emailPrimary,
        address,
        hasMap: COMPANY.mapsQueryUrl,
        parentOrganization: { "@id": `${domain}/#organization` },
        areaServed: [
          { "@type": "Place", name: "Rajakkal" },
          { "@type": "Place", name: "Rajakal" },
          { "@type": "City", name: "Pernambut" },
          { "@type": "City", name: "Ambur" },
          { "@type": "City", name: "Vellore" },
          { "@type": "AdministrativeArea", name: "Ranipet District" },
          { "@type": "State", name: "Tamil Nadu" },
          { "@type": "Country", name: "India" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Industrial Steel Fabrication, PEB & Water Treatment Engineering",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Pre-Engineered Buildings (PEB) & Industrial Sheds",
                url: `${domain}/services/pre-engineered-buildings`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Heavy Industrial Steel Fabrication",
                url: `${domain}/services/heavy-industrial-fabrication`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Structural Steel Fabrication",
                url: `${domain}/services/structural-steel-fabrication`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Industrial Roofing and Cladding",
                url: `${domain}/services/roofing-and-cladding`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Industrial Warehousing Solutions",
                url: `${domain}/services/industrial-warehousing-solutions`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "ETP & STP Water Treatment Plants",
                url: `${domain}/services/etp-stp-plants`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Industrial RO and Filtration Systems",
                url: `${domain}/services/industrial-ro-filtration-systems`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Pipeline and Industrial Installation Works",
                url: `${domain}/services/pipeline-industrial-installation-works`,
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${domain}/#website`,
        url: `${domain}/`,
        name: COMPANY.name,
        alternateName: COMPANY.legalName,
        publisher: { "@id": `${domain}/#organization` },
        inLanguage: "en-IN",
      },
    ],
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildServiceSchema({
  name,
  serviceType,
  description,
  path,
  areaServed = ["Vellore", "Ambur", "Pernambut", "Tamil Nadu", "India"],
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    serviceType,
    description,
    url: absoluteUrl(path),
    provider: { "@id": `${COMPANY.domain}/#localbusiness` },
    areaServed: areaServed.map((place) => ({
      "@type": "Place",
      name: place,
    })),
  };
}
