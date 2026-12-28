export interface IndustryItem {
  id: string;
  name: string;
  shortDesc: string;
  challenges: string;
  solutionsDelivered: string[];
  iconName:
    | "FlaskConical"
    | "Layers"
    | "Zap"
    | "Microscope"
    | "Building2"
    | "Factory";
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "pharmaceuticals",
    name: "Pharmaceuticals",
    shortDesc:
      "High-purity water systems, compliant effluent treatment, and controlled industrial enclosures.",
    challenges:
      "Strict regulatory effluent norms, complex solvent/API wastewater streams, and clean industrial facility envelopes.",
    solutionsDelivered: [
      "Zero Liquid Discharge (ZLD) & Multi-Effect Evaporators",
      "Reverse Osmosis (RO) & Ultrafiltration membrane trains",
      "Insulated PUF & clean-envelope cladding systems",
    ],
    iconName: "FlaskConical",
  },
  {
    id: "textiles",
    name: "Textile Industries",
    shortDesc:
      "High-recovery dye-house effluent recycling and large-span spinning & weaving sheds.",
    challenges:
      "High-TDS, color-intensive dyeing effluents and expansive clear-span manufacturing halls.",
    solutionsDelivered: [
      "Turnkey Effluent Treatment Plants (ETP) & ZLD recovery",
      "Pre-Engineered Buildings (PEB) for spinning & weaving units",
      "Industrial pipeline networks & online compliance monitoring",
    ],
    iconName: "Layers",
  },
  {
    id: "power-plants",
    name: "Power Plants",
    shortDesc:
      "Heavy structural steel infrastructure, pipe racks, and industrial water treatment systems.",
    challenges:
      "Heavy structural load requirements, continuous process water demands, and stack/effluent compliance.",
    solutionsDelivered: [
      "Heavy structural steel fabrication & equipment bases",
      "Process water filtration, RO & clarifier systems",
      "Online stack gas & effluent monitoring instrumentation",
    ],
    iconName: "Zap",
  },
  {
    id: "laboratories",
    name: "Laboratories & R&D Facilities",
    shortDesc:
      "Precision architectural glazing, controlled utility piping, and compliant wastewater neutralization.",
    challenges:
      "Controlled thermal/acoustic environments and safe handling of specialized laboratory waste streams.",
    solutionsDelivered: [
      "Structural glazing & thermal-insulated ACP/PUF facades",
      "Compact ETP & membrane filtration units",
      "Dedicated utility & process fluid piping",
    ],
    iconName: "Microscope",
  },
  {
    id: "commercial-it-parks",
    name: "Commercial Buildings & IT Parks",
    shortDesc:
      "Modern structural glazing facades, ACP envelopes, and campus Sewage Treatment Plants (STP).",
    challenges:
      "Architectural facade precision, high-occupancy sewage recycling, and sustainable landscaping water reuse.",
    solutionsDelivered: [
      "Structural glass facades & Aluminum Composite Panels (ACP)",
      "Packaged & turnkey Sewage Treatment Plants (STP)",
      "Ongoing O&M / AMC contracts for zero downtime",
    ],
    iconName: "Building2",
  },
  {
    id: "manufacturing",
    name: "Automotive & General Manufacturing",
    shortDesc:
      "Clear-span PEB factory sheds, heavy mezzanine floors, and turnkey industrial wastewater plants.",
    challenges:
      "Rapid facility expansion timelines, heavy crane/machinery loads, and end-to-end utility readiness.",
    solutionsDelivered: [
      "50,000+ sq. ft. PEB factory sheds & structural mezzanine floors",
      "Galvalume roofing, wall cladding & EOT-ready bays",
      "Integrated ETP, STP & industrial fluid piping",
    ],
    iconName: "Factory",
  },
];
