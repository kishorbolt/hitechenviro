export interface LocationLandingData {
  slug: string;
  city: string;
  districtOrState: string;
  h1: string;
  eyebrow: string;
  breadcrumbLabel: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroDescription: string;
  regionalContextTitle: string;
  regionalContextParagraphs: string[];
  corridorAdvantages: { title: string; detail: string }[];
  coreOfferings: { title: string; description: string; serviceSlug: string }[];
  industrialApplications: string[];
  featuredProjectSlugs: string[];
  nearbyLocationSlugs: string[];
}

export const LOCATION_PAGES: LocationLandingData[] = [
  {
    slug: "steel-fabrication-vellore",
    city: "Vellore",
    districtOrState: "Vellore District, Tamil Nadu",
    h1: "Steel Fabrication Works in Vellore",
    eyebrow: "Regional Engineering — Vellore District",
    breadcrumbLabel: "Steel Fabrication in Vellore",
    seoTitle:
      "Steel Fabrication Works in Vellore — Heavy Steel & PEB",
    seoDescription:
      "ISO 9001:2015 Certified steel fabrication works in Vellore & heavy steel fabrication contractors serving Pernambut, Ambur, Katpadi, Gudiyatham & Ranipet industrial belts. Call +91 9715616589.",
    keywords: [
      "Steel Fabrication Works in Vellore",
      "Heavy Steel Fabrication in Vellore",
      "PEB Contractors in Vellore",
      "Structural Steel Fabrication in Tamil Nadu",
      "Hitech Engineering and Enviro Solutions Private Limited",
    ],
    heroDescription:
      "Headquartered within Vellore District at Pernambut Taluk, Hitech Enviro Solutions delivers precision structural steel fabrication, heavy trusses, mezzanine floors, and industrial sheds across Vellore's industrial estates.",
    regionalContextTitle:
      "Fabricated Inside Vellore District for Faster Site Delivery",
    regionalContextParagraphs: [
      "Operating our ISO 9001:2015 certified manufacturing and fabrication facility on Kadambur Main Road, Rajakkal (Pernambut Taluk, Vellore District), Hitech Enviro Solutions provides local industrial manufacturers with direct shop-to-site fabrication efficiency.",
      "Companies across Vellore, Katpadi, Gudiyatham, Ambur, and neighboring Ranipet industrial estates avoid multi-state haulage bottlenecks by partnering with an established Vellore District steel fabricator capable of 50,000+ sq. ft. industrial executions.",
    ],
    corridorAdvantages: [
      {
        title: "Local Fabrication Facility in Vellore District",
        detail:
          "Client engineers can inspect steel fit-up, welding quality, and paint systems directly at our Rajakkal, Pernambut facility before dispatch.",
      },
      {
        title: "Heavy & Multi-Tier Capacity",
        detail:
          "Dual overhead crane access and high-tensile section fabrication suited for EOT crane girders, mezzanine decks, and clear-span bays.",
      },
      {
        title: "Integrated Cladding & Water Utilities",
        detail:
          "Single-partner execution combining structural steel, Galvalume/PUF cladding, and ETP/STP wastewater systems for complete factory readiness.",
      },
    ],
    coreOfferings: [
      {
        title: "Heavy Structural Steel & Mezzanine Floors",
        description:
          "Built-up columns, plate girders, roof trusses, and load-verified mezzanine extensions to expand factory floor utilization.",
        serviceSlug: "heavy-industrial-fabrication",
      },
      {
        title: "Pre-Engineered Buildings (PEB) in Vellore",
        description:
          "Custom clear-span PEB factory sheds engineered for rapid installation across Vellore's manufacturing zones.",
        serviceSlug: "pre-engineered-buildings",
      },
      {
        title: "Galvalume Roofing & PUF Wall Cladding",
        description:
          "Weatherproof, thermally stable industrial roof sheets, wall cladding, and structural glazing enclosures.",
        serviceSlug: "roofing-and-cladding",
      },
      {
        title: "Turnkey ETP, STP & Industrial Piping",
        description:
          "Effluent treatment, Zero Liquid Discharge (ZLD) systems, and utility pipeline networks for regulated Vellore plants.",
        serviceSlug: "etp-stp-plants",
      },
    ],
    industrialApplications: [
      "Engineering & Automotive Ancillary Workshops",
      "Leather, Footwear & Processing Facilities",
      "Pharmaceutical & Chemical Plants",
      "Warehouse & Cold Storage Developments",
      "Commercial Complexes & Institutional Sheds",
    ],
    featuredProjectSlugs: [
      "michlin-factory-mezzanine-floor",
      "automotive-factory-shed-pune",
      "auto-component-plant-roofing-cladding",
    ],
    nearbyLocationSlugs: [
      "steel-fabrication-ambur",
      "industrial-fabrication-pernambut",
      "peb-industrial-shed-solutions-vellore",
    ],
  },
  {
    slug: "steel-fabrication-ambur",
    city: "Ambur",
    districtOrState: "Ambur Industrial Corridor, Tamil Nadu",
    h1: "Industrial Steel Fabrication in Ambur",
    eyebrow: "Regional Engineering — Ambur & Nearby Industrial Belts",
    breadcrumbLabel: "Steel Fabrication in Ambur",
    seoTitle:
      "Industrial Steel Fabrication in Ambur — Heavy Contractors",
    seoDescription:
      "Heavy fabrication contractors near Ambur serving Ambur's footwear, tannery, logistics & manufacturing units with structural steel sheds, mezzanines, roofing & ETP/ZLD systems.",
    keywords: [
      "Industrial Steel Fabrication in Ambur",
      "Heavy Fabrication Contractors near Ambur",
      "Steel Fabrication Works near Ambur",
      "PEB Shed Contractors Ambur Tamil Nadu",
    ],
    heroDescription:
      "Located just along the Pernambut–Kadambur industrial corridor near Ambur, Hitech Enviro Solutions supports Ambur manufacturers with structural steel fabrication, factory sheds, mezzanines, and ZLD water recovery plants.",
    regionalContextTitle:
      "Adjacent Fabrication Support for Ambur Leather, Footwear & Manufacturing Units",
    regionalContextParagraphs: [
      "Ambur's footwear, leather processing, agricultural processing, and light engineering enterprises require durable clear-span production halls, elevated storage mezzanines, and dependable effluent compliance infrastructure.",
      "With our fabrication hub located minutes away in Pernambut Taluk, our engineering and erection crews mobilize rapidly to Ambur industrial sites for structural extensions, roof replacements, heavy fabrication, and ETP/RO upgrades.",
    ],
    corridorAdvantages: [
      {
        title: "Immediate Corridor Mobilization",
        detail:
          "Proximity between our Pernambut fabrication bays and Ambur slashes transport costs and keeps erection schedules tight.",
      },
      {
        title: "Dual Structural + Environmental Expertise",
        detail:
          "Ideal for Ambur tanneries and process units needing both steel shed expansion and Zero Liquid Discharge (ZLD) / RO water recovery.",
      },
      {
        title: "Operational Continuity",
        detail:
          "Staged structural mezzanine and cladding upgrades planned to keep existing Ambur factory lines running safely.",
      },
    ],
    coreOfferings: [
      {
        title: "Heavy Fabrication & Industrial Trusses",
        description:
          "Custom structural steel frames, crane beams, machine foundations, and multi-tier storage mezzanines near Ambur.",
        serviceSlug: "heavy-industrial-fabrication",
      },
      {
        title: "Industrial Warehouses & Clear-Span Sheds",
        description:
          "Pre-Engineered Buildings designed for footwear assembly halls, finished-goods warehouses, and material bays.",
        serviceSlug: "industrial-warehousing-solutions",
      },
      {
        title: "ETP, RO & Zero Liquid Discharge (ZLD)",
        description:
          "Effluent treatment, Lamella clarifiers, ultrafiltration, RO membranes, and multi-effect evaporators with O&M support.",
        serviceSlug: "etp-stp-plants",
      },
      {
        title: "Process Pipeline & Flow Instrumentation",
        description:
          "Industrial water/effluent pipework, electromagnetic flow meters, and online monitoring stations.",
        serviceSlug: "pipeline-industrial-installation-works",
      },
    ],
    industrialApplications: [
      "Footwear Assembly & Export Units in Ambur",
      "Leather Processing & Common Utility Facilities",
      "Packaging & Component Warehouses",
      "Factory Roofing & Heat-Insulated PUF Sheds",
    ],
    featuredProjectSlugs: [
      "michlin-factory-mezzanine-floor",
      "auto-component-plant-roofing-cladding",
      "turnkey-etp-ro-zld-industrial-system",
    ],
    nearbyLocationSlugs: [
      "industrial-fabrication-pernambut",
      "steel-fabrication-vellore",
      "peb-industrial-shed-solutions-vellore",
    ],
  },
  {
    slug: "industrial-fabrication-pernambut",
    city: "Pernambut",
    districtOrState: "Pernambut Taluk, Vellore District, Tamil Nadu",
    h1: "Industrial Fabrication in Pernambut",
    eyebrow: "Manufacturing Headquarters — Pernambut Taluk",
    breadcrumbLabel: "Industrial Fabrication in Pernambut",
    seoTitle:
      "Industrial Steel Fabrication in Pernambut, Vellore",
    seoDescription:
      "Hitech Enviro Solutions (No. 346-2B & 2C, Rajakkal, Kadambur Main Road, Pernambut Taluk) — ISO 9001:2015 heavy steel fabrication, PEB structures, cladding & ETP/RO plants.",
    keywords: [
      "Industrial Fabrication in Pernambut",
      "Steel Fabrication Pernambut Vellore",
      "Hitech Enviro Solutions Pernambut",
      "Hitech Engineering and Enviro Solutions Private Limited Pernambut",
    ],
    heroDescription:
      "Home to our ISO 9001:2015 Certified fabrication facility on Kadambur Main Road, Rajakkal Village — delivering heavy steel structures, industrial sheds, and water treatment skids directly from Pernambut.",
    regionalContextTitle:
      "Direct Shop-Floor Engineering at Our Pernambut Facility",
    regionalContextParagraphs: [
      "Our main manufacturing hub—located at No. 346-2B & 2C, Rajakkal Village & Post, Near Kalleri Mount, Kadambur Main Road, Pernambut Taluk, Vellore District, Tamil Nadu - 635 805—houses wide-bay structural fabrication lines with dual overhead crane access.",
      "Businesses across Pernambut, Gudiyatham, Ambur, and surrounding Tamil Nadu belts partner directly with our local engineering desk for steel trusses, factory extensions, cladding retrofits, pipeline networks, and water treatment plant fabrication.",
    ],
    corridorAdvantages: [
      {
        title: "Visit Our Facility in Person",
        detail:
          "Meet our CAD engineers and inspect fabricated steel beams, treatment skids, and material grades directly in Rajakkal, Pernambut.",
      },
      {
        title: "Turnkey Shop-to-Site Control",
        detail:
          "Eliminating subcontracting delays by executing design, cutting, welding, painting, and dispatch in-house.",
      },
      {
        title: "Environmental & Utility Expertise",
        detail:
          "Full fabrication capability for Lamella clarifier tanks, RO skids, pipeline assemblies, and ETP structural supports.",
      },
    ],
    coreOfferings: [
      {
        title: "Structural Steel Fabrication & Mezzanines",
        description:
          "Heavy columns, crane girders, industrial trusses, and mezzanine structures fabricated in Pernambut.",
        serviceSlug: "structural-steel-fabrication",
      },
      {
        title: "Heavy Equipment & Skid Fabrication",
        description:
          "Machine foundation bases, pipe racks, and pressure/treatment plant structural assemblies.",
        serviceSlug: "heavy-industrial-fabrication",
      },
      {
        title: "Industrial RO, UF & Filtration Skids",
        description:
          "Shop-assembled Reverse Osmosis and membrane filtration trains tested prior to delivery.",
        serviceSlug: "industrial-ro-filtration-systems",
      },
      {
        title: "Industrial Roofing & Wall Cladding",
        description:
          "High-tensile Galvalume roofing sheets, insulated PUF panels, and weatherproof flashings.",
        serviceSlug: "roofing-and-cladding",
      },
    ],
    industrialApplications: [
      "Pernambut Industrial Workshops & Storage Units",
      "Leather & Water-Intensive Treatment Utilities",
      "Agricultural & Food Storage Sheds",
      "Regional Infrastructure & Factory Expansions",
    ],
    featuredProjectSlugs: [
      "michlin-factory-mezzanine-floor",
      "turnkey-etp-ro-zld-industrial-system",
      "auto-component-plant-roofing-cladding",
    ],
    nearbyLocationSlugs: [
      "steel-fabrication-ambur",
      "steel-fabrication-vellore",
      "peb-industrial-shed-solutions-vellore",
    ],
  },
  {
    slug: "peb-industrial-shed-solutions-vellore",
    city: "Vellore District & Tamil Nadu",
    districtOrState: "Vellore, Ambur, Pernambut & Tamil Nadu",
    h1: "PEB and Industrial Shed Solutions in Vellore",
    eyebrow: "Turnkey Factory & Warehouse Enclosures",
    breadcrumbLabel: "PEB & Industrial Sheds Vellore",
    seoTitle:
      "PEB & Industrial Shed Manufacturers in Vellore",
    seoDescription:
      "Leading PEB contractors in Vellore and industrial shed manufacturers delivering clear-span factory sheds, EOT crane bays, warehouses & PUF/Galvalume roofing across Tamil Nadu.",
    keywords: [
      "PEB Contractors in Vellore",
      "Industrial Shed Manufacturers in Vellore",
      "PEB Industrial Shed Solutions in Vellore",
      "Warehouse Construction Vellore Ambur Pernambut",
    ],
    heroDescription:
      "Engineered clear-span Pre-Engineered Buildings (PEB) and heavy industrial factory sheds fabricated in Pernambut, Vellore District for manufacturing, logistics, and cold storage facilities.",
    regionalContextTitle:
      "Turnkey Industrial Sheds Engineered for Speed, Span & Load Integrity",
    regionalContextParagraphs: [
      "Expanding manufacturers in Vellore District, Ambur, Pernambut, and Ranipet require factory sheds that combine wide column-free floor plates with rapid erection and dependable heat/rain insulation.",
      "Backed by proven 50,000 sq. ft. factory shed execution within 6-month schedules, Hitech Enviro Solutions handles structural engineering, built-up 'I' section fabrication, secondary Z/C framing, Galvalume/PUF cladding, and utility readiness under one contract.",
    ],
    corridorAdvantages: [
      {
        title: "Code-Compliant Primary & Secondary Steel",
        detail:
          "Custom built-up tapered portal frames paired with high-tensile Z/C purlins and girts optimized for Vellore wind and thermal conditions.",
      },
      {
        title: "Crane-Ready Factory Bays",
        detail:
          "Integrated crane brackets and runway girders supporting EOT material handling inside automotive and engineering sheds.",
      },
      {
        title: "Complete Roofing, Cladding & Daylight",
        detail:
          "Single-window delivery including Galvalume sheets, insulated PUF panels, turbo ventilators, louvers, and translucent roof lighting.",
      },
    ],
    coreOfferings: [
      {
        title: "Pre-Engineered Buildings (PEB)",
        description:
          "Modular, wide-span primary steel structures built for rapid manufacturing deployment.",
        serviceSlug: "pre-engineered-buildings",
      },
      {
        title: "Industrial Warehousing & Cold Storage",
        description:
          "High-eave warehouses, loading canopies, PUF insulated panels, and racking-ready floors.",
        serviceSlug: "industrial-warehousing-solutions",
      },
      {
        title: "Roofing, Wall Cladding & Glazing",
        description:
          "Galvalume roofing, industrial wall cladding, ACP panels, and architectural glazing fronts.",
        serviceSlug: "roofing-and-cladding",
      },
      {
        title: "Heavy Mezzanine Floor Additions",
        description:
          "Structural steel intermediate floors maximizing vertical capacity inside new or existing sheds.",
        serviceSlug: "structural-steel-fabrication",
      },
    ],
    industrialApplications: [
      "Automotive & Component Manufacturing Sheds",
      "Logistics Warehouses & Cold Storages",
      "Textile Spinning & Garment Factories",
      "Multi-Bay Machine Shops & Assembly Lines",
    ],
    featuredProjectSlugs: [
      "automotive-factory-shed-pune",
      "auto-component-plant-roofing-cladding",
      "cold-storage-facility-puf-cladding",
    ],
    nearbyLocationSlugs: [
      "steel-fabrication-vellore",
      "steel-fabrication-ambur",
      "industrial-fabrication-pernambut",
    ],
  },
];
