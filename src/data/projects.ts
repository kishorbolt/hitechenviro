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
  category: Exclude<ProjectCategory, "All">;
  location: string;
  areaOrCapacity?: string;
  duration?: string;
  status: "Completed Project" | "Portfolio Scope" | "Division Capability";
  featured: boolean;
  image?: string;
  schematic: SchematicKind;
  summary: string;
  description: string;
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
    category: "Structural Steel & Fabrication",
    location: "Thervaikandigai, Tamil Nadu",
    areaOrCapacity: "50,000 sq. ft.",
    duration: "6 Months",
    status: "Completed Project",
    featured: true,
    image: "/Michlin Factory Mezzanine Floor.jpeg",
    schematic: "steel",
    summary:
      "50,000 sq. ft. heavy structural steel fabrication and multi-tier mezzanine floor execution delivered within a 6-month schedule.",
    description:
      "Engineered and fabricated a heavy-duty 50,000 sq. ft. structural steel mezzanine floor system for an active industrial manufacturing facility in Thervaikandigai, Tamil Nadu. The project required precision CAD detailing, shop fabrication of high-tensile beams and columns, and coordinated on-site erection within 6 months.",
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
    category: "Pre-Engineered Buildings (PEB)",
    location: "Pune, Maharashtra",
    areaOrCapacity: "50,000 sq. ft.",
    duration: "6 Months",
    status: "Completed Project",
    featured: true,
    image: "/Automotive Factory Shed.jpeg",
    schematic: "peb",
    summary:
      "50,000 sq. ft. Pre-Engineered Building and structural steel industrial factory shed executed in Pune within 6 months.",
    description:
      "Delivered a complete 50,000 sq. ft. Pre-Engineered Building and heavy industrial steel shed in Pune, Maharashtra. Designed for clear-span automotive manufacturing workflows, the structure integrates primary steel portal frames, secondary purlin systems, and durable industrial roofing.",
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
    category: "Cladding & Glazing",
    location: "India (Industrial Manufacturing)",
    areaOrCapacity: "50,000 sq. ft.",
    status: "Portfolio Scope",
    featured: true,
    image: "/auto-component-plant-roofing-wall-cladding.jpeg",
    schematic: "cladding",
    summary:
      "50,000 sq. ft. industrial Galvalume roofing and profiled wall cladding envelope for automotive component manufacturing.",
    description:
      "Executed an industrial roofing and wall cladding package covering 50,000 sq. ft. for an auto component manufacturing facility, engineered for weather resistance, thermal stability, and long-term industrial service life.",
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
    category: "Cladding & Glazing",
    location: "India (Commercial & IT Parks)",
    status: "Portfolio Scope",
    featured: false,
    schematic: "cladding",
    summary:
      "Architectural structural glazing and Aluminum Composite Panel (ACP) facade systems engineered for thermal and acoustic performance.",
    description:
      "Provided architectural building envelope finishes including structural glazing facades and composite aluminum panels for a Commercial Tech Park Phase II development, balancing daylighting, thermal efficiency, and modern corporate aesthetics.",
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
    category: "Cladding & Glazing",
    location: "India (Cold Chain & Logistics)",
    status: "Portfolio Scope",
    featured: false,
    schematic: "cladding",
    summary:
      "Insulated PUF panel cladding system designed for high thermal retention and vapour-tight cold storage envelopes.",
    description:
      "Supplied and installed insulated Polyurethane Foam (PUF) panel cladding systems for an industrial cold storage facility, minimizing thermal bridging and supporting energy-efficient temperature control.",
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
    category: "Water & Wastewater Treatment",
    location: "Pan-India Industrial Installations",
    status: "Division Capability",
    featured: true,
    schematic: "water",
    summary:
      "Turnkey effluent treatment, Lamella clarification, Ultrafiltration, Reverse Osmosis, and ZLD water recovery architecture.",
    description:
      "Structured turnkey delivery framework for industrial Effluent Treatment Plants (ETP), Sewage Treatment Plants (STP), Reverse Osmosis (RO), and Zero Liquid Discharge (ZLD) systems. Engineered for high water recovery and regulatory compliance across pharmaceutical, textile, and power sectors. Detailed site-specific case data can be populated per client approval.",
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
