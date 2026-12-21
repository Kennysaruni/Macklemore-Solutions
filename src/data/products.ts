export type ProductCategory =
  | "Enterprise Management"
  | "AI & Intelligence"
  | "Industry & Infrastructure";

export type ProductIconName =
  | "shield-check"
  | "users"
  | "layers"
  | "file-lock"
  | "workflow"
  | "bar-chart"
  | "message-square"
  | "trending-up"
  | "truck"
  | "hard-hat"
  | "lock"
  | "globe";

export type ProductAvailabilityStatus =
  | "live"
  | "partner"
  | "early_access"
  | "waitlist";

export interface ProductLinkRef {
  slug: string;
  label: string;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  tagline: string;
  shortDescription: string;
  menuDescription: string;
  image: string;
  imageAlt: string;
  illustration: string;
  illustrationAlt: string;
  screenshotUrl?: string;
  brochureUrl?: string;
  videoUrl?: string;
  iconName: ProductIconName;
  deliveryModel:
    | "Proprietary Platform"
    | "Partner-Backed Security Suite"
    | "Managed Implementation";
  availabilityStatus: ProductAvailabilityStatus;
  isFeatured?: boolean;
  sortOrder?: number;
  targetBuyers: string[];
  businessProblem: {
    title: string;
    summary: string;
    painPoints: string[];
  };
  valueDelivered: {
    title: string;
    summary: string;
    benefits: string[];
  };
  capabilities: Array<{
    title: string;
    desc: string;
  }>;
  useCases: Array<{
    industry: string;
    title: string;
    desc: string;
  }>;
  integrations: string[];
  deploymentAndSecurity: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedSlugs: string[];
  relatedSolutions: ProductLinkRef[];
  relatedIndustries: ProductLinkRef[];
}

export interface ProductCtaInfo {
  label: string;
  intent: "demo" | "info" | "waitlist";
}

export function getProductCta(
  product?: Pick<Product, "availabilityStatus">
): ProductCtaInfo {
  switch (product?.availabilityStatus) {
    case "early_access":
      return { label: "Request Information", intent: "info" };
    case "waitlist":
      return { label: "Join Waitlist", intent: "waitlist" };
    case "partner":
    case "live":
    default:
      return { label: "Schedule a Demo", intent: "demo" };
  }
}

export function getAvailabilityLabel(status: ProductAvailabilityStatus): string {
  switch (status) {
    case "partner":
      return "Partner-Delivered";
    case "early_access":
      return "Early Access";
    case "waitlist":
      return "Planned";
    case "live":
    default:
      return "Available";
  }
}

type RawProduct = Omit<
  Product,
  | "illustration"
  | "illustrationAlt"
  | "availabilityStatus"
  | "targetBuyers"
  | "relatedSolutions"
  | "relatedIndustries"
>;

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Enterprise Management",
  "AI & Intelligence",
  "Industry & Infrastructure",
];

export const FEATURED_PRODUCT_SLUGS: string[] = [
  "boardintel",
  "construct360",
  "fleetiq",
  "flowai",
  "web360",
  "secure360",
];

