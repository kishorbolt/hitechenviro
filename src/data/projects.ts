import type { SchematicKind } from "./services";

export type ProjectCategory =
  | "All"
  | "Structural Steel & Fabrication"
  | "Pre-Engineered Buildings (PEB)"
  | "Cladding & Glazing"
  | "Water & Wastewater Treatment";

export interface ProjectItem {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: Exclude<ProjectCategory, "All">;
  location: string;
  areaOrCapacity?: string;
  duration?: string;
  status: "Completed Project" | "Portfolio Scope" | "Division Capability";
  featured: boolean;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt: string;
  schematic: SchematicKind;
  summary: string;
  description: string;
  serviceKeywords: string[];
  relatedServiceSlugs: string[];
  scopeOfWork: string[];
  technicalHighlights: string[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Structural Steel & Fabrication",
  "Pre-Engineered Buildings (PEB)",
  "Cladding & Glazing",
  "Water & Wastewater Treatment",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "michlin-factory-mezzanine-floor",
    title: "Michlin Factory Mezzanine Floor",
    seoTitle:
      "Michlin Factory Mezzanine Floor — 50,000 sq. ft. Steel",
    seoDescription:
      "Completed 50,000 sq. ft. structural steel mezzanine floor fabrication and erection in Thervaikandigai, Tamil Nadu delivered in 6 months by Hitech Enviro Solutions.",
    category: "Structural Steel & Fabrication",
    location: "Thervaikandigai, Tamil Nadu",
    areaOrCapacity: "50,000 sq. ft.",
    duration: "6 Months",
    status: "Completed Project",
    featured: true,
    image: "/michlin-factory-mezzanine-floor-steel-fabrication.jpeg",
    imageWidth: 1200,
    imageHeight: 681,
    imageAlt:
      "Michlin Factory 50,000 sq. ft. heavy structural steel mezzanine floor fabricated and erected in Thervaikandigai, Tamil Nadu by Hitech Enviro Solutions",
    schematic: "steel",
    summary:
      "50,000 sq. ft. heavy structural steel fabrication and multi-tier mezzanine floor execution delivered within a 6-month schedule.",
    description:
      "Engineered and fabricated a heavy-duty 50,000 sq. ft. structural steel mezzanine floor system for an active industrial manufacturing facility in Thervaikandigai, Tamil Nadu. The project required precision CAD detailing, shop fabrication of high-tensile beams and columns, and coordinated on-site erection within 6 months.",
    serviceKeywords: [
      "Structural Steel Fabrication in Tamil Nadu",
      "Heavy Industrial Steel Mezzanine Floor",
      "High-Tensile Steel Beam & Column Erection",
    ],
    relatedServiceSlugs: [
      "heavy-industrial-fabrication",
      "structural-steel-fabrication",
    ],
    scopeOfWork: [
      "Structural engineering detailing & load verification",
      "Custom heavy steel beam & column shop fabrication",
      "Decking & mezzanine structural grid assembly",
      "On-site rigging, alignment & bolted erection",
    ],
    technicalHighlights: [
      "Built-up Area: 50,000 sq. ft.",
      "Execution Timeline: 6 Months",
      "Location: Thervaikandigai, Tamil Nadu",
      "Division: Structural Steel & Heavy Fabrication",
    ],
  },
  {
    slug: "automotive-factory-shed-pune",
    title: "Automotive Factory Shed",
    seoTitle:
      "Automotive Factory Shed — 50,000 sq. ft. PEB in Pune",
    seoDescription:
      "Completed 50,000 sq. ft. clear-span Pre-Engineered Building (PEB) and heavy industrial steel factory shed in Pune, Maharashtra completed in 6 months.",
    category: "Pre-Engineered Buildings (PEB)",
    location: "Pune, Maharashtra",
    areaOrCapacity: "50,000 sq. ft.",
    duration: "6 Months",
    status: "Completed Project",
    featured: true,
    image: "/automotive-factory-shed-peb-pune.jpeg",
    imageWidth: 900,
    imageHeight: 600,
    imageAlt:
      "50,000 sq. ft. Pre-Engineered Building and structural steel automotive factory shed in Pune executed by Hitech Enviro Solutions",
    schematic: "peb",
    summary:
      "50,000 sq. ft. Pre-Engineered Building and structural steel industrial factory shed executed in Pune within 6 months.",
    description:
      "Delivered a complete 50,000 sq. ft. Pre-Engineered Building and heavy industrial steel shed in Pune, Maharashtra. Designed for clear-span automotive manufacturing workflows, the structure integrates primary steel portal frames, secondary purlin systems, and durable industrial roofing.",
    serviceKeywords: [
      "Pre-Engineered Buildings (PEB)",
      "Industrial Shed Manufacturers",
      "Clear-Span Structural Steel Portal Frames",
    ],
    relatedServiceSlugs: [
      "pre-engineered-buildings",
      "industrial-warehousing-solutions",
      "structural-steel-fabrication",
    ],
    scopeOfWork: [
      "Pre-Engineered Building primary & secondary steel design",
      "High-tensile structural frame fabrication",
      "Clear-span industrial shed erection",
      "Roofing & building envelope integration",
    ],
    technicalHighlights: [
      "Built-up Area: 50,000 sq. ft.",
      "Execution Timeline: 6 Months",
      "Location: Pune, Maharashtra",
      "Division: Pre-Engineered Buildings & Steel Structures",
    ],
  },
  {
    slug: "auto-component-plant-roofing-cladding",
    title: "Auto Component Plant — Roofing & Wall Cladding",
    seoTitle:
      "Auto Component Plant 50,000 sq. ft. Roofing & Cladding",
    seoDescription:
      "50,000 sq. ft. high-tensile Galvalume industrial roofing and profiled wall cladding envelope executed for an automotive component manufacturing plant.",
    category: "Cladding & Glazing",
    location: "India (Industrial Manufacturing)",
    areaOrCapacity: "50,000 sq. ft.",
    status: "Portfolio Scope",
    featured: true,
    image: "/auto-component-plant-roofing-wall-cladding.jpeg",
    imageWidth: 1920,
    imageHeight: 1080,
    imageAlt:
      "50,000 sq. ft. Galvalume industrial roofing and profiled wall cladding envelope at an auto component plant by Hitech Enviro Solutions",
    schematic: "cladding",
    summary:
      "50,000 sq. ft. industrial Galvalume roofing and profiled wall cladding envelope for automotive component manufacturing.",
    description:
      "Executed an industrial roofing and wall cladding package covering 50,000 sq. ft. for an auto component manufacturing facility, engineered for weather resistance, thermal stability, and long-term industrial service life.",
    serviceKeywords: [
      "Industrial Roofing & Wall Cladding",
      "Galvalume Metal Roofing Sheets",
      "Factory Building Envelope Systems",
    ],
    relatedServiceSlugs: [
      "roofing-and-cladding",
      "pre-engineered-buildings",
    ],
    scopeOfWork: [
      "High-tensile profiled Galvalume roofing installation",
      "Industrial exterior wall cladding & flashing systems",
      "Weatherproofing & rainwater drainage detailing",
      "Quality inspection for seam & fastener integrity",
    ],
    technicalHighlights: [
      "Envelope Area: 50,000 sq. ft.",
      "System: Industrial Roofing & Wall Cladding",
      "Division: Cladding & Glazing",
    ],
  },
  {
    slug: "commercial-tech-park-phase-ii-glazing",
    title: "Commercial Tech Park Phase II — Structural Glazing",
    seoTitle:
      "Commercial Tech Park Phase II — Glazing & ACP Facade",
    seoDescription:
      "Architectural structural glass facade and Aluminum Composite Panel (ACP) exterior cladding engineered for thermal efficiency and modern commercial performance.",
    category: "Cladding & Glazing",
    location: "India (Commercial & IT Parks)",
    status: "Portfolio Scope",
    featured: false,
    imageAlt:
      "Architectural engineering schematic for Commercial Tech Park Phase II structural glazing and ACP cladding",
    schematic: "cladding",
    summary:
      "Architectural structural glazing and Aluminum Composite Panel (ACP) facade systems engineered for thermal and acoustic performance.",
    description:
      "Provided architectural building envelope finishes including structural glazing facades and composite aluminum panels for a Commercial Tech Park Phase II development, balancing daylighting, thermal efficiency, and modern corporate aesthetics.",
    serviceKeywords: [
      "Structural Glazing Systems",
      "Aluminum Composite Panel (ACP) Cladding",
      "Commercial Facade Engineering",
    ],
    relatedServiceSlugs: ["roofing-and-cladding"],
    scopeOfWork: [
      "Structural glass facade engineering & installation",
      "Aluminum Composite Panel (ACP) exterior cladding",
      "Thermal, acoustic & weather-seal detailing",
    ],
    technicalHighlights: [
      "Sector: Commercial Buildings & IT Parks",
      "System: Structural Glazing & ACP Facade",
      "Division: Cladding & Glazing",
    ],
  },
  {
    slug: "cold-storage-facility-puf-cladding",
    title: "Cold Storage Facility — Insulated PUF Cladding",
    seoTitle:
      "Cold Storage Facility — Insulated PUF Panel Cladding",
    seoDescription:
      "Insulated Polyurethane Foam (PUF) wall and roof panel cladding system for cold-chain warehouses and temperature-controlled industrial storage.",
    category: "Cladding & Glazing",
    location: "India (Cold Chain & Logistics)",
    status: "Portfolio Scope",
    featured: false,
    imageAlt:
      "Engineering schematic for cold storage facility insulated PUF wall and roof cladding envelope",
    schematic: "cladding",
    summary:
      "Insulated PUF panel cladding system designed for high thermal retention and vapour-tight cold storage envelopes.",
    description:
      "Supplied and installed insulated Polyurethane Foam (PUF) panel cladding systems for an industrial cold storage facility, minimizing thermal bridging and supporting energy-efficient temperature control.",
    serviceKeywords: [
      "Insulated PUF Panel Cladding",
      "Cold Storage Warehousing Envelope",
      "Industrial Warehousing Solutions",
    ],
    relatedServiceSlugs: [
      "roofing-and-cladding",
      "industrial-warehousing-solutions",
    ],
    scopeOfWork: [
      "Insulated PUF wall & roof panel installation",
      "Thermal-break joint sealing & vapour barrier detailing",
      "Cold-chain structural envelope integration",
    ],
    technicalHighlights: [
      "Sector: Cold Storage & Warehousing",
      "System: Insulated PUF Panel Cladding",
      "Division: Cladding & Glazing",
    ],
  },
  {
    slug: "turnkey-etp-ro-zld-industrial-system",
    title: "Turnkey Industrial ETP, RO & Zero Liquid Discharge System",
    seoTitle:
      "Turnkey Industrial ETP, STP, RO & ZLD Plant System",
    seoDescription:
      "Turnkey Effluent Treatment Plant (ETP), Sewage Treatment Plant (STP), Ultrafiltration, Reverse Osmosis (RO), and ZLD recovery system architecture.",
    category: "Water & Wastewater Treatment",
    location: "Pan-India Industrial Installations",
    status: "Division Capability",
    featured: true,
    imageAlt:
      "Process schematic for turnkey industrial ETP, Lamella Clarifier, RO membrane and Zero Liquid Discharge (ZLD) system",
    schematic: "water",
    summary:
      "Turnkey effluent treatment, Lamella clarification, Ultrafiltration, Reverse Osmosis, and ZLD water recovery architecture.",
    description:
      "Structured turnkey delivery framework for industrial Effluent Treatment Plants (ETP), Sewage Treatment Plants (STP), Reverse Osmosis (RO), and Zero Liquid Discharge (ZLD) systems. Engineered for high water recovery and regulatory compliance across pharmaceutical, textile, and power sectors. Detailed site-specific case data can be populated per client approval.",
    serviceKeywords: [
      "ETP & STP Plants",
      "Industrial RO and Filtration Systems",
      "Zero Liquid Discharge (ZLD) Tamil Nadu",
    ],
    relatedServiceSlugs: [
      "etp-stp-plants",
      "industrial-ro-filtration-systems",
      "pipeline-industrial-installation-works",
    ],
    scopeOfWork: [
      "Effluent characterization & process flow engineering",
      "Lamella Clarifier, biological & membrane (UF / RO) stages",
      "Multi-effect evaporator integration for ZLD compliance",
      "Pipeline network, electromagnetic flow meters & O&M handover",
    ],
    technicalHighlights: [
      "Technologies: ETP, STP, UF, RO & ZLD",
      "Instrumentation: Flow Meters & Online Analyzers",
      "Division: Environmental & Water Treatment",
    ],
  },
];
