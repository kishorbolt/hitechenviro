import type { SchematicKind } from "./services";

export interface ServiceDetailPageData {
  slug: string;
  anchorId: string;
  title: string;
  shortTitle: string;
  division:
    | "Structural & Industrial Engineering"
    | "Environmental & Water Treatment";
  schematic: SchematicKind;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroEyebrow: string;
  heroDescription: string;
  overviewParagraphs: string[];
  specifications: string[];
  engineeringProcess: { step: string; detail: string }[];
  applications: string[];
  relatedProjectSlugs: string[];
  relatedLocationSlugs: string[];
}

export const SERVICE_PAGES: ServiceDetailPageData[] = [
  {
    slug: "pre-engineered-buildings",
    anchorId: "peb",
    title: "Pre-Engineered Buildings (PEB)",
    shortTitle: "Pre-Engineered Buildings",
    division: "Structural & Industrial Engineering",
    schematic: "peb",
    seoTitle:
      "Pre-Engineered Buildings (PEB) Contractors in Vellore",
    seoDescription:
      "ISO 9001:2015 Certified PEB contractors in Vellore, Ambur & Pernambut delivering clear-span Pre-Engineered Buildings, industrial factory sheds, and primary/secondary steel structures across India.",
    keywords: [
      "Pre-Engineered Buildings PEB",
      "PEB Contractors in Vellore",
      "Industrial Shed Manufacturers in Vellore",
      "PEB Engineering Tamil Nadu",
    ],
    heroEyebrow: "Structural & Industrial Division",
    heroDescription:
      "Custom-engineered clear-span Pre-Engineered Buildings (PEB) fabricated at our ISO 9001:2015 facility in Pernambut, Vellore District for factories, warehouses, and industrial plants across India.",
    overviewParagraphs: [
      "Hitech Enviro Solutions (Hitech Engineering and Enviro Solutions Private Limited) designs, shop-fabricates, and erects modular Pre-Engineered Buildings engineered for rapid site assembly and demanding industrial load profiles.",
      "Using primary built-up 'I' sections paired with high-tensile secondary Z/C purlins, girts, and wind-braced bays built to international design codes, our PEB structures minimize foundation loads while maximizing unobstructed manufacturing floor space.",
    ],
    specifications: [
      "Primary built-up tapered 'I' section portal frames and rafters",
      "High-tensile cold-formed secondary Z/C purlins and wall girts",
      "Clear-span and multi-bay crane-ready frames for EOT crane operation",
      "Engineered wind-load, seismic, and rainwater drainage compliance",
      "Integrated Galvalume roofing, translucent skylights & turbo ventilators",
      "Precision shop welding and bolted field assembly for rapid completion",
    ],
    engineeringProcess: [
      {
        step: "Structural Load & Layout Analysis",
        detail:
          "Bay spacing, clear height, crane tonnage, and wind/seismic load assessment tailored to your industrial site.",
      },
      {
        step: "CAD Detailing & Shop Fabrication",
        detail:
          "Computer-aided member optimization and quality-controlled welding at our Pernambut fabrication facility.",
      },
      {
        step: "On-Site Bolted Erection & Envelope",
        detail:
          "Sequenced rigging, alignment, and roof/wall cladding closure within compressed project timelines.",
      },
    ],
    applications: [
      "Manufacturing & Assembly Plants",
      "Automotive & Component Factory Sheds",
      "Logistics & Distribution Warehouses",
      "Textile Spinning & Weaving Units",
      "Cold Storage & Food Processing Hubs",
    ],
    relatedProjectSlugs: [
      "automotive-factory-shed-pune",
      "auto-component-plant-roofing-cladding",
    ],
    relatedLocationSlugs: [
      "peb-contractors-engineers-rajakkal",
      "peb-industrial-shed-solutions-vellore",
      "steel-fabrication-vellore",
      "steel-fabrication-ambur",
    ],
  },
  {
    slug: "heavy-industrial-fabrication",
    anchorId: "structural-steel",
    title: "Heavy Industrial Fabrication",
    shortTitle: "Heavy Industrial Fabrication",
    division: "Structural & Industrial Engineering",
    schematic: "steel",
    seoTitle:
      "Heavy Industrial Steel Fabrication in Vellore & Ambur",
    seoDescription:
      "Heavy steel fabrication contractors in Vellore, Pernambut & Ambur executing heavy machinery bases, crane girders, pipe racks, and multi-tier industrial steel structures.",
    keywords: [
      "Heavy Steel Fabrication in Vellore",
      "Heavy Fabrication Contractors near Ambur",
      "Industrial Steel Fabrication Pernambut",
      "Heavy Structural Steel Tamil Nadu",
    ],
    heroEyebrow: "Heavy Fabrication & Erection",
    heroDescription:
      "Shop-fabricated high-tensile heavy structural assemblies, machinery foundations, crane girders, and industrial process structures built in Pernambut, Vellore District.",
    overviewParagraphs: [
      "Industrial plants require fabrication partners capable of maintaining tight dimensional tolerances under heavy dynamic loads. Our Pernambut fabrication bays are equipped with dual overhead crane access and dedicated assembly fixtures for thick-plate and heavy-section steel work.",
      "From heavy structural steel multi-tier mezzanines to process plant pipe racks, EOT crane girders, and machinery support skids, Hitech Enviro Solutions delivers inspected assemblies ready for safe bolted erection.",
    ],
    specifications: [
      "Heavy built-up box columns, plate girders & crane runway beams",
      "Industrial multi-tier mezzanine floors for active manufacturing plants",
      "Process plant pipe racks, technological structures & platforms",
      "Heavy machinery base frames & equipment support skids",
      "ISO 9001:2015 documented fit-up, weld & alignment inspection",
      "Dedicated mobile erection crews across Vellore, Ambur & pan-India",
    ],
    engineeringProcess: [
      {
        step: "Shop Drawings & Material Traceability",
        detail:
          "Detailed connection engineering, plate cutting schedules, and verified high-tensile steel sourcing.",
      },
      {
        step: "Heavy Bay Fabrication & Trial Fit",
        detail:
          "Precision submerged/MIG welding, blast cleaning, and industrial primer systems under supervised shop bays.",
      },
      {
        step: "Heavy Rigging & Commissioning",
        detail:
          "Safe on-site crane hoisting, torque-controlled bolting, and final plumbness verification.",
      },
    ],
    applications: [
      "Heavy Manufacturing & Engineering Units",
      "Power Plant & Boiler Support Structures",
      "Process Plant Pipe Racks & Platforms",
      "Tannery & Effluent Plant Equipment Skids",
      "Factory Floor Capacity Expansions",
    ],
    relatedProjectSlugs: [
      "michlin-factory-mezzanine-floor",
      "automotive-factory-shed-pune",
    ],
    relatedLocationSlugs: [
      "peb-contractors-engineers-rajakkal",
      "steel-fabrication-vellore",
      "steel-fabrication-ambur",
      "industrial-fabrication-pernambut",
    ],
  },
  {
    slug: "structural-steel-fabrication",
    anchorId: "structural-steel",
    title: "Structural Steel Fabrication",
    shortTitle: "Structural Steel Fabrication",
    division: "Structural & Industrial Engineering",
    schematic: "steel",
    seoTitle:
      "Structural Steel Fabrication in Tamil Nadu & Vellore",
    seoDescription:
      "Precision structural steel fabrication works in Vellore & Tamil Nadu by Hitech Enviro Solutions: trusses, beams, columns, mezzanines, and industrial building frames.",
    keywords: [
      "Structural Steel Fabrication in Tamil Nadu",
      "Steel Fabrication Works in Vellore",
      "Industrial Steel Fabrication in Ambur",
      "Steel Mezzanine Contractors Tamil Nadu",
    ],
    heroEyebrow: "Structural Steel Engineering",
    heroDescription:
      "End-to-end CAD detailing, steel fabrication, protective coating, and field erection for industrial sheds, commercial steel frames, and heavy mezzanines across Tamil Nadu.",
    overviewParagraphs: [
      "Structural steel remains the backbone of scalable industrial expansion. Whether constructing a new plant bay or adding a 50,000 sq. ft. mezzanine floor inside an operating factory, our engineering team aligns structural strength with schedule reliability.",
      "Operating from Vellore District, our fabrication division serves industrial estates in Pernambut, Ambur, Ranipet, Chennai corridors, and pan-India sites with consistent shop quality.",
    ],
    specifications: [
      "Structural columns, long-span roof trusses & lattice girders",
      "High-load composite steel-concrete industrial mezzanine systems",
      "Canopies, staircases, industrial catwalks & safety guardrails",
      "Seismic and thermal expansion joint engineering",
      "Protective industrial epoxy and anti-corrosion paint finishes",
      "On-time site delivery coordinated with civil foundation works",
    ],
    engineeringProcess: [
      {
        step: "Structural Detailing",
        detail:
          "Member sizing and connection shop drawings checked against structural loads.",
      },
      {
        step: "Controlled Shop Fabrication",
        detail:
          "Automated cutting, drilling, gusset fitting, and quality-verified welding.",
      },
      {
        step: "Site Erection & Handover",
        detail:
          "Coordinated bay-by-bay erection with minimal disruption to adjacent plant operations.",
      },
    ],
    applications: [
      "Automotive & Component Facilities",
      "Factory Floor Mezzanine Extensions",
      "Commercial Steel Frameworks",
      "Industrial Workshop Buildings",
    ],
    relatedProjectSlugs: [
      "michlin-factory-mezzanine-floor",
      "automotive-factory-shed-pune",
    ],
    relatedLocationSlugs: [
      "peb-contractors-engineers-rajakkal",
      "steel-fabrication-vellore",
      "industrial-fabrication-pernambut",
      "steel-fabrication-ambur",
    ],
  },
  {
    slug: "roofing-and-cladding",
    anchorId: "cladding-glazing",
    title: "Roofing and Cladding Systems",
    shortTitle: "Roofing & Cladding",
    division: "Structural & Industrial Engineering",
    schematic: "cladding",
    seoTitle:
      "Industrial Roofing, Wall Cladding & Glazing Systems",
    seoDescription:
      "High-tensile Galvalume industrial roofing, profiled wall cladding, insulated PUF panels, ACP cladding, and structural glazing across Vellore & India.",
    keywords: [
      "Industrial Roofing and Cladding",
      "Galvalume Roofing Contractors Vellore",
      "PUF Panel Cladding Tamil Nadu",
      "ACP & Structural Glazing India",
    ],
    heroEyebrow: "Building Envelope Division",
    heroDescription:
      "Weather-tight Galvalume metal roofing, insulated PUF panels, Aluminum Composite Panel (ACP) facades, and structural glass glazing engineered for industrial and commercial buildings.",
    overviewParagraphs: [
      "An industrial shed or commercial building performs only as well as its outer envelope. We supply and install precision roofing and wall cladding systems built to withstand high tropical heat, monsoon winds, and corrosive industrial environments.",
      "From 50,000 sq. ft. auto component roofing packages to insulated PUF cold-storage panels and IT park structural glazing, every assembly prioritizes thermal comfort, zero leakage, and clean architectural lines.",
    ],
    specifications: [
      "High-tensile bare and color-coated Galvalume profiled roofing sheets",
      "Standing-seam & leak-proof industrial roof sheet fixing with EPDM washers",
      "Insulated Polyurethane Foam (PUF) wall & roof panels for thermal efficiency",
      "Aluminum Composite Panels (ACP) & structural glass curtain glazing",
      "Custom flashings, ridge ventilators, industrial louvers & gutter systems",
      "Fire-retardant and acoustic envelope configurations",
    ],
    engineeringProcess: [
      {
        step: "Envelope & Thermal Assessment",
        detail:
          "Selecting sheet profile, gauge, insulation core, and flashing geometry suited to wind and heat loads.",
      },
      {
        step: "Purlin Alignment & Panel Sequencing",
        detail:
          "Precision secondary framing verification prior to roofing and wall panel installation.",
      },
      {
        step: "Weather-Seal & Drainage Testing",
        detail:
          "Complete ridge, valley gutter, and perimeter flashing sealing for monsoon readiness.",
      },
    ],
    applications: [
      "Automotive & Engineering Factory Roofs",
      "Cold Storage & Cleanroom Enclosures",
      "Commercial Office & IT Park Facades",
      "Logistics Warehouse Wall Cladding",
    ],
    relatedProjectSlugs: [
      "auto-component-plant-roofing-cladding",
      "commercial-tech-park-phase-ii-glazing",
      "cold-storage-facility-puf-cladding",
    ],
    relatedLocationSlugs: [
      "peb-contractors-engineers-rajakkal",
      "peb-industrial-shed-solutions-vellore",
      "steel-fabrication-vellore",
      "steel-fabrication-ambur",
    ],
  },
  {
    slug: "industrial-warehousing-solutions",
    anchorId: "peb",
    title: "Industrial Warehousing Solutions",
    shortTitle: "Industrial Warehousing",
    division: "Structural & Industrial Engineering",
    schematic: "peb",
    seoTitle:
      "Industrial Warehousing & Clear-Span Shed Solutions",
    seoDescription:
      "Turnkey clear-span steel warehouses, cold-storage sheds, mezzanine racking decks, and high-bay logistics buildings built by Hitech Enviro Solutions.",
    keywords: [
      "Industrial Warehousing Solutions",
      "Warehouse Construction Contractors Vellore",
      "Steel Warehouse Manufacturers Tamil Nadu",
      "Cold Storage PEB Sheds",
    ],
    heroEyebrow: "Warehousing & Logistics Infrastructure",
    heroDescription:
      "High-bay clear-span steel warehouses, insulated cold-chain enclosures, loading dock canopies, and structural mezzanine decks engineered for modern storage workflows.",
    overviewParagraphs: [
      "Modern industrial warehousing demands tall clear eaves, column-free racking aisles, heavy floor-load mezzanines, and thermally stable roofing. Hitech Enviro Solutions delivers complete structural steel and PEB warehousing shells built to shorten your time to operation.",
      "Operating across Tamil Nadu and pan-India logistics corridors, we integrate steel framing, PUF/Galvalume cladding, natural ventilation, and utility piping under single-point accountability.",
    ],
    specifications: [
      "Wide clear-span PEB portal frames maximizing pallet racking density",
      "High eave heights for multi-level racking and forklift clearance",
      "Cantilever loading bay canopies, dock shelters & rolling shutter framing",
      "Optional structural steel mezzanine decks for multi-tier inventory picking",
      "Insulated PUF or double-skin roof systems to curb warehouse heat gain",
      "Rapid shop-to-site erection minimizing working capital lock-up",
    ],
    engineeringProcess: [
      {
        step: "Racking & Flow Optimization",
        detail:
          "Coordinating structural grid spacing with storage bays, dock doors, and material handling lanes.",
      },
      {
        step: "Integrated Steel & Envelope Fabrication",
        detail:
          "Parallel production of primary portal frames, purlins, and cladding sheets at our fabrication hub.",
      },
      {
        step: "Fast-Track Warehouse Erection",
        detail:
          "Sequenced structural hoisting, roofing, dock canopies, and utility readiness.",
      },
    ],
    applications: [
      "Third-Party Logistics (3PL) Hubs",
      "Raw Material & Finished Goods Warehouses",
      "Temperature-Controlled Cold Storages",
      "Regional Distribution Centers in Tamil Nadu",
    ],
    relatedProjectSlugs: [
      "automotive-factory-shed-pune",
      "cold-storage-facility-puf-cladding",
      "michlin-factory-mezzanine-floor",
    ],
    relatedLocationSlugs: [
      "peb-industrial-shed-solutions-vellore",
      "steel-fabrication-vellore",
      "industrial-fabrication-pernambut",
    ],
  },
  {
    slug: "etp-stp-plants",
    anchorId: "water-treatment",
    title: "ETP & STP Plants (Turnkey Wastewater & ZLD)",
    shortTitle: "ETP & STP Plants",
    division: "Environmental & Water Treatment",
    schematic: "water",
    seoTitle:
      "Turnkey ETP, STP & ZLD Water Treatment Plants",
    seoDescription:
      "Design, fabrication, commissioning & O&M of Effluent Treatment Plants (ETP), Sewage Treatment Plants (STP), Lamella Clarifiers & Zero Liquid Discharge (ZLD) in Tamil Nadu.",
    keywords: [
      "ETP STP Plants Tamil Nadu",
      "Effluent Treatment Plant Vellore Ambur",
      "Zero Liquid Discharge ZLD Contractors",
      "Sewage Treatment Plant Contractors",
    ],
    heroEyebrow: "Environmental Engineering Division",
    heroDescription:
      "Turnkey Effluent Treatment Plants (ETP), Sewage Treatment Plants (STP), Lamella Clarifiers, and Zero Liquid Discharge (ZLD) systems engineered for regulatory compliance and water reuse.",
    overviewParagraphs: [
      "Industrial units across Pernambut, Ambur, Vellore District, and pan-India depend on reliable wastewater treatment for statutory environmental compliance and water conservation. Hitech Enviro Solutions engineers complete turnkey ETP and STP facilities tailored to your influent chemistry.",
      "Combining physico-chemical equalization, high-rate Lamella Clarification, biological treatment, ultrafiltration/RO polishing, and multi-effect ZLD evaporators, we deliver systems supported by our own Operation & Maintenance (O&M) specialists.",
    ],
    specifications: [
      "Physico-chemical & biological Effluent Treatment Plants (ETP)",
      "Packaged and civil-integrated Sewage Treatment Plants (STP)",
      "High-rate Lamella Clarifier assemblies for compact settling footprints",
      "Zero Liquid Discharge (ZLD) recovery trains & multi-effect evaporators",
      "Treated water recycling for cooling towers, process reuse & landscaping",
      "Annual Maintenance Contracts (AMC) & trained plant O&M operation",
    ],
    engineeringProcess: [
      {
        step: "Effluent Characterization & Process Design",
        detail:
          "Hydraulic sizing and mass-balance engineering matched to flow rate, COD/BOD, and TDS loads.",
      },
      {
        step: "Skid & Vessel Fabrication",
        detail:
          "Fabrication of MS/FRP/SS clarifiers, dosing stations, and treatment tanks under ISO 9001:2015 oversight.",
      },
      {
        step: "Erection, Commissioning & O&M",
        detail:
          "Pipeline integration, instrumentation calibration, trial runs, and operator handover.",
      },
    ],
    applications: [
      "Tannery & Leather Clusters (Ambur / Pernambut)",
      "Pharmaceutical & Chemical Plants",
      "Textile Dyeing & Processing Units",
      "IT Parks, Campuses & Manufacturing Plants",
    ],
    relatedProjectSlugs: ["turnkey-etp-ro-zld-industrial-system"],
    relatedLocationSlugs: [
      "steel-fabrication-ambur",
      "industrial-fabrication-pernambut",
      "steel-fabrication-vellore",
    ],
  },
  {
    slug: "industrial-ro-filtration-systems",
    anchorId: "water-treatment",
    title: "Industrial RO and Filtration Systems",
    shortTitle: "Industrial RO & Filtration",
    division: "Environmental & Water Treatment",
    schematic: "water",
    seoTitle:
      "Industrial RO & Ultrafiltration Water Systems",
    seoDescription:
      "High-recovery Industrial Reverse Osmosis (RO), Ultrafiltration (UF), Multi-Grade Filtration, and water recycling systems engineered for process industries.",
    keywords: [
      "Industrial RO and Filtration Systems",
      "Industrial Reverse Osmosis Plant Tamil Nadu",
      "Ultrafiltration Water Recovery Systems",
      "Boiler & Process Water Treatment Vellore",
    ],
    heroEyebrow: "Membrane & Water Recovery",
    heroDescription:
      "Skid-mounted and turnkey Industrial Reverse Osmosis (RO), Ultrafiltration (UF), and multi-stage filtration systems engineered for high permeate recovery and reliable feed-water quality.",
    overviewParagraphs: [
      "Manufacturing processes, pharmaceuticals, boilers, and ZLD recycling loops require consistent low-TDS process water. Hitech Enviro Solutions engineers custom Industrial RO and membrane filtration plants designed to protect downstream equipment and reduce freshwater intake.",
      "Every filtration train is engineered around raw feed quality—combining clarification, pressure sand/activated carbon filtration, ultrafiltration pre-treatment, chemical dosing, and multi-pass RO membranes.",
    ],
    specifications: [
      "Industrial Reverse Osmosis (RO) skids engineered for high recovery",
      "Ultrafiltration (UF) pre-treatment modules for silt & TSS removal",
      "Pressure sand, activated carbon & dual-media filtration vessels",
      "Automated CIP (Clean-In-Place) & antiscalant dosing packages",
      "Inline TDS, ORP, pH & electromagnetic flow instrumentation",
      "Dedicated membrane servicing & preventive maintenance programs",
    ],
    engineeringProcess: [
      {
        step: "Feed Water Analysis",
        detail:
          "Evaluating raw TDS, hardness, silica, and fouling potential for optimal membrane flux.",
      },
      {
        step: "Skid Assembly & Automation",
        detail:
          "Piped SS/UPVC skid integration, high-pressure pumps, and PLC/panel instrumentation.",
      },
      {
        step: "Testing & Recovery Tuning",
        detail:
          "Hydro-testing, membrane flushing, and recovery calibration prior to live plant handover.",
      },
    ],
    applications: [
      "Boiler Feed & Cooling Make-Up Water",
      "Pharmaceutical & Laboratory Process Water",
      "ZLD Effluent Permeate Recovery",
      "Food, Beverage & Textile Water Conditioning",
    ],
    relatedProjectSlugs: ["turnkey-etp-ro-zld-industrial-system"],
    relatedLocationSlugs: [
      "industrial-fabrication-pernambut",
      "steel-fabrication-ambur",
      "steel-fabrication-vellore",
    ],
  },
  {
    slug: "pipeline-industrial-installation-works",
    anchorId: "pipeline-works",
    title: "Pipeline and Industrial Installation Works",
    shortTitle: "Pipeline & Installation Works",
    division: "Environmental & Water Treatment",
    schematic: "pipeline",
    seoTitle:
      "Pipeline & Industrial Installation Works in Vellore",
    seoDescription:
      "Turnkey industrial pipeline laying for water, gas, and effluent systems with electromagnetic flow meters and online stack/air analyzers across India.",
    keywords: [
      "Pipeline and Industrial Installation Works",
      "Industrial Pipeline Contractors Vellore",
      "Utility Piping ETP Conveyance Tamil Nadu",
      "Electromagnetic Flow Meter Installation",
    ],
    heroEyebrow: "Piping & Instrumentation Division",
    heroDescription:
      "End-to-end industrial utility pipeline installation for process water, effluent conveyance, and gas distribution, integrated with online flow and environmental analyzers.",
    overviewParagraphs: [
      "Dependable industrial plants require leak-free fluid conveyance and verifiable statutory telemetry. Hitech Enviro Solutions executes turnkey pipeline installation projects alongside precision instrumentation integration.",
      "From structural steel pipe racks and underground/above-ground water & effluent headers to electromagnetic flow meters and online stack/ambient air gas analyzers, our field engineers deliver tested, ready-to-operate utility networks.",
    ],
    specifications: [
      "Process water, effluent conveyance, gas & utility pipeline laying",
      "MS, SS, HDPE & industrial UPVC piping fabrication and jointing",
      "Electromagnetic flow meters & computerized flow logging integration",
      "Supply and installation of online stack & ambient air gas analyzers",
      "Structural pipe rack supports & thrust-block anchoring",
      "Hydro-testing, line flushing & statutory compliance documentation",
    ],
    engineeringProcess: [
      {
        step: "Isometric Routing & Support Design",
        detail:
          "Mapping trenching, overhead steel pipe racks, valve chambers, and expansion loops.",
      },
      {
        step: "Fabrication, Jointing & Instrumentation",
        detail:
          "Code-compliant welding/fusion, inline flow meter installation, and analyzer tapping.",
      },
      {
        step: "Pressure Testing & Commissioning",
        detail:
          "Hydrostatic leak testing, telemetry verification, and as-built line handover.",
      },
    ],
    applications: [
      "ETP / STP Collection & Treated Water Mains",
      "Industrial Utility Water & Process Fluid Headers",
      "Emission & Effluent Online Monitoring Stations",
      "Industrial Estate Infrastructure Corridors",
    ],
    relatedProjectSlugs: [
      "turnkey-etp-ro-zld-industrial-system",
      "michlin-factory-mezzanine-floor",
    ],
    relatedLocationSlugs: [
      "industrial-fabrication-pernambut",
      "steel-fabrication-vellore",
      "steel-fabrication-ambur",
    ],
  },
];
