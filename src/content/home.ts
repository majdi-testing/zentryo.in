export type HomeFaq = { question: string; answer: string };

export const homeContent = {
  seo: {
    title: "Industrial Spare Parts Supplier | OEM & MRO – ZENTRYO",
    description:
      "ZENTRYO is an industrial spare parts supplier for OEM, MRO and replacement components. Share your part number or BOM to request a quote.",
    path: "/",
    primaryKeyword: "Industrial Spare Parts Supplier",
    secondaryKeywords: [
      "Industrial Components Supplier",
      "OEM Industrial Spare Parts Supplier",
      "Industrial Equipment Parts Supplier",
      "Industrial Spare Parts Sourcing",
    ],
  },

  hero: {
    kicker: "B2B Engineering & Spare Parts Supply",
    h1: "Industrial Spare Parts Supplier for OEM & MRO Components",
    description:
      "ZENTRYO is an industrial spare parts supplier sourcing OEM components, industrial replacement parts and MRO spares for power generation, oil and gas, marine and manufacturing. Send us a part number or BOM and our team will help you source it.",
    primaryCta: { label: "Explore Industrial Spare Parts", href: "/products" },
    secondaryCta: { label: "Request a Quote", href: "/rfq" },
    bullets: [
      "OEM and aftermarket industrial components",
      "Multi-brand spare parts sourcing",
      "Global industrial supply support",
    ],
    searchLabel: "Part Finder / Catalogue Lookup",
    searchHint: "SKU · MPN · Brand",
    searchPlaceholder: "e.g. SKF 6205, Siemens S7, gate valve...",
    quickTags: ["Bearings", "PLC Modules", "Valves", "Turbine Parts", "Sensors"],
    proofBar: [
      { code: "01", label: "OEM & Aftermarket", value: "OEM and aftermarket industrial components" },
      { code: "02", label: "Multi-Brand Sourcing", value: "Multi-brand spare parts sourcing" },
      { code: "03", label: "Global Supply", value: "Global industrial supply support" },
      { code: "04", label: "RFQ Support", value: "Part-number & BOM sourcing" },
    ],
  },

  intro: {
    kicker: "Your Industrial Components Supplier",
    title: "Your Industrial Components Supplier for Maintenance and Operations",
    description: [
      "The right industrial spare parts keep equipment running and reduce unplanned downtime. As an industrial components supplier, ZENTRYO helps procurement teams source replacement parts for maintenance, repair and operations (MRO).",
      "Our range covers gas turbine parts, bearings, power transmission products, automation systems, instrumentation, industrial valves and filtration equipment. You can manage multiple categories through one industrial procurement partner.",
    ],
  },

  categories: {
    kicker: "Catalogue Index — 01",
    title: "Industrial Spare Parts and Equipment Components by Category",
    description:
      "Browse industrial equipment parts for critical machinery and process applications.",
    ctaLabel: "View All Industrial Spare Parts",
    ctaHref: "/products",
    items: [
      {
        slug: "turbine-parts",
        name: "Gas Turbine Spare Parts",
        description: "Gas turbine blades, combustion components, nozzles, shrouds and turbine replacement parts.",
      },
      {
        slug: "mechanical-transmission-bearings",
        name: "Industrial Bearings and Power Transmission Parts",
        description: "Industrial bearings, gearboxes, couplings and mechanical transmission components.",
      },
      {
        slug: "automation-controls",
        name: "Industrial Automation Parts",
        description: "PLCs, controllers, HMIs, drives and control system components.",
      },
      {
        slug: "instrumentation",
        name: "Industrial Instrumentation and Sensors",
        description: "Pressure transmitters, temperature sensors, flow meters and monitoring instruments.",
      },
      {
        slug: "valves-actuators",
        name: "Industrial Valves and Actuators",
        description: "Control valves, isolation valves, pneumatic valves and valve actuators.",
      },
      {
        slug: "seals-filters",
        name: "Industrial Seals and Filters",
        description: "Mechanical seals, O-rings, gaskets, hydraulic filters and filtration elements.",
      },
      {
        slug: "piping-fittings",
        name: "Industrial Piping and Fittings",
        description: "Pipes, flanges, fittings and related components for process piping.",
      },
      {
        slug: "compressor-parts",
        name: "Industrial Pumps and Compressors",
        description: "Pump and compressor spare parts for process and utility equipment.",
      },
      {
        slug: "electrical-motors",
        name: "Industrial Electrical Parts and Motors",
        description: "Electric motors, electrical components and replacement parts.",
      },
    ],
  },

  brands: {
    kicker: "Multi-Manufacturer Supply",
    title: "OEM Industrial Spare Parts from Multiple Manufacturers",
    description:
      "Industrial equipment often calls for exact manufacturer references and technical specifications. ZENTRYO helps you identify and source OEM industrial spare parts across:",
    areas: [
      "Industrial automation and control systems",
      "Bearings and mechanical power transmission",
      "Valves and flow control",
      "Instrumentation and sensors",
      "Hydraulic and pneumatic systems",
      "Turbine and power generation equipment",
    ],
    note: "Display manufacturer logos here, linked to manufacturer-specific catalogue pages.",
  },

  solutions: {
    kicker: "Solutions — 06",
    title: "Industrial Spare Parts Sourcing Solutions",
    description:
      "From a single replacement part to a full maintenance BOM, ZENTRYO supports industrial spare parts sourcing for planned and urgent requirements.",
    ctaLabel: "Explore Solutions",
    ctaHref: "/solutions",
    items: [
      {
        code: "SOL-01",
        title: "OEM Replacement Parts",
        desc: "Components identified by manufacturer name and part number.",
        href: "/products",
      },
      {
        code: "SOL-02",
        title: "Industrial MRO Supplies",
        desc: "Spare parts for maintenance, repair and day-to-day operations.",
        href: "/products",
      },
      {
        code: "SOL-03",
        title: "Obsolete and Hard-to-Find Spare Parts",
        desc: "Sourcing assistance for discontinued or difficult-to-locate components.",
        href: "/rfq",
      },
      {
        code: "SOL-04",
        title: "Multi-Brand Industrial Procurement",
        desc: "Consolidated sourcing across different manufacturers.",
        href: "/services/supply-chain",
      },
      {
        code: "SOL-05",
        title: "Bulk and BOM Sourcing",
        desc: "Support for procurement teams managing large component lists.",
        href: "/rfq",
      },
    ],
  },

  industries: {
    kicker: "Sectors Served — 04",
    title: "Industrial Spare Parts for Critical Industries",
    description:
      "Supporting procurement and maintenance teams in continuous-duty industries where spec accuracy matters.",
    ctaLabel: "All Industries",
    ctaHref: "/industries",
    items: [
      { code: "SEC-01", slug: "power-generation", name: "Power Generation Spare Parts", desc: "Turbine components, generator parts and power plant equipment." },
      { code: "SEC-02", slug: "oil-gas", name: "Oil and Gas Equipment Parts", desc: "Valves, instrumentation, filtration and process components." },
      { code: "SEC-03", slug: "marine", name: "Marine and Offshore Spare Parts", desc: "Marine equipment spares and mechanical components." },
      { code: "SEC-04", slug: "manufacturing", name: "Manufacturing Plant Spares", desc: "Bearings, automation systems and replacement parts." },
      { code: "SEC-05", slug: "mining", name: "Mining and Metals Components", desc: "Heavy-duty equipment components and industrial spares." },
      { code: "SEC-06", slug: "chemical", name: "Chemical Processing Equipment Parts", desc: "Process valves, pumps and instrumentation." },
    ],
  },

  whyChooseUs: {
    kicker: "Why Zentryo — 03",
    title: "Why Choose ZENTRYO as Your Industrial Spare Parts Supplier?",
    description:
      "We focus on accurate part identification, clear communication, and reliable sourcing support for industrial buyers.",
    points: [
      {
        num: "01",
        title: "Wide Industrial Product Range",
        text: "Mechanical, electrical, automation and process equipment components in one place.",
      },
      {
        num: "02",
        title: "Part Number-Based Sourcing",
        text: "We identify components by manufacturer name, part number and technical specification.",
      },
      {
        num: "03",
        title: "Technical Sourcing Assistance",
        text: "Get help matching products to your equipment and application.",
      },
      {
        num: "04",
        title: "Global Procurement Support",
        text: "Coordinate component sourcing and supply for international projects.",
      },
      {
        num: "05",
        title: "Quick-to-Start RFQ Process",
        text: "Submit part numbers, quantities and specifications to request a quotation.",
      },
      {
        num: "06",
        title: "Documentation and Quality Support",
        text: "Discuss inspection, traceability and product documentation needs during procurement.",
      },
    ],
    callout: {
      label: "Obsolete / Urgent Part?",
      title: "Looking for a hard-to-source OEM reference?",
      text: "Send the manufacturer name, part code, or equipment tag. We check sourcing options and equivalents.",
      ctaLabel: "Open RFQ Form",
      ctaHref: "/rfq",
    },
  },

  process: {
    kicker: "Workflow — 07",
    title: "Our Industrial Spare Parts Procurement Process",
    note: "05-Step Procurement Process",
    steps: [
      {
        step: "01",
        title: "Submit your requirement",
        desc: "Share part numbers, manufacturer details, quantities or your BOM.",
      },
      {
        step: "02",
        title: "Technical review",
        desc: "Our team checks specifications and sourcing requirements.",
      },
      {
        step: "03",
        title: "Sourcing and quotation",
        desc: "Receive availability, pricing and estimated lead times.",
      },
      {
        step: "04",
        title: "Order confirmation",
        desc: "Confirm the quotation and commercial terms.",
      },
      {
        step: "05",
        title: "Dispatch and documentation",
        desc: "We coordinate shipping and applicable product documents.",
      },
    ],
  },

  quality: {
    kicker: "Quality Control — 08",
    title: "Quality-Focused Industrial Component Sourcing",
    description:
      "Industrial spare parts must match the technical and operating needs of your equipment. We focus on manufacturer references and specification matching. Depending on the product, documentation may include:",
    ctaLabel: "Certificates",
    ctaHref: "/certificates",
    items: [
      { code: "QA-01", title: "Manufacturer datasheets", desc: "Product datasheets and manufacturer reference details where available." },
      { code: "QA-02", title: "Certificates of conformity", desc: "Conformity documentation aligned to the supplied component and order." },
      { code: "QA-03", title: "Material & inspection reports", desc: "Material test certificates or inspection reports, where applicable." },
      { code: "QA-04", title: "Identification & traceability", desc: "Product identification and traceability details for procurement confidence." },
    ],
  },

  global: {
    kicker: "Global Supply",
    title: "Global Industrial Spare Parts Supplier",
    description:
      "ZENTRYO supports international buyers looking for industrial components and OEM replacement parts. Include your destination country, specifications and delivery requirements in your RFQ.",
  },

  faq: {
    kicker: "FAQ — 11",
    title: "Industrial Spare Parts FAQs",
    description:
      "Straight answers on sourcing, OEM replacement parts, quoting, and international supply.",
    ctaLabel: "All FAQs",
    ctaHref: "/faq",
    items: [
      {
        question: "What industrial spare parts does ZENTRYO supply?",
        answer:
          "ZENTRYO supplies gas turbine parts, bearings, power transmission products, automation parts, instrumentation, valves, seals, filters, pumps, compressors, piping and electrical components.",
      },
      {
        question: "Does ZENTRYO supply OEM replacement parts?",
        answer:
          "Yes. ZENTRYO sources OEM and replacement components based on manufacturer references, part numbers and technical specifications.",
      },
      {
        question: "Can I request a quote using a part number?",
        answer:
          "Yes. Submit the part number, manufacturer name, quantity and delivery location through the RFQ form.",
      },
      {
        question: "Can ZENTRYO source obsolete industrial spare parts?",
        answer:
          "Share the discontinued part details and our team will assess availability and sourcing options.",
      },
      {
        question: "Which industries does ZENTRYO serve?",
        answer:
          "Power generation, oil and gas, marine and offshore, manufacturing, mining and metals, and chemical processing.",
      },
      {
        question: "Does ZENTRYO accept international orders?",
        answer:
          "Contact us with your destination and product requirements to confirm international supply and delivery options.",
      },
    ] as HomeFaq[],
  },

  cta: {
    title: "Request a Quote for Industrial Spare Parts",
    description:
      "Need OEM replacement parts, gas turbine components, automation equipment or MRO supplies? Share your part numbers, specifications or BOM to start your enquiry.",
    primaryCta: { label: "Request a Quote", href: "/rfq" },
    secondaryCta: { label: "Contact Our Team", href: "/contact" },
  },
} as const;
