export interface Industry {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  illustration: string;
  illustrationAlt: string;
  challenges: string[];
  outcomes: string[];
  focusPoints: string[];
  recommendedProductSlugs: string[];
  recommendedSolutionSlugs: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export const INDUSTRIES_DATA: Industry[] = [
  {
    slug: "financial-services",
    name: "Financial Services",
    headline: "Stronger governance with tighter operational control.",
    summary:
      "Support boardroom oversight, controlled contracts, workflow approvals, and endpoint defense in regulated environments.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Financial leadership team reviewing governance strategy",
    illustration: "/illustrations/finance.svg",
    illustrationAlt: "Concept illustration showing financial data and governance",
    challenges: [
      "Sensitive board packs and credit memos distributed across email",
      "Manual approval trails complicating internal and audit reviews",
      "Distributed staff requiring tighter endpoint and access visibility",
    ],
    outcomes: [
      "Controlled boardroom packs, resolutions, and action tracking",
      "Versioned contract approvals with timestamped history",
      "Consolidated executive reporting across branches and units",
    ],
    focusPoints: [
      "Structured board packs, resolutions, and committee access controls",
      "Versioned contract workflows with clear approval trails",
      "Identity governance, monitoring, and recovery readiness",
    ],
    recommendedProductSlugs: ["boardintel", "secure360", "docusecure", "dataiq"],
    recommendedSolutionSlugs: ["security", "automation", "data-intelligence"],
    faqs: [
      {
        question: "How do you protect confidential executive documents?",
        answer:
          "BoardIntel and DocuSecure enforce role-based access, structured approval logs, and organized document retention policies.",
      },
      {
        question: "Can platforms integrate with existing core banking or ERP tools?",
        answer:
          "Yes. Integrations are scoped during discovery using secure APIs and controlled data-sync patterns.",
      },
    ],
  },
  {
    slug: "construction",
    name: "Construction",
    headline: "Keep sites, budgets, and contractors aligned.",
    summary:
      "Replace fragmented spreadsheets and delayed field logs with live schedule, procurement, and cost visibility.",
    image:
      "https://images.unsplash.com/photo-1587582423116-ec07293f0395?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Construction engineer reviewing project operations on site",
    illustration: "/illustrations/construct360.svg",
    illustrationAlt: "Concept illustration showing construction operations and teams",
    challenges: [
      "Site progress and snag lists delayed across WhatsApp and paper logs",
      "Material requisitions disconnected from project budgets",
      "Subcontractor variations and contracts scattered across drives",
    ],
    outcomes: [
      "Clear milestone visibility connecting field teams and head office",
      "Material requests aligned with approved procurement budgets",
      "Centralized subcontractor agreements and change records",
    ],
    focusPoints: [
      "Daily site reports and milestone tracking from field to office",
      "Material requisitions tied directly to project budgets",
      "Controlled subcontractor scopes, contracts, and approvals",
    ],
    recommendedProductSlugs: ["construct360", "fleetiq", "docusecure", "businessos"],
    recommendedSolutionSlugs: [
      "advisory-implementation",
      "systems-integration",
      "data-intelligence",
    ],
    faqs: [
      {
        question: "Can site teams submit updates from mobile devices?",
        answer:
          "Yes. Construct360 is designed for clean mobile field reporting so engineers can log milestones and issues directly from site.",
      },
      {
        question: "Can we manage multiple active projects simultaneously?",
        answer:
          "Yes. Leadership gets consolidated views across every active site while project managers stay focused on their assigned builds.",
      },
    ],
  },
  {
    slug: "logistics",
    name: "Logistics",
    headline: "Safer fleets and predictable dispatch operations.",
    summary:
      "Monitor vehicle routes, driver safety events, fuel costs, and preventive servicing across regional depots.",
    image:
      "https://images.unsplash.com/photo-1591419478162-a4dd21b7ec0a?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Commercial freight vehicles operating along a highway",
    illustration: "/illustrations/fleetiq.svg",
    illustrationAlt: "Concept illustration showing fleet tracking and logistics delivery",
    challenges: [
      "Limited real-time visibility into vehicle routes and idle time",
      "Reactive vehicle repairs disrupting delivery schedules",
      "Fragmented fuel, dispatch, and incident reporting records",
    ],
    outcomes: [
      "Clearer route utilization and live depot-level coordination",
      "Preventive maintenance alerts reducing unplanned downtime",
      "Structured driver coaching backed by connected safety events",
    ],
    focusPoints: [
      "Live vehicle tracking and route utilization visibility",
      "AI dashcam integration for structured safety coaching",
      "Automated maintenance schedules and fuel cost tracking",
    ],
    recommendedProductSlugs: ["fleetiq", "businessos", "dataiq", "flowai"],
    recommendedSolutionSlugs: [
      "managed-technology",
      "systems-integration",
      "data-intelligence",
    ],
    faqs: [
      {
        question: "Can FleetIQ connect with our existing vehicle trackers?",
        answer:
          "We assess your existing GPS or dashcam hardware during discovery to confirm compatibility and integration paths.",
      },
      {
        question: "Does FleetIQ support preventive service reminders?",
        answer:
          "Yes. Maintenance schedules can be tracked by mileage or elapsed time so depot teams plan servicing ahead of breakdowns.",
      },
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    headline: "Connect procurement, plant operations, and reporting.",
    summary:
      "Eliminate manual handoffs between inventory, supplier orders, workforce scheduling, and executive visibility.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Engineer monitoring modern manufacturing plant operations",
    illustration: "/illustrations/performance.svg",
    illustrationAlt: "Concept illustration showing operational overview and metrics",
    challenges: [
      "Inventory and purchase requests reconciled manually across shifts",
      "Slow approval cycles for raw materials and maintenance parts",
      "Limited cross-plant visibility for executive operations reviews",
    ],
    outcomes: [
      "Streamlined procurement and inventory tracking across facilities",
      "Faster, accountable approvals for parts and vendor orders",
      "Unified operational dashboards for plant and leadership teams",
    ],
    focusPoints: [
      "Integrated purchasing, stock tracking, and supplier workflows",
      "Structured maintenance, dispatch, and workforce coordination",
      "Consolidated multi-site operational and cost reporting",
    ],
    recommendedProductSlugs: ["businessos", "flowai", "dataiq", "fleetiq"],
    recommendedSolutionSlugs: [
      "automation",
      "systems-integration",
      "data-intelligence",
    ],
    faqs: [
      {
        question: "Can Macklemore integrate with our accounting or ERP system?",
        answer:
          "Yes. BusinessOS and FlowAI integrate with common finance and ERP systems to keep procurement and inventory aligned.",
      },
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    headline: "Less administrative friction for care teams.",
    summary:
      "Streamline staff onboarding, inquiry routing, document governance, and endpoint security without disrupting patient care.",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern healthcare facility corridor and operations setting",
    illustration: "/illustrations/healthcare.svg",
    illustrationAlt: "Concept illustration showing healthcare operations and staff",
    challenges: [
      "High volume of routine patient scheduling and inquiry calls",
      "Paper-based staff credentialing, onboarding, and leave tracking",
      "Sensitive records requiring structured access and endpoint care",
    ],
    outcomes: [
      "Organized inquiry handling with smooth human escalation",
      "Centralized staff records, onboarding, and leave workflows",
      "Stronger device protection and backup readiness across clinics",
    ],
    focusPoints: [
      "Organized staff onboarding, credentials, and leave workflows",
      "Responsive inquiry routing across chat, WhatsApp, and phone",
      "Structured endpoint security and backup recovery routines",
    ],
    recommendedProductSlugs: ["people360", "engageai", "secure360", "docusecure"],
    recommendedSolutionSlugs: ["security", "automation", "managed-technology"],
    faqs: [
      {
        question: "Can EngageAI escalate urgent inquiries to staff immediately?",
        answer:
          "Yes. Routing rules transfer sensitive or complex patient questions straight to designated staff queues.",
      },
    ],
  },
  {
    slug: "education",
    name: "Education",
    headline: "Modern admissions, staff workflows, and digital reach.",
    summary:
      "Connect student inquiry capture, enrollment portals, staff administration, and AI readiness programs across institutions.",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Educators and trainees collaborating in a modern learning environment",
    illustration: "/illustrations/ai-education.svg",
    illustrationAlt: "Concept illustration showing education and workforce enablement",
    challenges: [
      "Prospective student inquiries lost across disconnected forms and email",
      "Manual HR, onboarding, and faculty record administration",
      "Outdated institutional websites difficult for teams to update",
    ],
    outcomes: [
      "Unified inquiry capture from website visit through enrollment",
      "Streamlined faculty onboarding, leave, and records management",
      "Practical AI literacy workshops for staff and leadership",
    ],
    focusPoints: [
      "Accessible web portals, admissions inquiries, and booking flows",
      "Omnichannel prospective student and parent support",
      "Structured staff records and responsible AI enablement programs",
    ],
    recommendedProductSlugs: ["web360", "engageai", "people360", "salesiq"],
    recommendedSolutionSlugs: [
      "ai-education",
      "digital-transformation",
      "automation",
    ],
    faqs: [
      {
        question: "Do you offer AI workshops specifically for educators?",
        answer:
          "Yes. Our AI Education & Enablement practice delivers tailored sessions for administrators, faculty, and executive boards.",
      },
    ],
  },
  {
    slug: "government",
    name: "Government",
    headline: "Accountable workflows and secure citizen-facing systems.",
    summary:
      "Support public-sector agencies with controlled document workflows, governance records, resilient infrastructure, and transparent tracking.",
    image:
      "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Civic and public-sector institutional architecture",
    illustration: "/illustrations/documents.svg",
    illustrationAlt: "Concept illustration showing controlled public-sector records",
    challenges: [
      "Multi-stage approvals delayed across physical files and offices",
      "Fragmented document archives hindering audit readiness",
      "Legacy infrastructure complicating cross-agency coordination",
    ],
    outcomes: [
      "Permissioned digital records and traceable approval trails",
      "Structured executive and committee meeting governance",
      "Reliable infrastructure, access controls, and backup planning",
    ],
    focusPoints: [
      "Controlled document repositories and digital approval routing",
      "Executive governance workspaces for boards and committees",
      "Partner-backed endpoint defense and continuity planning",
    ],
    recommendedProductSlugs: ["docusecure", "boardintel", "secure360", "flowai"],
    recommendedSolutionSlugs: [
      "security",
      "cloud-infrastructure",
      "advisory-implementation",
    ],
    faqs: [
      {
        question: "Do you support phased rollouts across departments?",
        answer:
          "Yes. Public-sector deployments are structured in milestone-based phases with clear documentation, training, and stakeholder reviews.",
      },
    ],
  },
  {
    slug: "energy",
    name: "Energy",
    headline: "Visibility across distributed field assets and operations.",
    summary:
      "Coordinate remote field teams, fleet assets, procurement, and executive reporting across demanding operational territories.",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Renewable energy infrastructure spanning an open landscape",
    illustration: "/illustrations/energy.svg",
    illustrationAlt: "Concept illustration showing clean energy infrastructure",
    challenges: [
      "Field asset, vehicle, and site reports isolated across regional hubs",
      "Complex capital project schedules and contractor handoffs",
      "Strict safety, access, and continuity expectations across remote sites",
    ],
    outcomes: [
      "Unified fleet, site, and project oversight across locations",
      "Consistent operational and executive reporting feeds",
      "Stronger security posture across remote offices and devices",
    ],
    focusPoints: [
      "Field vehicle, route, safety, and maintenance tracking",
      "Capital project scheduling, procurement, and contractor logs",
      "Consolidated executive dashboards and resilient infrastructure",
    ],
    recommendedProductSlugs: ["construct360", "fleetiq", "dataiq", "secure360"],
    recommendedSolutionSlugs: [
      "cloud-infrastructure",
      "data-intelligence",
      "systems-integration",
    ],
    faqs: [
      {
        question: "Can leadership view regional operations in one dashboard?",
        answer:
          "Yes. DataIQ consolidates site, fleet, and project signals so executives track regional performance consistently.",
      },
    ],
  },
  {
    slug: "retail",
    name: "Retail",
    headline: "Connect digital storefronts straight to fulfillment.",
    summary:
      "Turn website traffic into qualified orders and repeat customers backed by omnichannel support and aligned inventory.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern retail environment showcasing commercial operations",
    illustration: "/illustrations/retail.svg",
    illustrationAlt: "Concept illustration showing retail commerce and digital offers",
    challenges: [
      "Online inquiries disconnected from inventory and order tracking",
      "Slow customer responses across web chat, social, and WhatsApp",
      "Limited attribution showing which campaigns drive real sales",
    ],
    outcomes: [
      "Connected web catalog, booking, checkout, and CRM capture",
      "Faster omnichannel customer support with smooth escalation",
      "Clear visibility linking digital demand to stock and fulfillment",
    ],
    focusPoints: [
      "Integrated web CMS, booking, checkout, and lead capture",
      "Omnichannel customer support with smooth human escalation",
      "Inventory, purchasing, and sales reporting aligned daily",
    ],
    recommendedProductSlugs: ["web360", "engageai", "salesiq", "businessos"],
    recommendedSolutionSlugs: [
      "digital-transformation",
      "automation",
      "data-intelligence",
    ],
    faqs: [
      {
        question: "Can Web360 connect directly to SalesIQ and EngageAI?",
        answer:
          "Yes. Leads, bookings, and customer chats route directly into connected CRM and support workflows.",
      },
    ],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    headline: "Win more engagements and deliver with consistent discipline.",
    summary:
      "Unify pipeline tracking, client proposals, controlled contracts, staff onboarding, and digital presence for advisory firms.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Professional services partners collaborating on client engagements",
    illustration: "/illustrations/advisory.svg",
    illustrationAlt: "Concept illustration showing client advisory and collaboration",
    challenges: [
      "Client leads and proposals tracked informally across partner inboxes",
      "Slow contract redlines and signature follow-ups delaying kickoffs",
      "Time-consuming onboarding across project and HR systems",
    ],
    outcomes: [
      "Structured pipeline visibility from web inquiry to signed mandate",
      "Faster, controlled contract approvals and document retention",
      "Cleaner team onboarding, records, and performance reviews",
    ],
    focusPoints: [
      "Lead capture, CRM qualification, and pipeline forecasting",
      "Controlled engagement letters, NDAs, and signature workflows",
      "Consultant onboarding, records, and workflow automation",
    ],
    recommendedProductSlugs: ["salesiq", "docusecure", "web360", "people360"],
    recommendedSolutionSlugs: [
      "automation",
      "digital-transformation",
      "advisory-implementation",
    ],
    faqs: [
      {
        question: "Can we automate NDA and proposal approvals?",
        answer:
          "Yes. DocuSecure and FlowAI streamline template approvals, version tracking, and electronic signature handoffs.",
      },
    ],
  },
];

export function getIndustryBySlug(slug?: string): Industry | undefined {
  if (!slug) return undefined;
  return INDUSTRIES_DATA.find((item) => item.slug === slug);
}
