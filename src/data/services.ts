export type ServiceDivision =
  | "Structural & Industrial Engineering"
  | "Environmental & Water Treatment";

export type SchematicKind =
  | "peb"
  | "steel"
  | "cladding"
  | "water"
  | "pipeline"
  | "om";

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  division: ServiceDivision;
  schematic: SchematicKind;
  summary: string;
  description: string;
  highlights: string[];
  applications: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "peb",
    title: "Pre-Engineered Buildings (PEB)",
    shortTitle: "Pre-Engineered Buildings",
    division: "Structural & Industrial Engineering",
    schematic: "peb",
    summary:
      "Rapid-deployment, clear-span modular steel building systems engineered for industrial factories, warehouses, and cold storages.",
    description:
      "We design, fabricate, and erect custom Pre-Engineered Buildings tailored to industrial operational loads. Utilizing primary built-up 'I' sections and secondary Z/C purlins and girts built to international design codes, our PEB structures deliver wide unobstructed spans, rapid site erection, and long-term structural durability.",
    highlights: [
      "Primary built-up 'I' section frames & secondary Z/C members",
      "Large clear spans for uninterrupted manufacturing & logistics",
      "Cost-effective, rapid-deployment modular architecture",
      "Engineered to international structural & wind-load codes",
    ],
    applications: [
      "Manufacturing Plants",
      "Industrial Warehouses",
      "Automotive Sheds",
      "Cold Storage Facilities",
    ],
  },
  {
    id: "structural-steel",
    title: "Structural Steel & Heavy Fabrication",
    shortTitle: "Structural Steel & Fabrication",
    division: "Structural & Industrial Engineering",
    schematic: "steel",
    summary:
      "Precision heavy-duty steel fabrication for industrial plants, multi-tier mezzanine floors, custom columns, and machinery bases.",
    description:
      "Backed by high-grade, high-tensile steel fabrication capabilities, Hitech Enviro Solutions executes heavy structural frameworks for industrial facilities, high-rise structures, pipe racks, and mezzanine expansions with dedicated on-site erection support.",
    highlights: [
      "Custom built-up beams, columns & heavy truss assemblies",
      "Multi-tier industrial mezzanine floor expansions",
      "Gantry girders & heavy machinery foundation bases",
      "Seismic-resistant structural engineering & site erection",
    ],
    applications: [
      "Industrial Mezzanine Floors",
      "Process Plant Pipe Racks",
      "High-Rise & Heavy Infrastructure",
      "Factory Bay Extensions",
    ],
  },
  {
    id: "cladding-glazing",
    title: "Cladding & Glazing Systems",
    shortTitle: "Cladding & Glazing",
    division: "Structural & Industrial Engineering",
    schematic: "cladding",
    summary:
      "High-performance industrial building envelopes including Galvalume roofing, insulated PUF panels, ACP cladding, and structural glazing.",
    description:
      "We engineer complete exterior building envelopes that combine industrial weatherproofing with modern corporate aesthetics. Our cladding and glazing solutions deliver thermal insulation, acoustic control, and fire-retardant performance across industrial and commercial buildings.",
    highlights: [
      "High-tensile profiled Galvalume roofing & wall cladding sheets",
      "Insulated PUF panel cladding for thermal & cold-chain efficiency",
      "Aluminum Composite Panels (ACP) & structural glass facades",
      "Weatherproof, acoustic & fire-retardant envelope assemblies",
    ],
    applications: [
      "Commercial Tech Parks",
      "Auto Component Plants",
      "Cleanroom & Cold Storage Envelopes",
      "Corporate Facades",
    ],
  },
  {
    id: "water-treatment",
    title: "Water & Wastewater Treatment (ETP / STP / ZLD / RO)",
    shortTitle: "ETP / STP / ZLD / RO Systems",
    division: "Environmental & Water Treatment",
    schematic: "water",
    summary:
      "Turnkey Effluent Treatment Plants, Sewage Treatment Plants, Reverse Osmosis, and Zero Liquid Discharge systems for full compliance.",
    description:
      "Our environmental division engineers turnkey water and wastewater treatment plants built for continuous industrial operation and strict regulatory compliance. From high-rate Lamella Clarifiers and biological treatment to Ultrafiltration, RO membranes, and Zero Liquid Discharge evaporators, we help facilities recover water and eliminate liquid discharge.",
    highlights: [
      "Turnkey Effluent Treatment Plants (ETP) & Sewage Treatment Plants (STP)",
      "Zero Liquid Discharge (ZLD) with multi-effect evaporation & recovery",
      "Industrial Reverse Osmosis (RO), Ultrafiltration (UF) & membrane systems",
      "High-flow sedimentation systems including Lamella Clarifiers",
    ],
    applications: [
      "Pharmaceutical Manufacturing",
      "Textile Dyeing & Processing",
      "Power Plants & Boilers",
      "Commercial & IT Campuses",
    ],
  },
  {
    id: "pipeline-works",
    title: "Turnkey Pipeline & Ancillary Works",
    shortTitle: "Pipeline & Monitoring Works",
    division: "Environmental & Water Treatment",
    schematic: "pipeline",
    summary:
      "Industrial pipeline laying for water, gas, and process fluids along with precision flow and environmental monitoring equipment.",
    description:
      "We execute end-to-end industrial pipeline infrastructure for process water, effluent conveyance, gas, and industrial fluids, complemented by the supply and integration of calibrated monitoring instruments such as electromagnetic flow meters and online stack/air analyzers.",
    highlights: [
      "Turnkey pipeline laying for water, gas & industrial process fluids",
      "Electromagnetic flow meters & online monitoring integration",
      "Online stack & ambient air gas analyzer supply",
      "Pressure testing, commissioning & statutory documentation",
    ],
    applications: [
      "Industrial Fluid Networks",
      "ETP / STP Conveyance Lines",
      "Utility Distribution Mains",
      "Compliance Monitoring Stations",
    ],
  },
  {
    id: "om-services",
    title: "Operation & Maintenance (O&M / AMC)",
    shortTitle: "Operation & Maintenance",
    division: "Environmental & Water Treatment",
    schematic: "om",
    summary:
      "Dedicated plant operation and annual maintenance contracts ensuring uninterrupted treatment efficiency and regulatory compliance.",
    description:
      "Beyond design and commissioning, Hitech Enviro Solutions provides structured Operation & Maintenance (O&M) and Annual Maintenance Contracts (AMC) to keep industrial water treatment plants, RO membrane trains, and effluent facilities operating at peak efficiency.",
    highlights: [
      "Trained plant operators & scheduled preventive maintenance",
      "Chemical dosing optimization & membrane cleaning protocols",
      "Continuous discharge parameter tracking & compliance logs",
      "Rapid troubleshooting & spares support",
    ],
    applications: [
      "Industrial ETP & ZLD Facilities",
      "Commercial Campus STPs",
      "RO & Water Recovery Plants",
      "Multi-Site Industrial Contracts",
    ],
  },
];
