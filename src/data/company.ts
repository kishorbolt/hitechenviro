export const COMPANY = {
  name: "Hitech Enviro Solutions",
  legalName: "Hitech Engineering and Enviro Solutions Private Limited",
  shortName: "Hitech Enviro",
  certification: "ISO 9001:2015 Certified",
  domain: "https://www.hitechengineeringandenvirosolutionspvtltd.com",
  tagline:
    "Industrial Engineering, Pre-Engineered Buildings & Turnkey Environmental Solutions",
  phone: "+91 9715616589",
  phoneHref: "tel:+919715616589",
  emailPrimary: "info@hitechenvirosolutions.com",
  emailSecondary: "hitechmanimaran@gmail.com",
  address: {
    line1: "No. 346-2B & 2C, Rajakkal Village & Post,",
    line2: "Near Kalleri Mount, Kadambur Main Road,",
    line3: "Pernambut Taluk, Vellore District,",
    line4: "Tamil Nadu - 635 805, India.",
    full: "No. 346-2B & 2C, Rajakkal Village & Post, Near Kalleri Mount, Kadambur Main Road, Pernambut Taluk, Vellore District, Tamil Nadu - 635 805, India.",
    city: "Pernambut Taluk, Vellore District",
    state: "Tamil Nadu",
    postalCode: "635805",
    country: "IN",
  },
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=HITECH+ENVIRO+SOLUTIONS%2C+No+346%2C+Kalleri+Malai+Road%2C+Pernambet+Circle%2C+Rajakal%2C+Tamil+Nadu+635808%2C+India",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=HITECH+ENVIRO+SOLUTIONS%2C+No+346%2C+Kalleri+Malai+Road%2C+Pernambet+Circle%2C+Rajakal%2C+Tamil+Nadu+635808%2C+India&output=embed",
  assets: {
    logo: "/hitechlogo.png",
    logoWidth: 1630,
    logoHeight: 965,
    homepageHero: "/homepage.webp",
    homepageHeroWidth: 1672,
    homepageHeroHeight: 941,
  },
  metrics: [
    {
      value: "10+",
      label: "Years of Excellence",
      detail: "Proven industrial engineering and environmental execution",
    },
    {
      value: "100+",
      label: "Projects Delivered",
      detail: "Completed structural, PEB, and water treatment installations",
    },
    {
      value: "Pan-India",
      label: "Operational Reach",
      detail: "Execution capability across major industrial corridors",
    },
    {
      value: "ISO 9001:2015",
      label: "Quality Certified",
      detail: "Standardized engineering, fabrication, and compliance",
    },
  ],
  mission:
    "Through the use of innovative technology and sustainable practices, we manufacture and deliver reliable engineering solutions to help conserve every drop of water and provide precision-engineered industrial execution. We are dedicated to providing our customers with reliable and accurate solutions that reduce waste and promote efficient resource management.",
  vision:
    "Our vision is to become a leader in the development of water conservation technologies, environmental solutions, and structural steel engineering. We seek to positively impact the environment by providing advanced systems that enable communities and businesses to optimize their resource utilization.",
  values: [
    {
      title: "Responsiveness",
      description:
        "Promptly addressing client engineering timelines and operational urgencies across structural and environmental projects.",
    },
    {
      title: "Innovation",
      description:
        "Continuously refining treatment processes, membrane recovery systems, and structural fabrication methodologies.",
    },
    {
      title: "Sustainability",
      description:
        "Committing to eco-responsible water recycling, Zero Liquid Discharge systems, and efficient resource conservation.",
    },
    {
      title: "Collaboration",
      description:
        "Partnering closely with industrial stakeholders, consultants, and plant teams to solve complex site challenges.",
    },
    {
      title: "Integrity",
      description:
        "Maintaining transparent engineering specifications, regulatory compliance, and ethical business practices.",
    },
    {
      title: "Safety",
      description:
        "Enforcing disciplined site erection protocols, structural load integrity, and safe plant operations.",
    },
    {
      title: "Excellence",
      description:
        "Delivering ISO 9001:2015 aligned quality across fabrication tolerances, cladding finishes, and water treatment performance.",
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Our Services",
    href: "/services",
    children: [
      {
        label: "Pre-Engineered Buildings (PEB)",
        href: "/services#peb",
        division: "Structural & Industrial",
      },
      {
        label: "Structural Steel & Fabrication",
        href: "/services#structural-steel",
        division: "Structural & Industrial",
      },
      {
        label: "Cladding & Glazing Systems",
        href: "/services#cladding-glazing",
        division: "Structural & Industrial",
      },
      {
        label: "Water & Wastewater (ETP / STP / ZLD / RO)",
        href: "/services#water-treatment",
        division: "Environmental Systems",
      },
      {
        label: "Pipeline & Ancillary Works",
        href: "/services#pipeline-works",
        division: "Environmental Systems",
      },
      {
        label: "Operation & Maintenance (O&M)",
        href: "/services#om-services",
        division: "Environmental Systems",
      },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Industries", href: "/industries" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;
