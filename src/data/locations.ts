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
  serviceCoverageAreas: string[];
  industrialApplications: string[];
  featuredProjectSlugs: string[];
  nearbyLocationSlugs: string[];
}

export const LOCATION_PAGES: LocationLandingData[] = [
  {
    slug: "peb-contractors-engineers-rajakkal",
    city: "Rajakkal (Pernambut Taluk)",
    districtOrState: "Rajakkal / Rajakal Village, Vellore District, Tamil Nadu",
    h1: "PEB Contractors, Engineers & Steel Fabrication in Rajakkal",
    eyebrow: "Headquarters & PEB Hub — Rajakkal, Pernambut Taluk",
    breadcrumbLabel: "PEB Contractors in Rajakkal",
    seoTitle:
      "PEB Contractors, Engineers & Steel Fabrication in Rajakkal, Vellore",
    seoDescription:
      "Hitech Engineering and Enviro Solutions Private Limited at Rajakkal (Rajakal), Pernambut Taluk, Vellore — ISO 9001:2015 PEB contractors, PEB engineers, industrial shed builders, heavy steel fabrication & roofing contractors.",
    keywords: [
      "Best PEB contractors in Rajakkal",
      "PEB workers in Rajakkal",
      "PEB engineers in Rajakkal",
      "PEB developers in Rajakkal",
      "PEB construction company in Rajakkal",
      "Steel fabrication in Rajakkal",
      "PEB fabrication company in Tamil Nadu",
      "Pre-engineered building manufacturers near me",
    ],
    heroDescription:
      "Operating directly from Rajakkal Village (also known locally as Rajakal) on Kadambur Main Road in Pernambut Taluk, Hitech Enviro Solutions combines in-house PEB engineers, shop fabrication crews, and field erection teams for Pre-Engineered Buildings and heavy steel structures across Vellore District and Tamil Nadu.",
    regionalContextTitle:
      "PEB Engineering, Fabrication & Construction Based in Rajakkal Village",
    regionalContextParagraphs: [
      "If you are evaluating experienced PEB contractors in Rajakkal or searching for dependable pre-engineered building manufacturers near Pernambut, Vellore, and Ambur, Hitech Engineering and Enviro Solutions Private Limited operates its ISO 9001:2015 certified facility directly at No. 346-2B & 2C, Rajakkal Village & Post, Near Kalleri Mount, Kadambur Main Road, Pernambut Taluk, Vellore District, Tamil Nadu - 635 805.",
      "Our Rajakkal engineering complex brings CAD structural PEB engineers, skilled steel fabrication workers, quality inspectors, and site erection crews together under one facility—supporting PEB developers and industrial owners from concept design through Galvalume roofing, PUF wall cladding, and utility piping.",
    ],
    corridorAdvantages: [
      {
        title: "In-House PEB Engineers & Detailing",
        detail:
          "Primary built-up 'I' sections, crane runway girders, and cold-formed Z/C purlins engineered to wind and structural load codes right at our Rajakkal engineering desk.",
      },
      {
        title: "Skilled Rajakkal Fabrication Bays",
        detail:
          "Shop-controlled cutting, fit-up, welding, and protective primer application inside dual-crane bays at Rajakkal (Rajakal) before rapid transport to site.",
      },
      {
        title: "Complete PEB Envelope & ETP Integration",
        detail:
          "Single-point delivery combining structural steel, industrial sheds, Galvalume/PUF cladding, structural glazing, and turnkey ETP/STP/RO utilities.",
      },
    ],
    coreOfferings: [
      {
        title: "Pre-Engineered Buildings (PEB Construction)",
        description:
          "Clear-span factory sheds, manufacturing halls, and high-bay industrial buildings engineered and erected from our Rajakkal hub.",
        serviceSlug: "pre-engineered-buildings",
      },
      {
        title: "Heavy & Structural Steel Fabrication in Rajakkal",
        description:
          "Custom columns, roof trusses, pipe racks, and heavy industrial mezzanine floors for factories across Vellore District.",
        serviceSlug: "structural-steel-fabrication",
      },
      {
        title: "Roofing, PUF Cladding & Glazing Systems",
        description:
          "Leak-resistant Galvalume roofing, thermally insulated PUF panels, and ACP/structural glass industrial facades.",
        serviceSlug: "roofing-and-cladding",
      },
      {
        title: "Warehousing & Cold-Chain Steel Sheds",
        description:
          "High-eave storage sheds, dock canopies, and turnkey industrial warehousing enclosures engineered across Tamil Nadu.",
        serviceSlug: "industrial-warehousing-solutions",
      },
    ],
    serviceCoverageAreas: [
      "Rajakkal / Rajakal Village",
      "Pernambut Taluk",
      "Ambur Industrial Belt",
      "Vellore District",
      "Ranipet District",
      "Gudiyatham & Katpadi",
    ],
    industrialApplications: [
      "Clear-Span Manufacturing & Assembly Sheds",
      "Multi-Tier Steel Mezzanine Expansions",
      "Tannery, Leather & Footwear Sheds",
      "Cold Storage & Logistics Warehouses",
      "Galvalume Roofing & Facade Retrofits",
      "Integrated ETP, STP & Utility Pipe Racks",
    ],
    featuredProjectSlugs: [
      "michlin-factory-mezzanine-floor",
      "automotive-factory-shed-pune",
      "auto-component-plant-roofing-cladding",
    ],
    nearbyLocationSlugs: [
      "industrial-fabrication-pernambut",
      "steel-fabrication-vellore",
      "steel-fabrication-ambur",
      "peb-industrial-shed-solutions-vellore",
    ],
  },
  {
    slug: "steel-fabrication-vellore",
    city: "Vellore",
    districtOrState: "Vellore & Ranipet Districts, Tamil Nadu",
    h1: "Heavy Industrial & Steel Fabrication Works in Vellore",
    eyebrow: "Regional Engineering — Vellore & Ranipet Districts",
    breadcrumbLabel: "Steel Fabrication in Vellore",
    seoTitle:
      "Steel Fabrication Works in Vellore — Heavy Steel & PEB",
    seoDescription:
      "ISO 9001:2015 Certified heavy industrial fabrication in Vellore, structural steel fabrication works, PEB contractors in Vellore & industrial shed construction serving Rajakkal, Pernambut, Ambur & Ranipet District.",
    keywords: [
      "Steel Fabrication Works in Vellore",
      "Heavy Steel Fabrication in Vellore",
      "Heavy industrial fabrication in Vellore",
      "Industrial shed construction in Vellore",
      "PEB building contractors in Vellore",
      "Structural Steel Fabrication in Tamil Nadu",
    ],
    heroDescription:
      "Headquartered within Vellore District at Rajakkal (Pernambut Taluk), Hitech Engineering and Enviro Solutions Private Limited delivers precision structural steel fabrication, heavy trusses, mezzanine floors, and industrial sheds across Vellore and Ranipet District.",
    regionalContextTitle:
      "Heavy Steel Fabrication Inside Vellore District for Faster Site Delivery",
    regionalContextParagraphs: [
      "Operating our ISO 9001:2015 certified manufacturing and fabrication facility at Rajakkal Village on Kadambur Main Road (Pernambut Taluk, Vellore District), Hitech Enviro Solutions provides Vellore industries with dependable local steel fabrication execution.",
      "Factories and industrial developers across Vellore, Katpadi, Gudiyatham, Ambur, Pernambut, and neighboring Ranipet District avoid interstate transport delays by partnering with our Vellore District fabrication bays capable of executing 50,000+ sq. ft. structural steel and mezzanine scopes.",
    ],
    corridorAdvantages: [
      {
        title: "Local Fabrication Facility in Vellore District",
        detail:
          "Client engineers can inspect steel fit-up, welding tolerances, and paint systems directly at our Rajakkal, Pernambut facility before dispatch.",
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
        title: "Heavy Industrial Fabrication in Vellore",
        description:
          "Built-up columns, plate girders, roof trusses, and load-verified mezzanine extensions to expand factory floor utilization.",
        serviceSlug: "heavy-industrial-fabrication",
      },
      {
        title: "PEB Building Contractors in Vellore",
        description:
          "Custom clear-span PEB factory sheds engineered for rapid industrial shed construction across Vellore and Ranipet District.",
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
    serviceCoverageAreas: [
      "Vellore & Katpadi",
      "Rajakkal / Pernambut Taluk",
      "Ranipet District",
      "Ambur",
      "Gudiyatham",
      "Vaniyambadi",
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
      "peb-contractors-engineers-rajakkal",
      "peb-industrial-shed-solutions-vellore",
      "steel-fabrication-ambur",
      "industrial-fabrication-pernambut",
    ],
  },
  {
    slug: "steel-fabrication-ambur",
    city: "Ambur",
    districtOrState: "Ambur Industrial Corridor, Tamil Nadu",
    h1: "Structural & Industrial Steel Fabrication in Ambur",
    eyebrow: "Regional Engineering — Ambur & Nearby Industrial Belts",
    breadcrumbLabel: "Steel Fabrication in Ambur",
    seoTitle:
      "Structural & Industrial Steel Fabrication in Ambur",
    seoDescription:
      "Structural steel fabrication in Ambur and heavy fabrication contractors near Ambur, mobilized directly from Rajakkal, Pernambut Taluk for factory sheds, mezzanines, roofing & ETP/ZLD systems.",
    keywords: [
      "Structural steel fabrication in Ambur",
      "Industrial Steel Fabrication in Ambur",
      "Heavy Fabrication Contractors near Ambur",
      "Steel Fabrication Works near Ambur",
      "PEB Shed Contractors Ambur Tamil Nadu",
    ],
    heroDescription:
      "Located along the adjacent Rajakkal–Pernambut–Ambur corridor, Hitech Enviro Solutions supports Ambur manufacturers with structural steel fabrication, industrial factory sheds, mezzanines, and ZLD water recovery plants.",
    regionalContextTitle:
      "Adjacent Fabrication Support for Ambur Leather, Footwear & Manufacturing Units",
    regionalContextParagraphs: [
      "Ambur's footwear, leather processing, agricultural processing, and light engineering enterprises require durable clear-span production halls, elevated storage mezzanines, and dependable effluent compliance infrastructure.",
      "With our fabrication facility located close by at Rajakkal Village in Pernambut Taluk, our PEB engineers, fabricators, and erection crews mobilize rapidly to Ambur sites for structural extensions, roof replacements, heavy fabrication, and ETP/RO upgrades.",
    ],
    corridorAdvantages: [
      {
        title: "Immediate Corridor Mobilization",
        detail:
          "Direct proximity between our Rajakkal (Pernambut) fabrication bays and Ambur slashes transport costs and keeps erection schedules tight.",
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
        title: "Structural Steel Fabrication in Ambur",
        description:
          "Custom structural steel frames, crane beams, machine foundations, and multi-tier storage mezzanines near Ambur.",
        serviceSlug: "structural-steel-fabrication",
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
    serviceCoverageAreas: [
      "Ambur Industrial Belt",
      "Rajakkal / Pernambut Taluk",
      "Vaniyambadi",
      "Vellore District",
      "Ranipet District",
      "Tamil Nadu",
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
      "peb-contractors-engineers-rajakkal",
      "industrial-fabrication-pernambut",
      "steel-fabrication-vellore",
      "peb-industrial-shed-solutions-vellore",
    ],
  },
  {
    slug: "industrial-fabrication-pernambut",
    city: "Pernambut",
    districtOrState: "Pernambut Taluk, Vellore District, Tamil Nadu",
    h1: "Industrial Fabrication & Shed Contractors in Pernambut",
    eyebrow: "Manufacturing Headquarters — Rajakkal, Pernambut Taluk",
    breadcrumbLabel: "Industrial Fabrication in Pernambut",
    seoTitle:
      "Industrial Shed & Steel Fabrication in Pernambut, Vellore",
    seoDescription:
      "Hitech Engineering and Enviro Solutions Private Limited at Rajakkal, Kadambur Main Road, Pernambut Taluk — industrial shed contractors in Pernambut, steel fabrication workers, PEB structures, cladding & ETP/RO plants.",
    keywords: [
      "Industrial shed contractors in Pernambut",
      "Industrial Fabrication in Pernambut",
      "Steel fabrication in Rajakkal",
      "Pernambut Taluk Steel Fabrication",
      "Hitech Engineering and Enviro Solutions Private Limited",
    ],
    heroDescription:
      "Home to our ISO 9001:2015 Certified fabrication facility in Rajakkal Village (Rajakal), Kadambur Main Road — delivering industrial sheds, heavy steel structures, cladding, and water treatment skids directly across Pernambut Taluk.",
    regionalContextTitle:
      "Direct Shop-Floor Engineering at Our Rajakkal, Pernambut Facility",
    regionalContextParagraphs: [
      "Our main manufacturing hub—located at No. 346-2B & 2C, Rajakkal Village & Post (Rajakal), Near Kalleri Mount, Kadambur Main Road, Pernambut Taluk, Vellore District, Tamil Nadu - 635 805—houses wide-bay structural fabrication lines with dual overhead crane access.",
      "Industrial owners across Pernambut, Rajakkal, Gudiyatham, Ambur, and Vellore partner directly with our local PEB engineers and steel fabrication teams for industrial shed contracts, trusses, factory extensions, cladding retrofits, pipeline networks, and water treatment skids.",
    ],
    corridorAdvantages: [
      {
        title: "Visit Our Rajakkal Facility in Person",
        detail:
          "Meet our PEB engineers and inspect fabricated steel beams, treatment skids, and material grades directly at our Rajakkal, Pernambut campus.",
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
        title: "Industrial Shed Contractors in Pernambut",
        description:
          "Clear-span PEB factory sheds, trusses, and industrial workshops built cleanly from our Pernambut Taluk plant.",
        serviceSlug: "pre-engineered-buildings",
      },
      {
        title: "Heavy Equipment & Steel Fabrication",
        description:
          "Columns, crane girders, mezzanine decks, machine bases, and pipe racks fabricated in Rajakkal.",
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
    serviceCoverageAreas: [
      "Pernambut Taluk",
      "Rajakkal / Rajakal Village",
      "Kadambur Main Road Belt",
      "Ambur",
      "Gudiyatham",
      "Vellore District",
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
      "peb-contractors-engineers-rajakkal",
      "steel-fabrication-ambur",
      "steel-fabrication-vellore",
      "peb-industrial-shed-solutions-vellore",
    ],
  },
  {
    slug: "peb-industrial-shed-solutions-vellore",
    city: "Vellore District & Tamil Nadu",
    districtOrState: "Rajakkal, Pernambut, Vellore, Ranipet & Tamil Nadu",
    h1: "PEB Building Contractors & Industrial Shed Construction in Vellore",
    eyebrow: "Turnkey PEB Construction — Tamil Nadu",
    breadcrumbLabel: "PEB & Industrial Sheds Vellore",
    seoTitle:
      "PEB Building Contractors & Industrial Sheds in Vellore",
    seoDescription:
      "PEB building contractors in Vellore, PEB fabrication company in Tamil Nadu, and industrial shed construction in Vellore & Ranipet District executed from our Rajakkal, Pernambut hub.",
    keywords: [
      "PEB building contractors in Vellore",
      "PEB Contractors in Vellore",
      "Industrial shed construction in Vellore",
      "PEB fabrication company in Tamil Nadu",
      "Roofing and cladding contractors in Tamil Nadu",
      "Industrial Shed Manufacturers in Vellore",
    ],
    heroDescription:
      "Engineered clear-span Pre-Engineered Buildings (PEB) and heavy industrial factory sheds designed and fabricated at our Rajakkal, Pernambut facility for manufacturing, logistics, and cold storage projects across Vellore, Ranipet District, and Tamil Nadu.",
    regionalContextTitle:
      "Turnkey PEB Construction Engineered for Speed, Span & Load Integrity",
    regionalContextParagraphs: [
      "Expanding manufacturers across Rajakkal, Pernambut, Vellore, Ambur, and Ranipet District require PEB building contractors who deliver wide column-free floor plates alongside reliable thermal insulation and clean structural detailing.",
      "Backed by proven 50,000 sq. ft. factory shed execution within 6-month schedules, Hitech Engineering and Enviro Solutions Private Limited unites in-house PEB engineering, built-up 'I' section fabrication, secondary Z/C framing, Galvalume/PUF roofing & cladding, and plant utility readiness under one team.",
    ],
    corridorAdvantages: [
      {
        title: "Code-Compliant Primary & Secondary Steel",
        detail:
          "Custom built-up tapered portal frames paired with high-tensile Z/C purlins and girts optimized for Tamil Nadu wind and thermal loads.",
      },
      {
        title: "Crane-Ready Factory Bays",
        detail:
          "Integrated crane brackets and runway girders supporting EOT material handling inside automotive and engineering sheds.",
      },
      {
        title: "Roofing, Cladding & Daylight Envelopes",
        detail:
          "Single-window delivery including Galvalume sheets, insulated PUF panels, turbo ventilators, louvers, and translucent roof lighting.",
      },
    ],
    coreOfferings: [
      {
        title: "Pre-Engineered Buildings (PEB)",
        description:
          "Modular, wide-span primary steel structures built for rapid manufacturing deployment across Tamil Nadu.",
        serviceSlug: "pre-engineered-buildings",
      },
      {
        title: "Industrial Warehousing & Cold Storage",
        description:
          "High-eave warehouses, loading canopies, PUF insulated panels, and racking-ready floors.",
        serviceSlug: "industrial-warehousing-solutions",
      },
      {
        title: "Roofing & Cladding Contractors in Tamil Nadu",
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
    serviceCoverageAreas: [
      "Vellore District",
      "Rajakkal / Pernambut",
      "Ranipet District",
      "Ambur",
      "Chennai & Hosur Corridors",
      "Pan-India Execution",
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
      "peb-contractors-engineers-rajakkal",
      "steel-fabrication-vellore",
      "steel-fabrication-ambur",
      "industrial-fabrication-pernambut",
    ],
  },
];