const RAW_PRODUCTS: RawProduct[] = [
  // ── Enterprise Management ─────────────────────────────────────────────────
  {
    slug: "boardintel",
    name: "BoardIntel",
    category: "Enterprise Management",
    tagline: "Secure board governance and decision tracking",
    shortDescription:
      "Run calmer, better-governed board meetings. Put agendas, board packs, AI-drafted minutes, and action follow-ups in one secure room so directors stay aligned and nothing slips between sessions.",
    menuDescription: "Agendas, AI minutes & governance",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Executive leadership team reviewing governance documents in a boardroom",
    iconName: "shield-check",
    deliveryModel: "Proprietary Platform",
    businessProblem: {
      title: "Fragmented, high-risk board coordination",
      summary:
        "Sensitive board materials often scatter across email threads, shared drives, and paper binders—slowing leadership alignment.",
      painPoints: [
        "Board packs emailed with limited version or access control",
        "Manual meeting minutes delaying post-meeting execution",
        "Resolutions and action items lost between quarterly sessions",
      ],
    },
    valueDelivered: {
      title: "Structured, accountable executive governance",
      summary:
        "Give directors and company secretaries a single workspace for preparation, decisions, and follow-through.",
      benefits: [
        "Organize agendas, pre-reads, and annotations before every meeting",
        "Capture structured resolutions and AI-assisted draft minutes",
        "Track executive action owners and deadlines with full audit history",
      ],
    },
    capabilities: [
      {
        title: "Agenda & Board Pack Builder",
        desc: "Assemble structured meeting packs with automated section numbering and instant updates.",
      },
      {
        title: "AI-Assisted Minutes",
        desc: "Generate clean draft meeting minutes tied directly to agenda items and recorded decisions.",
      },
      {
        title: "Resolutions & Voting",
        desc: "Log formal motions, approvals, and circular resolutions with timestamped records.",
      },
      {
        title: "Granular Access Controls",
        desc: "Assign document-level permissions for directors, executives, observers, and auditors.",
      },
      {
        title: "Action Tracking",
        desc: "Convert meeting decisions into tracked tasks with ownership and completion reminders.",
      },
      {
        title: "Historical Archive",
        desc: "Search past meetings, minutes, and governance decisions from a unified repository.",
      },
    ],
    useCases: [
      {
        industry: "Financial Services",
        title: "Board & Committee Oversight",
        desc: "Coordinate audit, risk, and credit committee packs with clear permission boundaries.",
      },
      {
        industry: "Enterprises",
        title: "Executive Leadership Meetings",
        desc: "Keep C-suite decisions, owners, and follow-up commitments visible across quarters.",
      },
      {
        industry: "Government & Education",
        title: "Council & Trustee Governance",
        desc: "Maintain orderly agendas, voting records, and archival minutes for governing bodies.",
      },
    ],
    integrations: [
      "Microsoft 365 & SharePoint",
      "Google Workspace",
      "Enterprise SSO / Identity Providers",
      "Calendar Sync (Outlook & Google)",
      "Electronic Signature Connectors",
      "REST APIs & Webhooks",
    ],
    deploymentAndSecurity: [
      "Role-based access control down to individual meeting documents",
      "Detailed activity and audit logging for governance reviews",
      "Cloud or hybrid deployment options tailored to IT policies",
      "Dedicated onboarding, secretariat training, and ongoing support",
    ],
    faqs: [
      {
        question: "Who uses BoardIntel inside an organization?",
        answer:
          "Company secretaries, board chairs, directors, executive committees, and corporate governance teams typically manage all meetings and archives inside BoardIntel.",
      },
      {
        question: "Can we restrict access to specific committees or packs?",
        answer:
          "Yes. Permissions are configured per committee, meeting, and document so members only see materials assigned to their role.",
      },
      {
        question: "Does BoardIntel replace human review of minutes?",
        answer:
          "No. AI-assisted minutes accelerate drafting and structuring, while your company secretary retains full editing and approval control before publication.",
      },
    ],
    relatedSlugs: ["docusecure", "dataiq", "flowai"],
  },
  {
    slug: "people360",
    name: "People360",
    category: "Enterprise Management",
    tagline: "Connected workforce, HR, and onboarding operations",
    shortDescription:
      "Give HR and managers their week back. Handle hiring, onboarding, leave, employee files, and payroll sync in one clean system—without chasing signatures or scattered spreadsheets.",
    menuDescription: "HR, onboarding & performance",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "HR and operations team collaborating around laptops during onboarding",
    iconName: "users",
    deliveryModel: "Proprietary Platform",
    businessProblem: {
      title: "Disconnected employee lifecycle records",
      summary:
        "Managing hiring, onboarding, leave, and appraisals across spreadsheets creates administrative drag and inconsistent records.",
      painPoints: [
        "Slow, manual onboarding checklists across IT and HR",
        "Leave balances and approvals stuck in email back-and-forth",
        "Inconsistent performance reviews and fragmented personnel files",
      ],
    },
    valueDelivered: {
      title: "Streamlined people operations at scale",
      summary:
        "Unify HR records and self-service workflows so teams spend less time on admin and more on people.",
      benefits: [
        "Standardize candidate tracking through day-one onboarding",
        "Automate leave approvals and policy visibility for managers",
        "Connect performance records and payroll-ready exports cleanly",
      ],
    },
    capabilities: [
      {
        title: "Recruitment & Pipeline",
        desc: "Track open requisitions, applicants, interview feedback, and offer approvals.",
      },
      {
        title: "Digital Onboarding",
        desc: "Automate document collection, policy sign-offs, and cross-team setup tasks.",
      },
      {
        title: "Core Employee Records",
        desc: "Maintain structured profiles, org charts, contracts, and employment history.",
      },
      {
        title: "Leave & Attendance",
        desc: "Configure leave policies, team calendars, and manager approval routing.",
      },
      {
        title: "Performance Reviews",
        desc: "Run goal-setting cycles, check-ins, and structured appraisal workflows.",
      },
      {
        title: "Payroll Integration",
        desc: "Export validated attendance and compensation changes to your payroll system.",
      },
    ],
    useCases: [
      {
        industry: "Growing Enterprises",
        title: "Multi-Department Hiring",
        desc: "Coordinate approvals and onboarding smoothly across distributed business units.",
      },
      {
        industry: "Healthcare",
        title: "Credential & Roster Records",
        desc: "Keep staff documentation, leave schedules, and compliance renewals organized.",
      },
      {
        industry: "Retail & Services",
        title: "Distributed Workforce Admin",
        desc: "Give branch managers one consistent view of team records and time-off requests.",
      },
    ],
    integrations: [
      "SSO / Identity Providers",
      "Payroll & Accounting Platforms",
      "Microsoft 365 & Google Workspace",
      "Document Storage & E-Signature",
      "REST APIs & Webhooks",
    ],
    deploymentAndSecurity: [
      "Role-based access protecting confidential employee data",
      "Audit logs covering record edits and approval actions",
      "Cloud or hybrid deployment options",
      "Guided HR data migration, team training, and managed support",
    ],
    faqs: [
      {
        question: "Can People360 integrate with our existing payroll provider?",
        answer:
          "Yes. People360 supports structured payroll exports and API integrations so you can keep your preferred payroll processor.",
      },
      {
        question: "Do employees get a self-service view?",
        answer:
          "Yes. Employees can view their records, submit leave requests, and complete onboarding tasks directly from their portal.",
      },
      {
        question: "Can approval chains differ by department or location?",
        answer:
          "Yes. Approval workflows can be configured by department, role, branch, or regional policy.",
      },
    ],
    relatedSlugs: ["businessos", "flowai", "docusecure"],
  },
  {
    slug: "businessos",
    name: "BusinessOS",
    category: "Enterprise Management",
    tagline: "Unified procurement, inventory, projects, and reporting",
    shortDescription:
      "See what you're buying, holding, and spending in real time. Connect procurement, inventory, projects, and finance so your operations team stops reconciling numbers by hand.",
    menuDescription: "Procurement, inventory & ops",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern enterprise operations workspace for coordinated business management",
    iconName: "layers",
    deliveryModel: "Proprietary Platform",
    businessProblem: {
      title: "Siloed operational and financial workflows",
      summary:
        "When procurement, stock, and project delivery run in separate tools, leadership loses visibility over cost and execution.",
      painPoints: [
        "Purchase approvals delayed by fragmented email requests",
        "Stock discrepancies between operations and finance teams",
        "Manual month-end consolidation across operational spreadsheets",
      ],
    },
    valueDelivered: {
      title: "One connected backbone for daily operations",
      summary:
        "Align purchasing, stock, projects, and reporting so every department operates from shared, accurate records.",
      benefits: [
        "Standardize requisition-to-purchase-order approvals",
        "Maintain live inventory and asset visibility across locations",
        "Feed clean operational summaries straight into finance reporting",
      ],
    },
    capabilities: [
      {
        title: "Procurement Workflows",
        desc: "Manage purchase requests, vendor quotes, approvals, and purchase orders.",
      },
      {
        title: "Inventory & Asset Control",
        desc: "Track stock movement, reorder thresholds, and warehouse allocations.",
      },
      {
        title: "Finance Integrations",
        desc: "Sync approved orders, bills, and cost centers with your accounting platform.",
      },
      {
        title: "Project & Cost Tracking",
        desc: "Monitor milestones, budgets, and operational expenses across initiatives.",
      },
      {
        title: "Vendor Management",
        desc: "Centralize supplier profiles, documents, contracts, and performance notes.",
      },
      {
        title: "Operational Reporting",
        desc: "Review department spend, fulfillment status, and budget variance dashboards.",
      },
    ],
    useCases: [
      {
        industry: "Logistics & Distribution",
        title: "Multi-Site Inventory Control",
        desc: "Track stock levels and replenishment orders across regional depots.",
      },
      {
        industry: "Construction",
        title: "Materials & Vendor Coordination",
        desc: "Align site requisitions, supplier POs, and project budgets in one system.",
      },
      {
        industry: "Retail & Manufacturing",
        title: "Procurement-to-Finance Flow",
        desc: "Eliminate duplicate entry between purchasing teams and accounting.",
      },
    ],
    integrations: [
      "ERP & Accounting Systems",
      "Banking & Payment Feeds",
      "SSO / Identity Providers",
      "BI & Reporting Tools",
      "REST APIs & Webhooks",
    ],
    deploymentAndSecurity: [
      "Role-based approval thresholds and segregation of duties",
      "Full audit trail on purchase orders and stock adjustments",
      "Cloud or hybrid deployment configurations",
      "Structured rollout, data migration, and ongoing support",
    ],
    faqs: [
      {
        question: "Do we need to replace our accounting software?",
        answer:
          "No. BusinessOS is designed to integrate with your existing finance and accounting systems so teams keep familiar ledgers.",
      },
      {
        question: "Can we configure multi-level purchase approval limits?",
        answer:
          "Yes. Approval routes can adapt automatically by department, budget category, or monetary threshold.",
      },
      {
        question: "Does BusinessOS support multiple locations or entities?",
        answer:
          "Yes. Workspaces can separate branches, warehouses, or business units while giving leadership consolidated reporting.",
      },
    ],
    relatedSlugs: ["construct360", "dataiq", "flowai"],
  },
  {
    slug: "docusecure",
    name: "DocuSecure",
    category: "Enterprise Management",
    tagline: "Controlled document access and contract workflows",
    shortDescription:
      "Never lose track of a signed contract or approval again. Control who views sensitive files, move agreements cleanly to e-signature, and keep an audit-ready record automatically.",
    menuDescription: "Contracts, retention & access",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Executives reviewing and signing formal business contract documents",
    iconName: "file-lock",
    deliveryModel: "Proprietary Platform",
    businessProblem: {
      title: "Uncontrolled files and stalled contract reviews",
      summary:
        "Critical agreements buried in shared folders expose teams to outdated versions, missed renewals, and unauthorized access.",
      painPoints: [
        "Multiple edited copies circulating with no single source of truth",
        "Manual contract redlines and approval follow-ups slowing deals",
        "Expired agreements or retention obligations going unnoticed",
      ],
    },
    valueDelivered: {
      title: "Disciplined document and contract lifecycle control",
      summary:
        "Centralize high-value records with structured permissions, clean versioning, and automated renewal awareness.",
      benefits: [
        "Enforce version history and clear review-to-signature workflows",
        "Track key dates, obligations, and retention rules automatically",
        "Control exactly who can view, download, or approve each record",
      ],
    },
    capabilities: [
      {
        title: "Controlled Repository",
        desc: "Store agreements, policies, and records with metadata tagging and fast search.",
      },
      {
        title: "Contract Workflows",
        desc: "Route drafts through legal, finance, and executive reviewers seamlessly.",
      },
      {
        title: "Version & Approval History",
        desc: "Preserve every draft revision, comment, and approval sign-off cleanly.",
      },
      {
        title: "Retention & Renewal Alerts",
        desc: "Surface upcoming expirations, notice windows, and archival schedules early.",
      },
      {
        title: "E-Signature Integration",
        desc: "Connect directly to electronic signature providers for closing agreements.",
      },
      {
        title: "Permission Governance",
        desc: "Apply folder, document, and external-share restrictions by role.",
      },
    ],
    useCases: [
      {
        industry: "Financial Services",
        title: "Vendor & Client Agreements",
        desc: "Keep master service agreements, amendments, and approvals audit-ready.",
      },
      {
        industry: "Legal & Compliance",
        title: "Policy Lifecycle Management",
        desc: "Manage controlled policy versions, reviews, and scheduled renewals.",
      },
      {
        industry: "Construction & Energy",
        title: "Subcontractor Contracts",
        desc: "Track signed scopes, addenda, and compliance certificates in one vault.",
      },
    ],
    integrations: [
      "Electronic Signature Platforms",
      "Microsoft 365 & Google Workspace",
      "CRM & ERP Systems",
      "SSO / Identity Providers",
      "REST APIs & Webhooks",
    ],
    deploymentAndSecurity: [
      "Role-based permissions with granular view and download controls",
      "Comprehensive audit logs of access, edits, and approvals",
      "Cloud or hybrid storage configuration options",
      "Onboarding, taxonomy design, and ongoing administrative support",
    ],
    faqs: [
      {
        question: "Can we migrate existing contracts from shared drives?",
        answer:
          "Yes. During onboarding, our team helps structure folders, metadata tags, and bulk imports from legacy repositories.",
      },
      {
        question: "Does DocuSecure support electronic signatures?",
        answer:
          "Yes. It integrates with standard e-signature tools so signed agreements automatically return to the controlled record.",
      },
      {
        question: "How are contract renewals tracked?",
        answer:
          "Each agreement can carry expiry and notice-period dates that trigger advance notifications to assigned owners.",
      },
    ],
    relatedSlugs: ["boardintel", "secure360", "flowai"],
  },

  // ── AI & Intelligence ─────────────────────────────────────────────────────
  {
    slug: "flowai",
    name: "FlowAI",
    category: "AI & Intelligence",
    tagline: "Intelligent workflow automation and enterprise integrations",
    shortDescription:
      "Stop letting routine approvals and paperwork stall in inboxes. Automate multi-step requests, document intake, and system handoffs so work keeps moving while you keep full control.",
    menuDescription: "Workflows, approvals & AI routing",
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Operations team collaborating to streamline automated enterprise workflows",
    iconName: "workflow",
    deliveryModel: "Proprietary Platform",
    businessProblem: {
      title: "Manual handoffs stalling business execution",
      summary:
        "Teams lose productive hours re-keying data between apps, chasing approvals, and sorting incoming documents manually.",
      painPoints: [
        "Critical requests stuck waiting in individual inboxes",
        "Duplicate manual entry across CRM, ERP, and spreadsheets",
        "Lack of visibility into workflow bottlenecks and turnaround times",
      ],
    },
    valueDelivered: {
      title: "Reliable, end-to-end automated operations",
      summary:
        "Replace fragile manual routines with transparent, rule-based and AI-assisted workflows connecting your core tools.",
      benefits: [
        "Route approvals and exceptions automatically with clear escalation",
        "Extract structured fields from incoming forms and documents",
        "Monitor workflow runs, errors, and cycle times in real time",
      ],
    },
    capabilities: [
      {
        title: "Visual Workflow Orchestration",
        desc: "Design multi-step operational processes with branching rules and escalations.",
      },
      {
        title: "AI Document Processing",
        desc: "Classify and extract key data from invoices, forms, and service requests.",
      },
      {
        title: "Approval Management",
        desc: "Deliver one-click email or portal approvals with full decision audit trails.",
      },
      {
        title: "Enterprise Integrations",
        desc: "Connect ERP, CRM, HR, email, and database systems via structured connectors.",
      },
      {
        title: "Human-in-the-Loop Reviews",
        desc: "Flag low-confidence items automatically for quick team verification.",
      },
      {
        title: "Run Monitoring & Alerts",
        desc: "Track throughput, failures, and SLA status from an operations console.",
      },
    ],
    useCases: [
      {
        industry: "Finance & Procurement",
        title: "Invoice & Expense Routing",
        desc: "Capture incoming invoices, validate fields, and route approvals automatically.",
      },
      {
        industry: "Operations",
        title: "Cross-System Onboarding",
        desc: "Trigger account setup, documents, and notifications when a deal or hire closes.",
      },
      {
        industry: "Customer Service",
        title: "Request Triage & Escalation",
        desc: "Classify inbound inquiries and assign them to the right team immediately.",
      },
    ],
    integrations: [
      "ERP & Accounting Platforms",
      "CRM & Ticketing Systems",
      "Microsoft 365 & Google Workspace",
      "Slack, Teams & WhatsApp Connectors",
      "SQL Databases & REST APIs",
      "SSO / Identity Providers",
    ],
    deploymentAndSecurity: [
      "Role-based access controls for builders, approvers, and admins",
      "Execution audit trails showing every action and approval",
      "Cloud or hybrid deployment to align with internal IT standards",
      "Phased discovery, implementation, monitoring, and support",
    ],
    faqs: [
      {
        question: "Do we need to replace our existing software to use FlowAI?",
        answer:
          "No. FlowAI connects directly to the tools your teams already use, bridging gaps and eliminating manual copy-pasting.",
      },
      {
        question: "How do you keep AI-processed steps accurate?",
        answer:
          "Workflows include configurable validation rules and human-in-the-loop checkpoints for exceptions or sensitive approvals.",
      },
      {
        question: "How fast can we launch an initial workflow?",
        answer:
          "We start with a focused discovery sprint to prioritize one or two high-impact processes before expanding across departments.",
      },
    ],
    relatedSlugs: ["dataiq", "businessos", "engageai"],
  },
  {
    slug: "dataiq",
    name: "DataIQ",
    category: "AI & Intelligence",
    tagline: "Enterprise data integration, dashboards, and analytics",
    shortDescription:
      "End Monday-morning spreadsheet fire drills. Pull your sales, finance, and operations feeds into one live executive view so every leader works off the same trusted numbers.",
    menuDescription: "BI dashboards & predictive insights",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Business intelligence charts and enterprise analytics dashboards on screen",
    iconName: "bar-chart",
    deliveryModel: "Proprietary Platform",
    businessProblem: {
      title: "Fragmented reporting and delayed visibility",
      summary:
        "Leaders wait days or weeks for stitched spreadsheets that rarely agree across finance, sales, and operations.",
      painPoints: [
        "Conflicting KPI definitions across department reports",
        "Hours spent manually cleaning and combining CSV exports",
        "Decisions made on backward-looking static summaries",
      ],
    },
    valueDelivered: {
      title: "One trusted source of operational intelligence",
      summary:
        "Bring key systems together into consistent, role-ready dashboards and forward-looking trend views.",
      benefits: [
        "Automate data pipelines from core business applications",
        "Equip executives and managers with tailored live KPI views",
        "Spot operational risks, demand shifts, and variances earlier",
      ],
    },
    capabilities: [
      {
        title: "Data Integration Pipelines",
        desc: "Consolidate feeds from ERP, CRM, fleet, finance, and operational databases.",
      },
      {
        title: "Executive Dashboards",
        desc: "Deliver clean visual scorecards structured by role, branch, or business unit.",
      },
      {
        title: "Standardized KPI Layer",
        desc: "Define metrics once so finance and operations report from matching numbers.",
      },
      {
        title: "Predictive Insights",
        desc: "Highlight anomalies, trend shifts, and forecast scenarios from historical data.",
      },
      {
        title: "Scheduled Reporting",
        desc: "Distribute automated weekly and monthly briefing packs to stakeholders.",
      },
      {
        title: "Drill-Down Exploration",
        desc: "Move smoothly from high-level summaries to underlying operational records.",
      },
    ],
    useCases: [
      {
        industry: "Executive Leadership",
        title: "Unified Performance Reviews",
        desc: "Track revenue, cost, service levels, and project progress in one view.",
      },
      {
        industry: "Logistics & Retail",
        title: "Demand & Utilization Tracking",
        desc: "Analyze stock turnover, route performance, and branch profitability.",
      },
      {
        industry: "Financial Services",
        title: "Portfolio & Risk Monitoring",
        desc: "Surface exposure trends and operational exceptions promptly.",
      },
    ],
    integrations: [
      "ERP, CRM & HR Databases",
      "Cloud Data Warehouses",
      "Excel & CSV Ingestion Pipelines",
      "Macklemore Product Suite",
      "REST APIs & Webhooks",
    ],
    deploymentAndSecurity: [
      "Row-level and role-based access restricting sensitive metrics",
      "Query and report access logging for governance visibility",
      "Cloud or hybrid architecture options",
      "KPI workshop, dashboard build, training, and managed support",
    ],
    faqs: [
      {
        question: "Can DataIQ pull data from spreadsheets as well as databases?",
        answer:
          "Yes. DataIQ combines structured system connectors with validated spreadsheet feeds while teams transition to live sources.",
      },
      {
        question: "Can different teams see only their own metrics?",
        answer:
          "Yes. Access controls ensure regional, branch, or department leads view only the data scoped to their role.",
      },
      {
        question: "Do you help define the right KPIs?",
        answer:
          "Yes. Every engagement starts with a discovery session to align dashboards directly with leadership decision priorities.",
      },
    ],
    relatedSlugs: ["flowai", "boardintel", "salesiq"],
  },
  {
    slug: "engageai",
    name: "EngageAI",
    category: "AI & Intelligence",
    tagline: "Omnichannel customer support with human escalation",
    shortDescription:
      "Answer customer questions in seconds—day or night—across web chat, WhatsApp, and phone, while handing complex or sensitive conversations smoothly straight to your human team.",
    menuDescription: "Chat, WhatsApp & voice support",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Customer operations specialist assisting clients through digital support channels",
    iconName: "message-square",
    deliveryModel: "Proprietary Platform",
    businessProblem: {
      title: "Overwhelmed support teams and slow response times",
      summary:
        "Customer inquiries arrive across chat, WhatsApp, email, and phone—fragmenting context and inflating wait times.",
      painPoints: [
        "Agents repeating the same routine answers all day",
        "Conversations split across channels with no shared history",
        "Delayed responses after hours costing customer trust",
      ],
    },
    valueDelivered: {
      title: "Responsive, consistent omnichannel customer care",
      summary:
        "Handle routine questions instantly and escalate complex requests with full context to the right specialist.",
      benefits: [
        "Unify chat, WhatsApp, email, and voice in one agent inbox",
        "Automate grounded answers from your approved knowledge base",
        "Escalate smoothly to human agents with summarized transcripts",
      ],
    },
    capabilities: [
      {
        title: "Omnichannel Inbox",
        desc: "Manage web chat, WhatsApp, email, and voice interactions from one queue.",
      },
      {
        title: "Grounded AI Responses",
        desc: "Answer common questions accurately using your approved policies and FAQs.",
      },
      {
        title: "Smart Human Escalation",
        desc: "Transfer nuanced or high-priority conversations with full context preserved.",
      },
      {
        title: "Ticket Routing & SLAs",
        desc: "Assign inquiries by topic, language, or priority with response tracking.",
      },
      {
        title: "Agent Assist Summaries",
        desc: "Draft replies and summarize long threads to speed resolution.",
      },
      {
        title: "Support Analytics",
        desc: "Track volume trends, common topics, response times, and resolution rates.",
      },
    ],
    useCases: [
      {
        industry: "Retail & E-Commerce",
        title: "Order & Inquiry Support",
        desc: "Respond immediately to shipping, returns, and product questions across channels.",
      },
      {
        industry: "Financial Services",
        title: "Guided Client Assistance",
        desc: "Triage account questions and route sensitive requests straight to advisors.",
      },
      {
        industry: "Healthcare & Education",
        title: "Scheduling & Info Desks",
        desc: "Help patients or students find answers and coordinate appointments faster.",
      },
    ],
    integrations: [
      "WhatsApp Business API",
      "CRM & Ticketing Platforms",
      "Websites & Portals (Web360)",
      "Telephony & Voice Systems",
      "Knowledge Bases & REST APIs",
    ],
    deploymentAndSecurity: [
      "Role-based agent and supervisor workspace permissions",
      "Conversation logging and configurable retention settings",
      "Clear guardrails keeping AI answers aligned to approved content",
      "Setup, knowledge tuning, agent training, and ongoing support",
    ],
    faqs: [
      {
        question: "What happens when the AI cannot answer a question?",
        answer:
          "EngageAI hands the conversation directly to a human agent along with the full history and a concise summary so customers never repeat themselves.",
      },
      {
        question: "Which channels can we start with?",
        answer:
          "Most teams begin with web chat and WhatsApp or email, then add voice and additional channels as workflows mature.",
      },
      {
        question: "Can we control what information the assistant uses?",
        answer:
          "Yes. Responses draw only from the approved knowledge base, FAQs, and policies managed by your team.",
      },
    ],
    relatedSlugs: ["salesiq", "web360", "flowai"],
  },
  {
    slug: "salesiq",
    name: "SalesIQ",
    category: "AI & Intelligence",
    tagline: "Structured CRM, lead qualification, and forecasting",
    shortDescription:
      "Stop letting warm leads go cold in personal inboxes. Capture, qualify, follow up, and forecast every opportunity in one pipeline so your sales team focuses on closing.",
    menuDescription: "CRM, pipeline & forecasting",
    image:
      "https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Sales leadership team reviewing pipeline strategy and deal forecasts",
    iconName: "trending-up",
    deliveryModel: "Proprietary Platform",
    businessProblem: {
      title: "Leaky pipelines and guesswork forecasting",
      summary:
        "When leads live in scattered sheets and personal notes, follow-ups slip and leadership lacks dependable forecasts.",
      painPoints: [
        "Slow follow-up on inbound leads and inconsistent qualification",
        "Deal stages updated inconsistently across sales reps",
        "Limited visibility into conversion bottlenecks by channel",
      ],
    },
    valueDelivered: {
      title: "Predictable, disciplined commercial execution",
      summary:
        "Give sales teams a clean workspace to prioritize leads, run timely outreach, and track revenue progress.",
      benefits: [
        "Capture and qualify inbound leads automatically from web forms",
        "Keep every deal stage, activity, and next step visible",
        "Generate clearer pipeline summaries and forecast reviews",
      ],
    },
    capabilities: [
      {
        title: "Lead Capture & Qualification",
        desc: "Ingest leads from web, email, and campaigns with structured scoring rules.",
      },
      {
        title: "Visual Deal Pipeline",
        desc: "Track opportunities across customizable stages with required checkpoints.",
      },
      {
        title: "Outreach Sequencing",
        desc: "Coordinate timely follow-up emails, call reminders, and task queues.",
      },
      {
        title: "Account & Contact History",
        desc: "Keep calls, notes, quotes, and emails attached to every customer record.",
      },
      {
        title: "Forecasting & Reports",
        desc: "Monitor stage conversion, rep activity, and expected close timelines.",
      },
      {
        title: "Attribution Tracking",
        desc: "Connect campaigns and referral sources directly to pipeline outcomes.",
      },
    ],
    useCases: [
      {
        industry: "B2B Enterprises",
        title: "Consultative Deal Tracking",
        desc: "Manage multi-stakeholder opportunities across long sales cycles.",
      },
      {
        industry: "Professional Services",
        title: "Proposal & Retainer Pipeline",
        desc: "Standardize qualification, discovery calls, and renewal follow-ups.",
      },
      {
        industry: "Digital Commerce",
        title: "Inbound Lead Conversion",
        desc: "Connect Web360 inquiry forms directly to assigned sales owners.",
      },
    ],
    integrations: [
      "Web360 & Marketing Forms",
      "Microsoft 365 & Google Email",
      "Calendar Scheduling Tools",
      "EngageAI Support Handoff",
      "Accounting & Invoicing Systems",
      "REST APIs & Webhooks",
    ],
    deploymentAndSecurity: [
      "Territory and role-based record visibility controls",
      "Audit history covering deal changes and exports",
      "Cloud deployment with structured onboarding",
      "Pipeline design, data import, rep training, and support",
    ],
    faqs: [
      {
        question: "Can we migrate existing contacts from spreadsheets or another CRM?",
        answer:
          "Yes. Our onboarding team maps, cleans, and imports existing accounts, contacts, and open opportunities.",
      },
      {
        question: "Does SalesIQ connect to our website forms?",
        answer:
          "Yes. Forms from Web360 or external sites feed directly into SalesIQ with source attribution and instant owner assignment.",
      },
      {
        question: "Can we customize pipeline stages for different teams?",
        answer:
          "Yes. Organizations can maintain separate pipelines for new business, partnerships, renewals, or product lines.",
      },
    ],
    relatedSlugs: ["web360", "engageai", "dataiq"],
  },

  // ── Industry & Infrastructure ─────────────────────────────────────────────
  {
    slug: "fleetiq",
    name: "FleetIQ",
    category: "Industry & Infrastructure",
    tagline: "Connected fleet tracking, safety, and asset analytics",
    shortDescription:
      "Know where every vehicle is, how safely it's driven, and when it's due for service—before breakdowns, wasted fuel, or unsafe habits eat into your margins.",
    menuDescription: "Telematics, safety & maintenance",
    image:
      "https://images.unsplash.com/photo-1591419478162-a4dd21b7ec0a?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Commercial logistics truck fleet operating along a highway corridor",
    iconName: "truck",
    deliveryModel: "Proprietary Platform",
    businessProblem: {
      title: "Unseen downtime, fuel waste, and safety blind spots",
      summary:
        "Operating commercial vehicles without live tracking and maintenance discipline drives avoidable costs and risk.",
      painPoints: [
        "Limited real-time visibility into vehicle location and route adherence",
        "Reactive repairs causing unexpected downtime and delivery delays",
        "Fragmented incident records hindering driver coaching and safety",
      ],
    },
    valueDelivered: {
      title: "Safer, more reliable fleet operations",
      summary:
        "Combine tracking, safety video integrations, and maintenance planning into a single command center.",
      benefits: [
        "Track routes, idle time, and active fleet utilization live",
        "Schedule preventive servicing before breakdowns disrupt dispatch",
        "Review safety events and coaching notes with clear accountability",
      ],
    },
    capabilities: [
      {
        title: "Live Fleet Tracking",
        desc: "Monitor vehicle locations, trip histories, geofences, and route progress.",
      },
      {
        title: "AI Dashcam Integration",
        desc: "Receive flagged road and cabin events for structured incident review.",
      },
      {
        title: "Driver Safety Workflows",
        desc: "Track safety indicators, incident logs, and coaching follow-ups.",
      },
      {
        title: "Preventive Maintenance",
        desc: "Automate service reminders, inspection checklists, and repair tracking.",
      },
      {
        title: "Fuel & Cost Monitoring",
        desc: "Spot unusual fuel consumption, idling patterns, and asset cost trends.",
      },
      {
        title: "Asset Analytics",
        desc: "Evaluate fleet utilization, downtime causes, and replacement readiness.",
      },
    ],
    useCases: [
      {
        industry: "Logistics & Freight",
        title: "Corridor & Delivery Oversight",
        desc: "Track commercial hauls, arrival windows, and driver safety across routes.",
      },
      {
        industry: "Construction & Energy",
        title: "Field Service Vehicles",
        desc: "Manage utility trucks, site equipment transfers, and service intervals.",
      },
      {
        industry: "Distribution",
        title: "Regional Dispatch Optimization",
        desc: "Reduce idle time and keep maintenance aligned with peak delivery days.",
      },
    ],
    integrations: [
      "GPS Telematics & OBD Hardware",
      "AI Dashcam Providers",
      "Fuel Card & Expense Feeds",
      "BusinessOS Procurement & Maintenance",
      "DataIQ Analytics Dashboards",
      "REST APIs & Webhooks",
    ],
    deploymentAndSecurity: [
      "Role-based access for dispatchers, safety leads, and executives",
      "Audit logs on trip records, inspections, and incident reviews",
      "Hardware integration planning aligned to your existing fleet mix",
      "Driver/dispatcher training, onboarding, and ongoing support",
    ],
    faqs: [
      {
        question: "Can FleetIQ work with existing GPS or dashcam hardware?",
        answer:
          "Yes. During discovery, we assess your current telematics and camera devices to plan supported integrations or phased upgrades.",
      },
      {
        question: "Does FleetIQ support preventive maintenance schedules?",
        answer:
          "Yes. Service schedules can trigger automatically by mileage, engine hours, or calendar intervals.",
      },
      {
        question: "Can managers monitor multiple depots separately?",
        answer:
          "Yes. Fleets can be grouped by region, depot, vehicle class, or business unit with tailored reporting.",
      },
    ],
    relatedSlugs: ["construct360", "dataiq", "businessos"],
  },
  {
    slug: "construct360",
    name: "Construct360",
    category: "Industry & Infrastructure",
    tagline: "End-to-end construction project and site management",
    shortDescription:
      "Keep every site on schedule and inside budget. Connect daily field reports, material requests, and subcontractor approvals straight to head office before overruns happen.",
    menuDescription: "Schedules, budgets & site control",
    image:
      "https://images.unsplash.com/photo-1587582423116-ec07293f0395?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Construction engineer wearing a hard hat inspecting an active building site",
    iconName: "hard-hat",
    deliveryModel: "Proprietary Platform",
    businessProblem: {
      title: "Budget drift and disconnected site-to-office updates",
      summary:
        "When schedules, site logs, and procurement sit in separate folders, cost overruns and delays surface too late.",
      painPoints: [
        "Daily site reports delayed or inconsistent across project teams",
        "Change orders and procurement disconnected from live budgets",
        "Subcontractor deliverables and documentation hard to track",
      ],
    },
    valueDelivered: {
      title: "Clear visibility from site floor to executive desk",
      summary:
        "Connect field teams, quantity surveyors, and project directors around live schedules, costs, and site progress.",
      benefits: [
        "Track tasks, milestones, and critical-path dependencies cleanly",
        "Keep budgets, POs, and change orders aligned in real time",
        "Standardize daily logs, inspections, and contractor accountability",
      ],
    },
    capabilities: [
      {
        title: "Project Scheduling",
        desc: "Plan phases, milestones, site tasks, and progress updates visually.",
      },
      {
        title: "Budget & Cost Control",
        desc: "Monitor committed spend, actuals, variations, and forecast variance.",
      },
      {
        title: "Material Procurement",
        desc: "Raise site requisitions, compare vendor quotes, and track deliveries.",
      },
      {
        title: "Daily Site Reports",
        desc: "Log labor counts, weather, progress photos, and blockers from the field.",
      },
      {
        title: "Contractor Management",
        desc: "Track subcontractor scopes, certificates, milestones, and approvals.",
      },
      {
        title: "Drawing & RFI Control",
        desc: "Keep current site drawings, queries, and sign-offs organized.",
      },
    ],
    useCases: [
      {
        industry: "Commercial Construction",
        title: "Multi-Site Portfolio Tracking",
        desc: "Compare schedule progress, budget variance, and open blockers across active builds.",
      },
      {
        industry: "Infrastructure & Energy",
        title: "Contractor & Material Oversight",
        desc: "Coordinate field crews, vendor deliveries, and milestone approvals cleanly.",
      },
      {
        industry: "Real Estate Development",
        title: "Owner & Consultant Reporting",
        desc: "Share structured progress updates and cost summaries with stakeholders.",
      },
    ],
    integrations: [
      "Accounting & ERP Platforms",
      "DocuSecure Contract Vault",
      "BusinessOS Procurement",
      "FleetIQ Equipment & Transport",
      "REST APIs & Webhooks",
    ],
    deploymentAndSecurity: [
      "Role-based access separating owners, managers, and subcontractors",
      "Timestamped audit trails on approvals, change orders, and logs",
      "Web and mobile-responsive field access options",
      "Project onboarding, site team training, and ongoing support",
    ],
    faqs: [
      {
        question: "Can field engineers submit daily reports from mobile devices?",
        answer:
          "Yes. Site teams can log progress notes, quantities, and site photos directly from tablets or phones.",
      },
      {
        question: "Can we restrict what subcontractors see?",
        answer:
          "Yes. External contractors only view the specific tasks, drawings, and submissions assigned to their scope.",
      },
      {
        question: "Does Construct360 manage multiple active projects?",
        answer:
          "Yes. Manage single flagship builds or portfolios of concurrent projects with rolled-up executive views.",
      },
    ],
    relatedSlugs: ["fleetiq", "businessos", "docusecure"],
  },
  {
    slug: "secure360",
    name: "Secure360",
    category: "Industry & Infrastructure",
    tagline: "Identity, endpoint protection, monitoring, and recovery",
    shortDescription:
      "Protect your staff, laptops, cloud accounts, and critical backups with partner-backed monitoring and clear recovery plans—so a single click doesn't halt your business.",
    menuDescription: "Identity, endpoints & monitoring",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Enterprise data center infrastructure supporting managed security operations",
    iconName: "lock",
    deliveryModel: "Partner-Backed Security Suite",
    businessProblem: {
      title: "Growing cyber exposure across distributed teams",
      summary:
        "Cloud apps, remote laptops, and unmanaged credentials expand your attack surface faster than lean IT teams can monitor.",
      painPoints: [
        "Inconsistent access controls and multi-factor enforcement",
        "Endpoints lacking centralized visibility and patch hygiene",
        "No tested backup and recovery playbook for critical disruptions",
      ],
    },
    valueDelivered: {
      title: "Layered enterprise protection, practically managed",
      summary:
        "Combine qualified security technologies with disciplined implementation, monitoring, and recovery readiness.",
      benefits: [
        "Standardize identity, SSO, and least-privilege access across apps",
        "Protect company endpoints and surface suspicious activity early",
        "Establish structured backup, retention, and recovery routines",
      ],
    },
    capabilities: [
      {
        title: "Identity & Access Governance",
        desc: "Implement SSO, MFA, role-based access, and streamlined offboarding.",
      },
      {
        title: "Endpoint Protection",
        desc: "Deploy centralized device security, policy hardening, and health checks.",
      },
      {
        title: "Security Monitoring",
        desc: "Aggregate alerts and operational logs to identify anomalies faster.",
      },
      {
        title: "Data Protection Controls",
        desc: "Apply sharing safeguards, classification policies, and access reviews.",
      },
      {
        title: "Backup & Recovery",
        desc: "Design resilient backup routines and documented restoration testing.",
      },
      {
        title: "Security Advisory & Enablement",
        desc: "Equip staff with practical security awareness and incident playbooks.",
      },
    ],
    useCases: [
      {
        industry: "Financial Services",
        title: "Access & Endpoint Hardening",
        desc: "Tighten identity controls and monitoring across sensitive workstations.",
      },
      {
        industry: "Healthcare",
        title: "Data Stewardship & Recovery",
        desc: "Protect clinical and administrative records with structured backup planning.",
      },
      {
        industry: "Growing Enterprises",
        title: "Managed Security Baseline",
        desc: "Build a cohesive defense foundation without staffing a large internal SOC.",
      },
    ],
    integrations: [
      "Microsoft 365 & Azure AD / Entra ID",
      "Google Workspace",
      "Cloud Infrastructure Providers",
      "Endpoint & Backup Partner Platforms",
      "Identity & Logging Connectors",
    ],
    deploymentAndSecurity: [
      "Delivered alongside qualified technology partners",
      "Scoped security baseline assessment before deployment",
      "Documented access controls and incident escalation workflows",
      "Ongoing monitoring reviews, updates, and managed support",
    ],
    faqs: [
      {
        question: "How is Secure360 delivered?",
        answer:
          "Secure360 combines Macklemore advisory, configuration, and managed support with qualified enterprise security technology partners.",
      },
      {
        question: "Can Secure360 work alongside our internal IT team?",
        answer:
          "Yes. We collaborate directly with internal IT to fill specialized gaps in identity, monitoring, and backup management.",
      },
      {
        question: "Do you provide compliance or security guarantees?",
        answer:
          "We implement documented controls and partner technologies aligned to your operational requirements, while formal certifications and audits remain scoped per engagement.",
      },
    ],
    relatedSlugs: ["docusecure", "boardintel", "flowai"],
  },
  {
    slug: "web360",
    name: "Web360",
    category: "Industry & Infrastructure",
    tagline: "Integrated websites, CMS, CRM, booking, and commerce",
    shortDescription:
      "Turn your website into a working growth engine. Update pages without waiting on developers while routing every inquiry, booking, and order straight into your sales and operations.",
    menuDescription: "Websites, CMS, booking & commerce",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Digital commerce and customer interaction workflow in a modern business",
    iconName: "globe",
    deliveryModel: "Proprietary Platform",
    businessProblem: {
      title: "Brochure websites disconnected from revenue",
      summary:
        "Static websites paired with disconnected forms, booking tools, and spreadsheets quietly leak qualified inquiries.",
      painPoints: [
        "Slow content updates requiring developer tickets for basic edits",
        "Website leads sitting unread instead of entering CRM pipelines",
        "Fragmented booking, payment, and analytics tools",
      ],
    },
    valueDelivered: {
      title: "A connected digital storefront built to convert",
      summary:
        "Unify brand presence, content publishing, customer capture, and transaction flows inside one manageable platform.",
      benefits: [
        "Publish product, service, and insight pages quickly via CMS",
        "Route every lead, booking, and order straight into operations",
        "Measure real campaign attribution and conversion performance",
      ],
    },
    capabilities: [
      {
        title: "Modern Web & CMS",
        desc: "Responsive, accessible page templates managed by your marketing team.",
      },
      {
        title: "Integrated Lead Capture",
        desc: "Smart inquiry and demo forms with attribution and instant routing.",
      },
      {
        title: "Booking & Scheduling",
        desc: "Accept consultation, service, or appointment bookings online cleanly.",
      },
      {
        title: "Digital Commerce",
        desc: "Support product catalogs, checkout flows, and order notifications.",
      },
      {
        title: "Built-in CRM Sync",
        desc: "Pass visitor inquiries and customer activity straight into SalesIQ.",
      },
      {
        title: "Conversion Analytics",
        desc: "Track page journeys, form completions, and channel performance.",
      },
    ],
    useCases: [
      {
        industry: "Retail & E-Commerce",
        title: "Unified Catalog & Checkout",
        desc: "Pair editorial brand pages with smooth online ordering and customer capture.",
      },
      {
        industry: "Professional Services",
        title: "Lead & Consultation Engine",
        desc: "Turn site traffic into qualified demo requests and booked discovery calls.",
      },
      {
        industry: "Education & Healthcare",
        title: "Enrollment & Appointment Portals",
        desc: "Streamline inquiries, registrations, and program discovery online.",
      },
    ],
    integrations: [
      "SalesIQ & External CRMs",
      "EngageAI Live Chat & WhatsApp",
      "Payment Gateways",
      "Analytics & Tag Managers",
      "Email Marketing Platforms",
      "REST APIs & Webhooks",
    ],
    deploymentAndSecurity: [
      "HTTPS, accessible responsive templates, and SEO-ready metadata",
      "Role-based CMS publishing permissions for editors and admins",
      "Spam protection and consent-ready form handling",
      "Launch support, editor training, and ongoing maintenance",
    ],
    faqs: [
      {
        question: "Can our team update text and pages without coding?",
        answer:
          "Yes. Web360 includes a structured CMS with role-based permissions so marketing teams can publish updates safely.",
      },
      {
        question: "Can Web360 connect to our existing payment or CRM tools?",
        answer:
          "Yes. It connects natively to SalesIQ and EngageAI and integrates with common third-party CRMs and payment gateways.",
      },
      {
        question: "Do you handle migration from our current website?",
        answer:
          "Yes. We audit existing content, preserve SEO value with redirects, and manage responsive QA before launch.",
      },
    ],
    relatedSlugs: ["salesiq", "engageai", "dataiq"],
  },
];

