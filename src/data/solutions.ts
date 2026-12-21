export interface Solution {
  slug: string;
  name: string;
  shortDesc: string;
  tagline: string;
  heroSummary: string;
  isCoreBriefSolution: boolean;
  image: string;
  imageAlt: string;
  illustration: string;
  illustrationAlt: string;
  buyerPersonas: string[];
  executiveChallenge: {
    title: string;
    summary: string;
    painPoints: string[];
  };
  deliveryScope: Array<{
    title: string;
    desc: string;
  }>;
  outcomes: string[];
  relatedProductSlugs: string[];
  relatedIndustrySlugs: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export const SOLUTIONS: Solution[] = [
  {
    slug: "automation",
    name: "AI & Automation",
    shortDesc: "Take repetitive approvals and manual data entry off your team's plate",
    tagline: "Eliminate manual handoffs across core business workflows",
    heroSummary:
      "We map the bottlenecks stalling your finance, procurement, HR, and support teams, automate the repetitive handoffs, and keep human sign-off right where you need it.",
    isCoreBriefSolution: true,
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Technology team coordinating automated enterprise workflows",
    illustration: "/illustrations/automation.svg",
    illustrationAlt: "Concept illustration showing automated workflow orchestration",
    buyerPersonas: ["COOs", "Operations Directors", "IT & Transformation Leads"],
    executiveChallenge: {
      title: "High-value teams slowed by repetitive manual coordination",
      summary:
        "Approvals buried in email threads, re-keyed invoice data, and inconsistent SOP execution drain productivity and visibility.",
      painPoints: [
        "Approval requests stalling across departments with no clear owner",
        "Manual document entry introducing delays and avoidable rework",
        "Disconnected software tools requiring duplicate spreadsheet updates",
      ],
    },
    deliveryScope: [
      {
        title: "Process Mapping & Prioritization",
        desc: "Identify high-friction workflows suited for structured automation.",
      },
      {
        title: "Approval & Routing Architecture",
        desc: "Configure role-based escalations, reminders, and audit trails.",
      },
      {
        title: "Document & Inquiry Automation",
        desc: "Extract structured data from forms, requests, and routine communications.",
      },
      {
        title: "Cross-System Connectors",
        desc: "Connect ERP, CRM, email, and operational databases cleanly.",
      },
      {
        title: "Governance & Human Escalation",
        desc: "Define review checkpoints so critical decisions stay accountable.",
      },
      {
        title: "Team Enablement & Support",
        desc: "Train process owners and maintain automated flows as rules evolve.",
      },
    ],
    outcomes: [
      "Faster, trackable cross-department approvals",
      "Reduced duplicate manual data entry between systems",
      "Clear audit history across operational workflows",
      "Consistent customer and internal request handling",
    ],
    relatedProductSlugs: ["flowai", "engageai", "docusecure"],
    relatedIndustrySlugs: [
      "financial-services",
      "manufacturing",
      "professional-services",
    ],
    faqs: [
      {
        question: "Do we need to replace our existing software to automate?",
        answer:
          "No. We build orchestration layers that connect to your existing systems via APIs, webhooks, and structured connectors.",
      },
      {
        question: "How do you decide which workflows to automate first?",
        answer:
          "During discovery we rank processes by volume, turnaround delay, error exposure, and readiness so initial phases deliver fast value.",
      },
      {
        question: "Can staff still step in for exceptions?",
        answer:
          "Yes. Every workflow is designed with explicit human review and escalation rules for edge cases and high-value approvals.",
      },
    ],
  },
  {
    slug: "security",
    name: "Cybersecurity & Privacy",
    shortDesc: "Protect your accounts, devices, contracts, and recovery plan",
    tagline: "Strengthen operational resilience across users, devices, and data",
    heroSummary:
      "Stop worrying about unmanaged laptops, leaked files, or untested backups. We pair practical governance with partner-backed endpoint and identity protection so your business stays resilient.",
    isCoreBriefSolution: true,
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Enterprise server infrastructure representing security monitoring",
    illustration: "/illustrations/secure360.svg",
    illustrationAlt: "Concept illustration showing protected enterprise servers",
    buyerPersonas: ["CISOs", "IT Infrastructure Heads", "Risk & Compliance Officers"],
    executiveChallenge: {
      title: "Expanding attack surface across hybrid teams and cloud apps",
      summary:
        "Distributed laptops, third-party access, and unmanaged document sharing increase exposure without unified controls.",
      painPoints: [
        "Inconsistent access controls and offboarding gaps across applications",
        "Limited visibility into endpoint health and suspicious activity",
        "Untested backup and recovery procedures delaying incident response",
      ],
    },
    deliveryScope: [
      {
        title: "Security Posture Review",
        desc: "Baseline identity, device, cloud, and data-handling practices.",
      },
      {
        title: "Identity & Access Controls",
        desc: "Implement least-privilege roles, MFA hygiene, and access reviews.",
      },
      {
        title: "Endpoint Monitoring & Defense",
        desc: "Deploy partner-backed device protection and alerting workflows.",
      },
      {
        title: "Document & Board Confidentiality",
        desc: "Protect executive packs and contracts with permissioned workspaces.",
      },
      {
        title: "Backup & Recovery Readiness",
        desc: "Structure regular backups and documented restoration procedures.",
      },
      {
        title: "Security Awareness Enablement",
        desc: "Equip staff to recognize phishing and follow safe handling habits.",
      },
    ],
    outcomes: [
      "Tighter identity and role-based access governance",
      "Improved visibility over company endpoints and alerts",
      "Controlled sharing for contracts and executive records",
      "Documented recovery routines ready before incidents occur",
    ],
    relatedProductSlugs: ["secure360", "boardintel", "docusecure"],
    relatedIndustrySlugs: ["financial-services", "healthcare", "government"],
    faqs: [
      {
        question: "Are security tools delivered natively or through partners?",
        answer:
          "Secure360 combines Macklemore advisory and implementation with solutions from qualified enterprise security technology partners.",
      },
      {
        question: "Can you work alongside our internal IT team?",
        answer:
          "Yes. We collaborate closely with internal IT leads to configure policies, transfer knowledge, and support ongoing monitoring.",
      },
      {
        question: "Do you provide compliance certification guarantees?",
        answer:
          "We help strengthen operational controls and documentation aligned to your governance goals, working alongside your formal auditors for certifications.",
      },
    ],
  },
  {
    slug: "cloud-infrastructure",
    name: "Cloud & IT Infrastructure",
    shortDesc: "Replace fragile servers with reliable, scalable cloud foundations",
    tagline: "Reliable, scalable foundations for mission-critical systems",
    heroSummary:
      "Keep critical applications fast and available as your team grows. We plan, migrate, and harden cloud and hybrid setups without disrupting daily work.",
    isCoreBriefSolution: true,
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Global network connections representing cloud infrastructure",
    illustration: "/illustrations/cloud-network.svg",
    illustrationAlt: "Concept illustration showing connected cloud and network access",
    buyerPersonas: ["CTOs", "IT Directors", "Infrastructure Architects"],
    executiveChallenge: {
      title: "Aging infrastructure slowing product and operational delivery",
      summary:
        "Unplanned downtime, brittle on-premise hardware, and ad-hoc cloud spending restrict agility as organizations expand.",
      painPoints: [
        "Legacy servers creating single points of failure and slow provisioning",
        "Cloud workloads deployed without clear cost or access guardrails",
        "Hybrid offices struggling with inconsistent connectivity and backups",
      ],
    },
    deliveryScope: [
      {
        title: "Infrastructure Readiness Assessment",
        desc: "Evaluate current workloads, dependencies, and reliability gaps.",
      },
      {
        title: "Cloud & Hybrid Architecture",
        desc: "Design resilient environments sized for operational demand.",
      },
      {
        title: "Phased Workload Migration",
        desc: "Move applications and databases cleanly with minimal disruption.",
      },
      {
        title: "Identity & Network Hardening",
        desc: "Align cloud environments with access control and segmentation basics.",
      },
      {
        title: "Backup & Continuity Setup",
        desc: "Configure automated backup policies and recovery documentation.",
      },
      {
        title: "Operational Cost Visibility",
        desc: "Organize resource tagging and periodic utilization reviews.",
      },
    ],
    outcomes: [
      "More dependable uptime across critical business applications",
      "Faster environment provisioning for new projects and teams",
      "Clearer visibility into cloud resource usage and governance",
      "Structured backup and disaster recovery readiness",
    ],
    relatedProductSlugs: ["secure360", "web360", "businessos"],
    relatedIndustrySlugs: ["energy", "financial-services", "government"],
    faqs: [
      {
        question: "Do you support hybrid on-premise and cloud setups?",
        answer:
          "Yes. We design practical hybrid architectures when specific systems or policies require staged transition.",
      },
      {
        question: "How is migration risk minimized?",
        answer:
          "We run phased cutovers with pre-migration testing, rollback plans, and parallel validation before retiring legacy environments.",
      },
    ],
  },
  {
    slug: "systems-integration",
    name: "Systems Integration",
    shortDesc: "Make your ERP, CRM, finance, and field tools talk cleanly",
    tagline: "Unite disconnected applications into one reliable data flow",
    heroSummary:
      "Stop paying staff to copy CSVs between disconnected apps. We connect your existing systems so customer, order, inventory, and project data stays consistent everywhere.",
    isCoreBriefSolution: true,
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Engineering specialists integrating enterprise applications",
    illustration: "/illustrations/integration.svg",
    illustrationAlt: "Concept illustration showing connected enterprise systems",
    buyerPersonas: ["CIOs", "Enterprise Architects", "Operations Heads"],
    executiveChallenge: {
      title: "Information trapped in disconnected departmental silos",
      summary:
        "When sales, procurement, finance, and field systems don't share data, leadership waits days for reconciled reports.",
      painPoints: [
        "Manual CSV exports and re-uploads between core software tools",
        "Conflicting customer, inventory, or project numbers across teams",
        "Fragile point-to-point scripts maintained without documentation",
      ],
    },
    deliveryScope: [
      {
        title: "Integration Blueprinting",
        desc: "Map systems of record, data ownership, and sync frequencies.",
      },
      {
        title: "API & Webhook Engineering",
        desc: "Build maintainable connectors with validation and retry handling.",
      },
      {
        title: "ERP, CRM & Finance Sync",
        desc: "Align customer orders, purchasing, and operational updates.",
      },
      {
        title: "Field & IoT Data Ingestion",
        desc: "Feed fleet, site, and asset signals into central reporting views.",
      },
      {
        title: "Data Quality & Error Monitoring",
        desc: "Alert support teams early if an external connector fails.",
      },
      {
        title: "Runbook Documentation",
        desc: "Leave clear architecture diagrams and support handover guides.",
      },
    ],
    outcomes: [
      "One consistent version of customer, order, and project records",
      "Less manual spreadsheet reconciliation across departments",
      "Faster downstream visibility for finance and operations",
      "Documented, supportable integrations ready to scale",
    ],
    relatedProductSlugs: ["flowai", "businessos", "dataiq"],
    relatedIndustrySlugs: ["logistics", "construction", "manufacturing"],
    faqs: [
      {
        question: "Can you integrate older systems that have limited APIs?",
        answer:
          "Yes. Where APIs are unavailable, we evaluate secure scheduled exports, middleware bridges, or staged database connectors.",
      },
      {
        question: "How do you handle integration failures?",
        answer:
          "Every connector is built with error logging, retries, and admin notifications so sync issues are caught promptly.",
      },
    ],
  },
  {
    slug: "digital-transformation",
    name: "Digital Transformation",
    shortDesc: "Replace paper forms and silos with connected digital workflows",
    tagline: "Turn fragmented legacy routines into modern digital operations",
    heroSummary:
      "Move past strategy decks to working systems your staff actually use—connecting customer portals, internal approvals, and leadership reporting step by step.",
    isCoreBriefSolution: true,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Leadership team planning a digital transformation roadmap",
    illustration: "/illustrations/digital-transform.svg",
    illustrationAlt: "Concept illustration showing digital transformation and insights",
    buyerPersonas: ["CEOs", "Chief Digital Officers", "General Managers"],
    executiveChallenge: {
      title: "Digital initiatives stalled between strategy decks and execution",
      summary:
        "Organizations invest in isolated tools without updating workflows, customer touchpoints, or staff adoption habits.",
      painPoints: [
        "Paper-heavy customer onboarding and internal request processes",
        "Disjointed web presence disconnected from sales and service teams",
        "Low user adoption after deploying unfamiliar software platforms",
      ],
    },
    deliveryScope: [
      {
        title: "Current-State Operational Audit",
        desc: "Review bottlenecks across customer touchpoints and internal teams.",
      },
      {
        title: "Phased Transformation Roadmap",
        desc: "Sequence realistic milestones aligned to budget and capacity.",
      },
      {
        title: "Customer Portals & Web Channels",
        desc: "Modernize public websites, inquiry capture, and self-service flows.",
      },
      {
        title: "Core Platform Rollout",
        desc: "Configure connected Macklemore products across key departments.",
      },
      {
        title: "Change Management & Training",
        desc: "Support leaders and frontline teams through practical adoption.",
      },
      {
        title: "Post-Launch Review Cadence",
        desc: "Track adoption milestones and prioritize continuous improvements.",
      },
    ],
    outcomes: [
      "Connected digital experience from website visit to fulfillment",
      "Clear, phased modernization roadmap owned by leadership",
      "Higher staff adoption through role-specific training",
      "Retiring fragile legacy spreadsheets and paper handoffs",
    ],
    relatedProductSlugs: ["web360", "salesiq", "people360", "businessos"],
    relatedIndustrySlugs: ["retail", "education", "professional-services"],
    faqs: [
      {
        question: "Do we have to transform every department at once?",
        answer:
          "No. We recommend starting with one high-impact workflow or business unit, validating adoption, and scaling outward in phases.",
      },
      {
        question: "How do you keep staff engaged during change?",
        answer:
          "We involve frontline champions early, simplify workflows before configuring software, and deliver hands-on role-based training.",
      },
    ],
  },
  {
    slug: "managed-technology",
    name: "Managed Technology",
    shortDesc: "Keep your platforms healthy, updated, and supported after go-live",
    tagline: "Keep critical platforms dependable long after go-live",
    heroSummary:
      "Don't let software drift after launch. Our specialists handle user permissions, updates, monitoring, and quarterly tuning so your internal team stays focused on growth.",
    isCoreBriefSolution: true,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Managed technology support team reviewing operational performance",
    illustration: "/illustrations/managed-tech.svg",
    illustrationAlt: "Concept illustration showing ongoing system maintenance and care",
    buyerPersonas: ["IT Managers", "COOs", "Operations Leads"],
    executiveChallenge: {
      title: "Lean internal teams stretched across maintenance and growth",
      summary:
        "After initial software rollout, updates, user permissions, and minor integration changes easily fall behind.",
      painPoints: [
        "No dedicated administrator overseeing configurations and access rights",
        "Slow resolution when workflows or integrations need adjustments",
        "Missed software updates and backup checks during busy quarters",
      ],
    },
    deliveryScope: [
      {
        title: "Responsive Support Desk",
        desc: "Structured issue triage and escalation aligned to operational priority.",
      },
      {
        title: "Configuration & Access Administration",
        desc: "Manage new users, permissions, and routine workflow adjustments.",
      },
      {
        title: "Monitoring & Health Checks",
        desc: "Review platform uptime, integration syncs, and backup routines.",
      },
      {
        title: "Security & Update Hygiene",
        desc: "Coordinate timely patches and partner-backed endpoint reviews.",
      },
      {
        title: "Refresher Training Sessions",
        desc: "Onboard new hires quickly with practical walkthrough materials.",
      },
      {
        title: "Quarterly Service Reviews",
        desc: "Assess utilization, bottlenecks, and upcoming operational needs.",
      },
    ],
    outcomes: [
      "Predictable platform upkeep without overloading internal IT",
      "Faster issue resolution through documented support paths",
      "Consistent user onboarding and permission hygiene",
      "Continuous alignment as business processes evolve",
    ],
    relatedProductSlugs: ["secure360", "fleetiq", "businessos"],
    relatedIndustrySlugs: ["logistics", "healthcare", "manufacturing"],
    faqs: [
      {
        question: "Can managed support cover only the platforms you deploy?",
        answer:
          "Yes, or we can structure a broader support scope covering adjacent integrations and operational tooling confirmed during discovery.",
      },
      {
        question: "How are support priorities handled?",
        answer:
          "Each engagement defines clear contact channels, working hours, escalation paths, and priority definitions before go-live.",
      },
    ],
  },
  {
    slug: "data-intelligence",
    name: "Data Intelligence",
    shortDesc: "Replace conflicting spreadsheets with live executive dashboards",
    tagline: "Turn scattered operational records into decision-ready insight",
    heroSummary:
      "Walk into weekly and quarterly reviews with one trusted version of the numbers—pulling finance, sales, fleet, and operations into clear scorecards.",
    isCoreBriefSolution: true,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Executive analytics dashboard showing structured business metrics",
    illustration: "/illustrations/dataiq.svg",
    illustrationAlt: "Concept illustration showing enterprise analytics and data reports",
    buyerPersonas: ["CFOs", "Data & Analytics Leads", "Executive Teams"],
    executiveChallenge: {
      title: "Leadership meetings slowed by conflicting spreadsheets",
      summary:
        "Teams spend days assembling weekly packs manually—leaving executives questioning which version of the numbers is accurate.",
      painPoints: [
        "Manual copy-pasting from multiple exports to build board reports",
        "Inconsistent KPI definitions across branches or departments",
        "Delayed visibility into budget variance, pipeline, or asset usage",
      ],
    },
    deliveryScope: [
      {
        title: "KPI & Reporting Alignment",
        desc: "Define standardized metric formulas across leadership teams.",
      },
      {
        title: "Data Consolidation Pipelines",
        desc: "Pull structured feeds from ERP, CRM, field, and HR tools.",
      },
      {
        title: "Executive Dashboards",
        desc: "Build role-specific views for boards, finance, and operations.",
      },
      {
        title: "Automated Report Distribution",
        desc: "Schedule clean weekly and monthly summaries for stakeholders.",
      },
      {
        title: "Forecasting & Trend Signals",
        desc: "Surface recurring patterns to support proactive resource planning.",
      },
      {
        title: "Access Governance",
        desc: "Ensure sensitive financial or HR datasets remain role-restricted.",
      },
    ],
    outcomes: [
      "Shared, reliable metrics across management and board reviews",
      "Less manual preparation ahead of weekly and quarterly reporting",
      "Earlier visibility into operational bottlenecks and trends",
      "Role-appropriate access to sensitive departmental data",
    ],
    relatedProductSlugs: ["dataiq", "boardintel", "salesiq"],
    relatedIndustrySlugs: ["financial-services", "retail", "energy"],
    faqs: [
      {
        question: "Do we need a data warehouse already in place?",
        answer:
          "No. We assess your current data sources first and recommend the lightest reliable architecture suited to your reporting volume.",
      },
      {
        question: "Can different managers see only their branch or unit?",
        answer:
          "Yes. Dashboards respect role-based filters so leadership sees consolidated views while managers focus on their assigned scope.",
      },
    ],
  },
  {
    slug: "advisory-implementation",
    name: "Advisory & Implementation",
    shortDesc: "Roll out new platforms on schedule—with staff actually adopting them",
    tagline: "Structured execution from initial scoping to live adoption",
    heroSummary:
      "Buying software is easy; getting teams to use it cleanly is the hard part. We scope requirements, migrate clean data, configure roles, and train your staff end to end.",
    isCoreBriefSolution: true,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Consultants and executives reviewing an implementation plan",
    illustration: "/illustrations/advisory.svg",
    illustrationAlt: "Concept illustration showing collaborative planning and advisory",
    buyerPersonas: ["Executive Sponsors", "PMOs", "Procurement & Operations Leads"],
    executiveChallenge: {
      title: "Strong software undermined by rushed, unstructured rollouts",
      summary:
        "Buying capable technology is only half the task—without clear governance, migration rigor, and training, value stalls.",
      painPoints: [
        "Unclear scope causing delays and mid-project rework",
        "Legacy data migrated without cleansing or validation",
        "Insufficient training leaving teams reliant on old workarounds",
      ],
    },
    deliveryScope: [
      {
        title: "Stakeholder Discovery Workshops",
        desc: "Clarify objectives, constraints, and priority workflows.",
      },
      {
        title: "Solution & Data Architecture",
        desc: "Document roles, permissions, integrations, and migration rules.",
      },
      {
        title: "Phased Deployment Management",
        desc: "Deliver milestone-tracked rollouts with regular status visibility.",
      },
      {
        title: "Data Cleansing & Testing",
        desc: "Validate records and run structured user acceptance testing.",
      },
      {
        title: "Role-Based Training & Handover",
        desc: "Equip administrators and frontline staff with clear guides.",
      },
      {
        title: "Post-Go-Live Stabilization",
        desc: "Support early usage closely and tune configurations from feedback.",
      },
    ],
    outcomes: [
      "Clear project governance, milestones, and stakeholder alignment",
      "Cleaner data migration and fewer launch-day surprises",
      "Confident administrators and frontline users from day one",
      "Smooth transition into ongoing support and enhancement",
    ],
    relatedProductSlugs: ["construct360", "boardintel", "businessos"],
    relatedIndustrySlugs: ["construction", "government", "professional-services"],
    faqs: [
      {
        question: "How long does a typical implementation take?",
        answer:
          "Timelines depend on product scope, integrations, and data readiness. We share a clear phased schedule after the discovery workshop.",
      },
      {
        question: "Can we engage Macklemore for advisory before selecting software?",
        answer:
          "Yes. Many organizations begin with a focused discovery assessment to map requirements, priorities, and deployment options.",
      },
    ],
  },
  {
    slug: "ai-education",
    name: "AI Education & Enablement",
    shortDesc: "Help your leaders and staff use AI safely in everyday work",
    tagline: "Equip leaders and teams to apply AI responsibly and effectively",
    heroSummary:
      "Move your workforce past hype and risky guesswork with hands-on workshops and practical guidelines tailored to your operations, sales, HR, and leadership teams.",
    isCoreBriefSolution: false,
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Workshop facilitator leading an enterprise AI enablement session",
    illustration: "/illustrations/ai-education.svg",
    illustrationAlt: "Concept illustration showing structured team training and education",
    buyerPersonas: ["L&D Directors", "Executive Teams", "Department Heads"],
    executiveChallenge: {
      title: "Ad-hoc AI usage without clear skills or workplace guidelines",
      summary:
        "Staff experiment with consumer tools inconsistently—creating both missed productivity and avoidable data-handling risks.",
      painPoints: [
        "Wide gap in practical AI fluency across managers and staff",
        "Lack of clear internal guidance on safe, reviewed AI usage",
        "Training sessions focused on hype instead of real daily workflows",
      ],
    },
    deliveryScope: [
      {
        title: "Executive AI Briefings",
        desc: "Align leadership on realistic opportunities, governance, and priorities.",
      },
      {
        title: "Departmental Workflow Labs",
        desc: "Hands-on practice using real operations, sales, and HR scenarios.",
      },
      {
        title: "Responsible Use Playbooks",
        desc: "Document review standards and sensitive-data handling boundaries.",
      },
      {
        title: "Champion Coaching",
        desc: "Prepare internal team leads to sustain good habits after workshops.",
      },
    ],
    outcomes: [
      "Practical, confident AI adoption across everyday roles",
      "Shared guidelines reducing shadow tool and data risks",
      "Clear alignment between leadership goals and team workflows",
      "Internal champions ready to guide continuous learning",
    ],
    relatedProductSlugs: ["flowai", "engageai", "boardintel"],
    relatedIndustrySlugs: ["education", "professional-services", "government"],
    faqs: [
      {
        question: "Are sessions tailored to non-technical staff?",
        answer:
          "Yes. Every program is customized to the audience—from executive briefings to hands-on sessions for operations, HR, and commercial teams.",
      },
      {
        question: "Can workshops be delivered remotely or on-site?",
        answer:
          "Yes. Sessions can be scheduled virtually across time zones or delivered on-site by prior arrangement.",
      },
    ],
  },
];

export const CORE_SOLUTIONS = SOLUTIONS.filter((s) => s.isCoreBriefSolution);

export function getSolutionBySlug(slug?: string): Solution | undefined {
  if (!slug) return undefined;
  return SOLUTIONS.find((s) => s.slug === slug);
}