const PRODUCT_METADATA: Record<
  string,
  Pick<
    Product,
    | "illustration"
    | "illustrationAlt"
    | "availabilityStatus"
    | "targetBuyers"
    | "relatedSolutions"
    | "relatedIndustries"
  >
> = {
  boardintel: {
    illustration: "/illustrations/boardintel.svg",
    illustrationAlt:
      "Concept illustration representing executive board presentations and governance oversight",
    availabilityStatus: "live",
    targetBuyers: ["Board Chairs", "Company Secretaries", "CEOs & General Counsel"],
    relatedSolutions: [
      { slug: "advisory-implementation", label: "Advisory & Implementation" },
      { slug: "security", label: "Cybersecurity & Privacy" },
    ],
    relatedIndustries: [
      { slug: "financial-services", label: "Financial Services" },
      { slug: "government", label: "Government" },
      { slug: "healthcare", label: "Healthcare" },
    ],
  },
  people360: {
    illustration: "/illustrations/people360.svg",
    illustrationAlt:
      "Concept illustration representing recruitment, onboarding, and workforce coordination",
    availabilityStatus: "live",
    targetBuyers: ["HR Directors", "People Operations", "COOs"],
    relatedSolutions: [
      { slug: "digital-transformation", label: "Digital Transformation" },
      { slug: "automation", label: "AI & Automation" },
    ],
    relatedIndustries: [
      { slug: "healthcare", label: "Healthcare" },
      { slug: "education", label: "Education" },
      { slug: "professional-services", label: "Professional Services" },
    ],
  },
  businessos: {
    illustration: "/illustrations/businessos.svg",
    illustrationAlt:
      "Concept illustration representing integrated operational dashboards and procurement control",
    availabilityStatus: "live",
    targetBuyers: ["Operations Directors", "Finance Leads", "Managing Directors"],
    relatedSolutions: [
      { slug: "systems-integration", label: "Systems Integration" },
      { slug: "digital-transformation", label: "Digital Transformation" },
    ],
    relatedIndustries: [
      { slug: "manufacturing", label: "Manufacturing" },
      { slug: "retail", label: "Retail" },
      { slug: "construction", label: "Construction" },
    ],
  },
  docusecure: {
    illustration: "/illustrations/docusecure.svg",
    illustrationAlt:
      "Concept illustration representing controlled contracts, approvals, and electronic signatures",
    availabilityStatus: "live",
    targetBuyers: ["Legal & Compliance", "Procurement Teams", "Company Secretaries"],
    relatedSolutions: [
      { slug: "security", label: "Cybersecurity & Privacy" },
      { slug: "automation", label: "AI & Automation" },
    ],
    relatedIndustries: [
      { slug: "financial-services", label: "Financial Services" },
      { slug: "professional-services", label: "Professional Services" },
      { slug: "government", label: "Government" },
    ],
  },
  flowai: {
    illustration: "/illustrations/flowai.svg",
    illustrationAlt:
      "Concept illustration representing connected AI workflow automation and multi-system approvals",
    availabilityStatus: "live",
    targetBuyers: ["COOs", "IT Directors", "Process Excellence Leads"],
    relatedSolutions: [
      { slug: "automation", label: "AI & Automation" },
      { slug: "systems-integration", label: "Systems Integration" },
    ],
    relatedIndustries: [
      { slug: "financial-services", label: "Financial Services" },
      { slug: "manufacturing", label: "Manufacturing" },
      { slug: "professional-services", label: "Professional Services" },
    ],
  },
  dataiq: {
    illustration: "/illustrations/dataiq.svg",
    illustrationAlt:
      "Concept illustration representing unified data reporting, analytics, and executive dashboards",
    availabilityStatus: "live",
    targetBuyers: ["CFOs", "Data & Analytics Leads", "Executive Leadership"],
    relatedSolutions: [
      { slug: "data-intelligence", label: "Data Intelligence" },
      { slug: "systems-integration", label: "Systems Integration" },
    ],
    relatedIndustries: [
      { slug: "financial-services", label: "Financial Services" },
      { slug: "retail", label: "Retail" },
      { slug: "energy", label: "Energy" },
    ],
  },
  engageai: {
    illustration: "/illustrations/engageai.svg",
    illustrationAlt:
      "Concept illustration representing omnichannel customer support and live escalation",
    availabilityStatus: "live",
    targetBuyers: ["Heads of Customer Experience", "Support Managers", "Commercial Leads"],
    relatedSolutions: [
      { slug: "automation", label: "AI & Automation" },
      { slug: "digital-transformation", label: "Digital Transformation" },
    ],
    relatedIndustries: [
      { slug: "retail", label: "Retail" },
      { slug: "healthcare", label: "Healthcare" },
      { slug: "education", label: "Education" },
    ],
  },
  salesiq: {
    illustration: "/illustrations/salesiq.svg",
    illustrationAlt:
      "Concept illustration representing revenue pipeline analytics and lead qualification",
    availabilityStatus: "live",
    targetBuyers: ["Sales Directors", "Commercial VPs", "Business Development Teams"],
    relatedSolutions: [
      { slug: "digital-transformation", label: "Digital Transformation" },
      { slug: "data-intelligence", label: "Data Intelligence" },
    ],
    relatedIndustries: [
      { slug: "professional-services", label: "Professional Services" },
      { slug: "retail", label: "Retail" },
      { slug: "financial-services", label: "Financial Services" },
    ],
  },
  fleetiq: {
    illustration: "/illustrations/fleetiq.svg",
    illustrationAlt:
      "Concept illustration representing fleet dispatch, logistics tracking, and asset analytics",
    availabilityStatus: "live",
    targetBuyers: ["Fleet Managers", "Logistics Directors", "HSE Leads"],
    relatedSolutions: [
      { slug: "managed-technology", label: "Managed Technology" },
      { slug: "data-intelligence", label: "Data Intelligence" },
    ],
    relatedIndustries: [
      { slug: "logistics", label: "Logistics" },
      { slug: "construction", label: "Construction" },
      { slug: "energy", label: "Energy" },
    ],
  },
  construct360: {
    illustration: "/illustrations/construct360.svg",
    illustrationAlt:
      "Concept illustration representing construction site coordination, budgets, and scheduling",
    availabilityStatus: "live",
    targetBuyers: ["Project Directors", "Quantity Surveyors", "Site Operations Leads"],
    relatedSolutions: [
      { slug: "advisory-implementation", label: "Advisory & Implementation" },
      { slug: "systems-integration", label: "Systems Integration" },
    ],
    relatedIndustries: [
      { slug: "construction", label: "Construction" },
      { slug: "energy", label: "Energy" },
      { slug: "government", label: "Government" },
    ],
  },
  secure360: {
    illustration: "/illustrations/secure360.svg",
    illustrationAlt:
      "Concept illustration representing secure server infrastructure, identity, and endpoint defense",
    availabilityStatus: "partner",
    targetBuyers: ["CISOs", "IT Infrastructure Heads", "Risk & Compliance Officers"],
    relatedSolutions: [
      { slug: "security", label: "Cybersecurity & Privacy" },
      { slug: "cloud-infrastructure", label: "Cloud & IT Infrastructure" },
      { slug: "managed-technology", label: "Managed Technology" },
    ],
    relatedIndustries: [
      { slug: "financial-services", label: "Financial Services" },
      { slug: "healthcare", label: "Healthcare" },
      { slug: "government", label: "Government" },
    ],
  },
  web360: {
    illustration: "/illustrations/web360.svg",
    illustrationAlt:
      "Concept illustration representing integrated web storefronts, CMS, and lead conversion",
    availabilityStatus: "live",
    targetBuyers: ["Marketing Directors", "Digital Leads", "Growth & Commerce Teams"],
    relatedSolutions: [
      { slug: "digital-transformation", label: "Digital Transformation" },
      { slug: "cloud-infrastructure", label: "Cloud & IT Infrastructure" },
    ],
    relatedIndustries: [
      { slug: "retail", label: "Retail" },
      { slug: "education", label: "Education" },
      { slug: "professional-services", label: "Professional Services" },
    ],
  },
};

export const PRODUCTS: Product[] = RAW_PRODUCTS.map((product, index) => {
  const meta = PRODUCT_METADATA[product.slug];
  return {
    ...product,
    illustration: meta?.illustration ?? "/illustrations/performance.svg",
    illustrationAlt:
      meta?.illustrationAlt ?? `Concept illustration for ${product.name}`,
    availabilityStatus: meta?.availabilityStatus ?? "live",
    isFeatured: FEATURED_PRODUCT_SLUGS.includes(product.slug),
    sortOrder: index + 1,
    targetBuyers: meta?.targetBuyers ?? ["Operations Leads", "IT Leadership"],
    relatedSolutions: meta?.relatedSolutions ?? [],
    relatedIndustries: meta?.relatedIndustries ?? [],
  };
});

export function getProductBySlug(slug?: string): Product | undefined {
  if (!slug) return undefined;
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}
