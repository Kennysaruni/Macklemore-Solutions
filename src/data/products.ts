export type ProductCategory =
  | 'enterprise-management'
  | 'ai-intelligence'
  | 'industry-infrastructure';

export type ProductAvailability =
  | 'demo-ready'
  | 'partner-delivered'
  | 'early-access';

export interface ProductDefinition {
  slug: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  categoryLabel: string;
  featured: boolean;
  availability: ProductAvailability;
  deliveryModel:
    | 'Proprietary Platform'
    | 'Partner-Delivered Solution'
    | 'Configurable Enterprise Suite';
  ctaLabel: 'Schedule a Demo' | 'Request Information' | 'Join Waitlist';
  shortDescription: string;
  overview: string;
  problemStatement: string;
  problemPoints: string[];
  benefits: { title: string; description: string }[];
  capabilities: { title: string; description: string; items: string[] }[];
  conceptSteps: { step: string; title: string; detail: string }[];
  industries: string[];
  useCases: { role: string; scenario: string; outcome: string }[];
  integrations: string[];
  deploymentOptions: string[];
  securityCapabilities: string[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
  image: string;
  customLogoUrl?: string;
  screenshotUrl?: string;
  isHidden?: boolean;
}

export const PRODUCT_CATEGORIES: {
  id: ProductCategory;
  label: string;
  description: string;
}[] = [
  {
    id: 'enterprise-management',
    label: 'Enterprise Management',
    description:
      'Governance, workforce operations, core enterprise coordination, and controlled document lifecycles.',
  },
  {
    id: 'ai-intelligence',
    label: 'AI & Intelligence',
    description:
      'Workflow automation, unified business intelligence, omnichannel engagement, and commercial pipeline systems.',
  },
  {
    id: 'industry-infrastructure',
    label: 'Industry & Infrastructure',
    description:
      'Sector-specific platforms for fleet operations, construction delivery, security posture, and digital commerce.',
  },
];

export const PRODUCTS_CATALOG: ProductDefinition[] = [
  // =========================================================================
  // 1. BOARDINTEL (Featured)
  // =========================================================================
  {
    slug: 'boardintel',
    name: 'BoardIntel',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
    tagline: 'Structured, auditable governance for boards and executive committees.',
    category: 'enterprise-management',
    categoryLabel: 'Enterprise Management',
    featured: true,
    availability: 'demo-ready',
    deliveryModel: 'Proprietary Platform',
    ctaLabel: 'Schedule a Demo',
    shortDescription:
      'Secure board governance: agendas, documents, AI minutes, resolutions, access controls and action tracking.',
    overview:
      'BoardIntel centralizes board packs, committee agendas, formal resolutions, AI-assisted meeting minutes, and executive action tracking inside an access-controlled governance portal built for institutional oversight.',
    problemStatement:
      'Executive committees and corporate secretaries routinely distribute sensitive board packs across unencrypted email threads, fragmented shared drives, and manual spreadsheets—creating version confusion, slow resolution tracking, and unnecessary exposure of confidential strategic decisions.',
    problemPoints: [
      'Sensitive board documents scattered across personal inboxes and ad-hoc file links',
      'Time-consuming manual preparation of board packs and post-meeting minutes',
      'No centralized audit trail of director acknowledgments, votes, or open action items',
      'Difficulty enforcing granular permissions across committees and observers',
    ],
    benefits: [
      {
        title: 'Centralized Board Book Assembly',
        description:
          'Compile structured agendas, committee briefings, and supporting exhibits in a single version-controlled workspace.',
      },
      {
        title: 'Faster Post-Meeting Documentation',
        description:
          'Generate structured draft minutes and action item registers for company secretary review right after each session.',
      },
      {
        title: 'Clear Accountability & Follow-Through',
        description:
          'Assign resolutions and committee directives to named executives with clear due dates and status history.',
      },
      {
        title: 'Controlled Confidentiality',
        description:
          'Restrict board pack visibility by committee, role, and individual document sensitivity.',
      },
    ],
    capabilities: [
      {
        title: 'Agendas & Board Pack Distribution',
        description: 'Structured meeting preparation without attachment sprawl.',
        items: [
          'Drag-and-drop agenda builder with timed segments',
          'Unified board pack compilation with automatic indexing',
          'In-place document revisions without re-emailing files',
        ],
      },
      {
        title: 'AI Minutes & Resolution Tracking',
        description: 'Accurate governance records with human approval controls.',
        items: [
          'Structured meeting summary and draft minute generation',
          'Formal resolution logging and electronic vote capture',
          'Persistent action register across quarterly cycles',
        ],
      },
      {
        title: 'Granular Governance Controls',
        description: 'Built for multi-entity boards, regulators, and audit committees.',
        items: [
          'Committee-level permissions and recusal exclusions',
          'Detailed document access and download activity logs',
          'Archive search across historical board terms',
        ],
      },
    ],
    conceptSteps: [
      {
        step: '01',
        title: 'Agenda & Pack Assembly',
        detail: 'Secretariat uploads committee papers and sets role-based access rules.',
      },
      {
        step: '02',
        title: 'Secure Director Review',
        detail: 'Directors annotate briefings and review historical context in one portal.',
      },
      {
        step: '03',
        title: 'AI-Assisted Minutes & Votes',
        detail: 'Session discussions convert into structured draft minutes and logged resolutions.',
      },
      {
        step: '04',
        title: 'Action Tracking & Audit Log',
        detail: 'Approved commitments flow to owners with full governance traceability.',
      },
    ],
    industries: ['financial-services', 'healthcare', 'government', 'education', 'energy'],
    useCases: [
      {
        role: 'Company Secretary / Governance Lead',
        scenario: 'Coordinating quarterly board packs across finance, audit, and risk committees.',
        outcome: 'Replaces fragmented email attachments with a single audited distribution flow.',
      },
      {
        role: 'Board Chair & Non-Executive Directors',
        scenario: 'Reviewing confidential M&A or capital allocation briefings prior to meetings.',
        outcome: 'Immediate access to current packs, prior resolutions, and open action items.',
      },
    ],
    integrations: [
      'Microsoft 365 & Azure AD / Entra ID',
      'Google Workspace SSO',
      'DocuSecure e-Signature & Retention',
      'Enterprise Email & Calendar Systems',
    ],
    deploymentOptions: [
      'Managed Single-Tenant Cloud Deployment',
      'Dedicated Private VPC Hosting',
      'Enterprise SSO & Role-Based Provisioning',
    ],
    securityCapabilities: [
      'Role-based access control (RBAC) down to individual agenda items and attachments',
      'TLS encryption in transit and encrypted cloud database storage at rest',
      'Time-stamped audit logs for viewing, voting, and resolution approvals',
      'Private enterprise AI processing guarantees with zero training on board data',
    ],
    faqs: [
      {
        question: 'Can we restrict access to specific committees or conflicted directors?',
        answer:
          'Yes. Permissions are configurable per committee, meeting, and individual agenda item so conflicted or external observers only see authorized materials.',
      },
      {
        question: 'Is confidential board data used to train external AI models?',
        answer:
          'No. BoardIntel runs AI minute drafting in isolated enterprise model tenants with zero data retention and strict non-training commitments.',
      },
      {
        question: 'How long does onboarding take for an existing board?',
        answer:
          'Macklemore handles directory setup, historical pack migration, and director onboarding ahead of your next scheduled board cycle.',
      },
    ],
    relatedSlugs: ['docusecure', 'flowai', 'secure360'],
  },

  // =========================================================================
  // 2. CONSTRUCT360 (Featured)
  // =========================================================================
  {
    slug: 'construct360',
    name: 'Construct360',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
    tagline: 'Unified schedules, site reporting, budgets, and contractor control.',
    category: 'industry-infrastructure',
    categoryLabel: 'Industry & Infrastructure',
    featured: true,
    availability: 'demo-ready',
    deliveryModel: 'Proprietary Platform',
    ctaLabel: 'Schedule a Demo',
    shortDescription:
      'Construction project schedules, budgets, procurement, site reports and contractor management.',
    overview:
      'Construct360 connects field engineering teams, procurement officers, subcontractors, and project owners in one operational system—tracking schedules, cost commitments, material requisitions, and daily site progress in real time.',
    problemStatement:
      'Capital and civil construction projects frequently suffer budget overruns and schedule drift when site supervisors rely on WhatsApp photos, disconnected Excel cost trackers, and delayed paper sign-offs between field teams and head office.',
    problemPoints: [
      'Limited real-time visibility into field progress versus baseline project schedules',
      'Material requisition leaks and unverified change orders inflating project budgets',
      'Delayed daily site logs, safety checklists, and milestone verification',
      'Subcontractor documentation and payment certificates tracked manually',
    ],
    benefits: [
      {
        title: 'Live Cost & Budget Discipline',
        description:
          'Compare approved budgets against purchase orders, site requisitions, and certified subcontractor valuations.',
      },
      {
        title: 'Standardized Daily Field Reports',
        description:
          'Capture crew attendance, weather delays, equipment usage, and timestamped site photos from mobile devices.',
      },
      {
        title: 'Transparent Subcontractor Accountability',
        description:
          'Track contractor deliverables, safety compliance records, and milestone sign-offs before releasing payments.',
      },
      {
        title: 'Executive Portfolio Visibility',
        description:
          'Give project owners and directors a clean cross-site view of schedule health and variance risks.',
      },
    ],
    capabilities: [
      {
        title: 'Project Scheduling & Milestones',
        description: 'Keep field execution aligned with master delivery timelines.',
        items: [
          'Phase and work-breakdown schedule tracking',
          'Critical path milestone alerts and variance logs',
          'Issue, RFI, and punch-list resolution workflows',
        ],
      },
      {
        title: 'Procurement & Budget Controls',
        description: 'Prevent unapproved material spend and cost surprises.',
        items: [
          'Site-to-office material requisition approvals',
          'Supplier purchase orders and delivery receipts',
          'Variation order tracking with supporting evidence',
        ],
      },
      {
        title: 'Field Operations & Contractor Portal',
        description: 'Connect site supervisors and external trade partners.',
        items: [
          'Structured daily site reports and inspection checklists',
          'Subcontractor compliance and insurance tracking',
          'Milestone progress sign-offs linked to billing',
        ],
      },
    ],
    conceptSteps: [
      {
        step: '01',
        title: 'Baseline Setup',
        detail: 'Import BOQ budgets, master schedules, and approved contractor scopes.',
      },
      {
        step: '02',
        title: 'Field Capture',
        detail: 'Site engineers log daily reports, deliveries, and inspections on site.',
      },
      {
        step: '03',
        title: 'Approval & Cost Control',
        detail: 'Material requests and change orders route through budget controls.',
      },
      {
        step: '04',
        title: 'Executive Reporting',
        detail: 'Project owners review verified progress and cost-to-complete summaries.',
      },
    ],
    industries: ['construction', 'energy', 'government', 'manufacturing'],
    useCases: [
      {
        role: 'Project Director / Developer',
        scenario: 'Overseeing multiple concurrent commercial or infrastructure builds.',
        outcome: 'Consistent weekly progress and cost variance visibility across every site.',
      },
      {
        role: 'Procurement & Quantity Surveying Lead',
        scenario: 'Validating site material requests against approved bills of quantities.',
        outcome: 'Stops duplicate ordering and enforces documented approval trails.',
      },
    ],
    integrations: [
      'BusinessOS Inventory & Accounting',
      'DocuSecure Contract & BOQ Approvals',
      'QuickBooks, Xero & ERP Finance Exports',
      'Cloud Document Storage',
    ],
    deploymentOptions: [
      'Cloud Web & Mobile-Responsive Field Access',
      'Multi-Site Portfolio Configuration',
      'Dedicated Implementation & BOQ Onboarding',
    ],
    securityCapabilities: [
      'Role-scoped permissions separating project owners, internal QS teams, and subcontractors',
      'Immutable timestamped records for site logs, variation requests, and approvals',
      'Encrypted media and blueprint storage with controlled external sharing',
    ],
    faqs: [
      {
        question: 'Can external subcontractors submit updates without seeing our internal margins?',
        answer:
          'Yes. Subcontractor access is scoped strictly to their assigned packages, RFIs, and milestone submissions—keeping internal budgets and margins confidential.',
      },
      {
        question: 'Does Construct360 handle multi-currency or regional tax setups?',
        answer:
          'Yes. Projects can be configured for USD, CAD, NGN, and other operating currencies alongside regional tax structures.',
      },
    ],
    relatedSlugs: ['businessos', 'docusecure', 'fleetiq'],
  },

  // =========================================================================
  // 3. FLEETIQ (Featured)
  // =========================================================================
  {
    slug: 'fleetiq',
    name: 'FleetIQ',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80',
    tagline: 'Connected vehicle tracking, safety analytics, and maintenance control.',
    category: 'industry-infrastructure',
    categoryLabel: 'Industry & Infrastructure',
    featured: true,
    availability: 'demo-ready',
    deliveryModel: 'Configurable Enterprise Suite',
    ctaLabel: 'Schedule a Demo',
    shortDescription:
      'Fleet tracking, AI dashcam integration, driver safety, maintenance and asset analytics.',
    overview:
      'FleetIQ unifies live vehicle GPS telemetry, compatible AI dashcam safety alerts, preventive maintenance scheduling, and fuel/utilization reporting into a single command center for commercial and institutional fleets.',
    problemStatement:
      'Fleet operators often juggle separate telematics logins, manual vehicle service spreadsheets, and reactive accident reviews—making it hard to spot unsafe driving habits, rising fuel costs, or overdue maintenance before breakdowns occur.',
    problemPoints: [
      'Unplanned vehicle downtime caused by missed preventive service intervals',
      'Limited visibility into harsh braking, speeding, or distracted driving incidents',
      'Fuel leakage, unauthorized route deviations, and idle-time waste',
      'Disconnected telematics, maintenance logs, and asset utilization spreadsheets',
    ],
    benefits: [
      {
        title: 'Proactive Maintenance & Higher Uptime',
        description:
          'Trigger automated service reminders based on mileage, engine hours, or calendar intervals.',
      },
      {
        title: 'Measurable Driver Safety Oversight',
        description:
          'Combine telemetry alerts with supported AI dashcam clips to coach drivers and verify road incidents.',
      },
      {
        title: 'Asset & Fuel Cost Visibility',
        description:
          'Monitor route efficiency, idle time, and fuel logs across vehicles, depots, and operating regions.',
      },
      {
        title: 'Single Operational View',
        description:
          'Consolidate multi-vendor telematics feeds into unified dispatch and executive reporting.',
      },
    ],
    capabilities: [
      {
        title: 'Live Tracking & Dispatch Telemetry',
        description: 'Real-time operational visibility across your vehicle fleet.',
        items: [
          'Live GPS location, geofence alerts, and trip history',
          'Route adherence and unauthorized stop notifications',
          'Multi-depot asset grouping and status tracking',
        ],
      },
      {
        title: 'AI Dashcam & Driver Safety Integration',
        description: 'Support safer driving and protect operators from false claims.',
        items: [
          'Compatible OEM and aftermarket AI dashcam event ingestion',
          'Safety scorecards for speeding, harsh cornering, and braking',
          'Incident clip archival for claims and coaching workflows',
        ],
      },
      {
        title: 'Maintenance & Asset Lifecycle Analytics',
        description: 'Keep commercial vehicles compliant and road-ready.',
        items: [
          'Preventive maintenance schedules and inspection checklists',
          'Parts, repair work orders, and vendor cost tracking',
          'Vehicle utilization and cost-per-kilometer reporting',
        ],
      },
    ],
    conceptSteps: [
      {
        step: '01',
        title: 'Device & Telematics Link',
        detail: 'Connect existing GPS trackers, OBD/CANBUS units, and supported dashcams.',
      },
      {
        step: '02',
        title: 'Live Telemetry Stream',
        detail: 'Vehicle positions, fault codes, and safety events flow into FleetIQ.',
      },
      {
        step: '03',
        title: 'Automated Alerts & Work Orders',
        detail: 'Service thresholds and safety triggers notify fleet managers immediately.',
      },
      {
        step: '04',
        title: 'Utilization & Cost Insights',
        detail: 'Track fleet uptime, safety trends, and asset efficiency over time.',
      },
    ],
    industries: ['logistics', 'construction', 'energy', 'government', 'retail'],
    useCases: [
      {
        role: 'Fleet & Logistics Manager',
        scenario: 'Managing regional distribution vans and heavy-duty haulage trucks.',
        outcome: 'Detects route anomalies early and eliminates overdue preventive servicing.',
      },
      {
        role: 'HSE / Operations Director',
        scenario: 'Reducing road incidents across field service and utility fleets.',
        outcome: 'Provides objective driver safety metrics and verifiable incident footage.',
      },
    ],
    integrations: [
      'Compatible GPS & Telematics Hardware APIs',
      'Supported AI Dashcam Video Feeds',
      'Fuel Card & Expense Imports',
      'DataIQ Executive Analytics',
    ],
    deploymentOptions: [
      'Cloud Fleet Command Portal',
      'Multi-Region Hardware Onboarding Support',
      'Integration with Existing Telematics Providers',
    ],
    securityCapabilities: [
      'Role-based access separating dispatchers, safety officers, and regional managers',
      'Encrypted telemetry ingestion and signed media access for incident video',
      'Audit logs for geofence rule changes and driver assignment updates',
    ],
    faqs: [
      {
        question: 'Does FleetIQ require replacing our existing GPS trackers?',
        answer:
          'Not necessarily. During discovery, Macklemore audits your current telematics and dashcam hardware to integrate compatible devices or recommend certified hardware partners where needed.',
      },
      {
        question: 'Does Macklemore install the hardware directly?',
        answer:
          'We coordinate hardware sourcing and installation through qualified regional telematics partners while delivering the software platform and integrations.',
      },
    ],
    relatedSlugs: ['dataiq', 'construct360', 'flowai'],
  },

  // =========================================================================
  // 4. FLOWAI (Featured)
  // =========================================================================
  {
    slug: 'flowai',
    name: 'FlowAI',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80',
    tagline: 'Intelligent workflow automation, approvals, and enterprise integrations.',
    category: 'ai-intelligence',
    categoryLabel: 'AI & Intelligence',
    featured: true,
    availability: 'demo-ready',
    deliveryModel: 'Proprietary Platform',
    ctaLabel: 'Schedule a Demo',
    shortDescription:
      'Workflow automation, approvals, document processing and enterprise integrations.',
    overview:
      'FlowAI connects your existing business systems to automate multi-step approvals, extract structured data from incoming documents, and eliminate repetitive manual handoffs—with human-in-the-loop checkpoints where decisions matter.',
    problemStatement:
      'Growing organizations lose hundreds of productive hours every month copying data between emails, PDFs, spreadsheets, and legacy ERPs—creating approval bottlenecks and avoidable entry errors.',
    problemPoints: [
      'Manual re-keying of invoices, purchase orders, and onboarding forms',
      'Approval requests stalling in email inboxes with zero SLA tracking',
      'Disconnected CRM, ERP, HR, and finance tools requiring manual reconciliation',
      'Lack of visibility into where operational workflows stall',
    ],
    benefits: [
      {
        title: 'Eliminate Manual Re-Keying',
        description:
          'Extract fields from invoices, receipts, and application forms directly into target systems.',
      },
      {
        title: 'Deterministic Rules + AI Reasoning',
        description:
          'Combine predictable business routing logic with AI document understanding and classification.',
      },
      {
        title: 'Human-in-the-Loop Safeguards',
        description:
          'Route exceptions and high-value approvals to designated managers before execution.',
      },
      {
        title: 'Full Execution Auditability',
        description:
          'Inspect every automated run, payload transformation, and approval timestamp.',
      },
    ],
    capabilities: [
      {
        title: 'Automated Approval Orchestration',
        description: 'Keep operational requests moving without email chasing.',
        items: [
          'Multi-tier conditional approval routing',
          'Escalation timers and Slack/Teams/email notifications',
          'Delegation rules when approvers are out of office',
        ],
      },
      {
        title: 'Intelligent Document Processing',
        description: 'Turn unstructured PDFs and scans into clean operational records.',
        items: [
          'Invoice, PO, and receipt field extraction',
          'Confidence scoring with human exception review queues',
          'Automated attachment classification and filing',
        ],
      },
      {
        title: 'Cross-System API Integrations',
        description: 'Bridge modern SaaS platforms and internal enterprise databases.',
        items: [
          'Webhook and scheduled sync pipelines',
          'REST/GraphQL connectors and legacy CSV/SFTP bridges',
          'Error retry policies and real-time failure alerts',
        ],
      },
    ],
    conceptSteps: [
      {
        step: '01',
        title: 'Event or Document Trigger',
        detail: 'Workflow initiates from an incoming email, form, webhook, or ERP record.',
      },
      {
        step: '02',
        title: 'AI Extraction & Validation',
        detail: 'FlowAI parses documents, validates fields against business rules, and flags anomalies.',
      },
      {
        step: '03',
        title: 'Approval & Exception Check',
        detail: 'Threshold-based requests route to human approvers with full context.',
      },
      {
        step: '04',
        title: 'Synchronized Execution',
        detail: 'Approved records update downstream finance, CRM, or operations systems.',
      },
    ],
    industries: [
      'financial-services',
      'logistics',
      'healthcare',
      'manufacturing',
      'professional-services',
    ],
    useCases: [
      {
        role: 'Finance & Operations Controller',
        scenario: 'Processing hundreds of vendor invoices across regional entities each month.',
        outcome: 'Extracts line items automatically, checks PO matches, and routes approvals in one queue.',
      },
      {
        role: 'IT & Systems Lead',
        scenario: 'Connecting CRM deal closures to onboarding, provisioning, and billing systems.',
        outcome: 'Removes manual handoffs and maintains a verifiable integration audit log.',
      },
    ],
    integrations: [
      'Microsoft 365, Teams & SharePoint',
      'Google Workspace & Slack',
      'Salesforce, HubSpot & SalesIQ',
      'Supabase, PostgreSQL & REST APIs',
    ],
    deploymentOptions: [
      'Managed Automation Cloud',
      'Private VPC / Self-Hosted Execution Runners',
      'Custom Workflow Architecture & Implementation',
    ],
    securityCapabilities: [
      'Encrypted credential vault for API keys and service tokens',
      'Zero model-training guarantees on processed enterprise documents',
      'Immutable run logs capturing actor, timestamp, and payload state',
    ],
    faqs: [
      {
        question: 'Can FlowAI connect to internal databases or legacy software?',
        answer:
          'Yes. Alongside standard REST APIs and webhooks, Macklemore can deploy secure connector agents or scheduled file bridges for legacy on-premise systems.',
      },
      {
        question: 'What happens if the AI is uncertain about a document field?',
        answer:
          'Low-confidence fields automatically pause in a Human-in-the-Loop review queue so staff can verify and correct values before any downstream update executes.',
      },
    ],
    relatedSlugs: ['dataiq', 'docusecure', 'businessos'],
  },

  // =========================================================================
  // 5. WEB360 (Featured)
  // =========================================================================
  {
    slug: 'web360',
    name: 'Web360',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    tagline: 'Integrated digital presence, CMS, CRM capture, booking, and commerce.',
    category: 'industry-infrastructure',
    categoryLabel: 'Industry & Infrastructure',
    featured: true,
    availability: 'demo-ready',
    deliveryModel: 'Proprietary Platform',
    ctaLabel: 'Schedule a Demo',
    shortDescription:
      'Integrated business websites, CMS, CRM, lead capture, booking, commerce and analytics.',
    overview:
      'Web360 delivers conversion-focused corporate websites backed by an integrated CMS, lead capture pipelines, appointment scheduling, digital payments, and traffic analytics—eliminating fragile plugin sprawl.',
    problemStatement:
      'Many organizations run their corporate website, lead forms, appointment booking, and payment checkout across half a dozen brittle plugins—causing slow load times, broken leads, and fragmented attribution.',
    problemPoints: [
      'Website inquiries failing to sync reliably into sales pipelines',
      'Fragile third-party plugins creating security and maintenance overhead',
      'Disconnected booking calendars, payment links, and analytics tools',
      'Slow publishing workflows requiring developer tickets for basic content updates',
    ],
    benefits: [
      {
        title: 'Unified Digital Storefront & Lead Engine',
        description:
          'Connect every landing page, inquiry form, and booking flow directly to your CRM.',
      },
      {
        title: 'Fast, Accessible Performance',
        description:
          'Built on modern edge-cached web architecture engineered for mobile speed and search visibility.',
      },
      {
        title: 'Self-Service Content Publishing',
        description:
          'Empower marketing teams to publish case studies, articles, and service updates via a structured CMS.',
      },
      {
        title: 'Integrated Bookings & Commerce',
        description:
          'Support consultation scheduling, service checkouts, and invoice payments cleanly.',
      },
    ],
    capabilities: [
      {
        title: 'Corporate Web & Structured CMS',
        description: 'Fast, responsive publishing built for B2B credibility.',
        items: [
          'Modular landing pages, case studies, and resource hubs',
          'SEO metadata, canonical controls, and clean URL routing',
          'Role-based publishing workflows',
        ],
      },
      {
        title: 'Lead Capture, Booking & Commerce',
        description: 'Convert visitors into qualified pipeline and revenue.',
        items: [
          'Product-routed demo and consultation forms',
          'Integrated calendar scheduling and confirmation emails',
          'Payment gateway checkout integration for services or products',
        ],
      },
      {
        title: 'Attribution & Conversion Analytics',
        description: 'Measure what drives qualified business inquiries.',
        items: [
          'Campaign and UTM source tracking on every lead',
          'Page and CTA conversion funnel metrics',
          'Direct synchronization with SalesIQ and EngageAI',
        ],
      },
    ],
    conceptSteps: [
      {
        step: '01',
        title: 'Visitor Discovery',
        detail: 'Prospects explore structured product, solution, and industry pages.',
      },
      {
        step: '02',
        title: 'Capture or Booking',
        detail: 'Contextual forms or booking widgets collect verified inquiry details.',
      },
      {
        step: '03',
        title: 'CRM & Attribution Sync',
        detail: 'Leads route automatically to sales with campaign source metadata.',
      },
      {
        step: '04',
        title: 'Publish & Optimize',
        detail: 'Teams update CMS content and review conversion performance.',
      },
    ],
    industries: ['retail', 'professional-services', 'education', 'healthcare', 'financial-services'],
    useCases: [
      {
        role: 'Marketing & Growth Lead',
        scenario: 'Launching new service lines and tracking qualified demo conversions across regions.',
        outcome: 'Full visibility from campaign click to scheduled consultation.',
      },
      {
        role: 'Multi-Location Service Business',
        scenario: 'Accepting online bookings, client intakes, and service payments across branches.',
        outcome: 'Replaces disconnected booking and payment tools with one cohesive web platform.',
      },
    ],
    integrations: [
      'SalesIQ CRM & EngageAI Chat',
      'Stripe & Regional Payment Gateways',
      'Google Analytics & Tag Manager',
      'Corporate Email & Calendar Suites',
    ],
    deploymentOptions: [
      'Global Edge Hosting (HTTPS & CDN)',
      'Custom Design & Content Migration Services',
      'Ongoing Managed Updates & Uptime Support',
    ],
    securityCapabilities: [
      'Managed TLS/HTTPS certificates and edge DDoS mitigation',
      'Form spam protection and strict input sanitization',
      'Role-based CMS access separating editors from administrators',
    ],
    faqs: [
      {
        question: 'Can Web360 integrate with our existing CRM instead of replacing it?',
        answer:
          'Yes. Web360 connects natively with SalesIQ or routes leads via secure webhooks and APIs to HubSpot, Salesforce, or Zoho.',
      },
      {
        question: 'Does Macklemore handle redesign and content migration?',
        answer:
          'Yes. Our team manages architecture, UI implementation, SEO redirects, and content migration end to end.',
      },
    ],
    relatedSlugs: ['salesiq', 'engageai', 'flowai'],
  },

  // =========================================================================
  // 6. SECURE360 (Featured, Partner-Delivered)
  // =========================================================================
  {
    slug: 'secure360',
    name: 'Secure360',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
    tagline: 'Identity, endpoint security, monitoring, and data recovery with trusted partners.',
    category: 'industry-infrastructure',
    categoryLabel: 'Industry & Infrastructure',
    featured: true,
    availability: 'partner-delivered',
    deliveryModel: 'Partner-Delivered Solution',
    ctaLabel: 'Request Information',
    shortDescription:
      'Identity, endpoint security, monitoring, data protection and recovery through qualified technology partners.',
    overview:
      'Secure360 is Macklemore’s structured cybersecurity delivery program—combining risk advisory, identity hardening, endpoint protection, continuous threat monitoring, and backup recovery implemented alongside qualified technology and security partners.',
    problemStatement:
      'Mid-market enterprises and institutions face sophisticated phishing, ransomware, and identity attacks without dedicated 24/7 security operations teams or cohesive backup verification.',
    problemPoints: [
      'Inconsistent multi-factor authentication and over-privileged user accounts',
      'Unmanaged endpoints across remote and hybrid staff',
      'Unverified backups that have never been tested for ransomware recovery',
      'Fragmented vendor tools with nobody accountable for architecture and response',
    ],
    benefits: [
      {
        title: 'Identity-First Perimeter Hardening',
        description:
          'Enforce MFA, conditional access policies, and least-privilege access across cloud and local systems.',
      },
      {
        title: 'Vetted Partner Technology Stack',
        description:
          'Deploy enterprise endpoint and monitoring platforms from qualified security vendors without vendor lock-in guesswork.',
      },
      {
        title: 'Resilient Backup & Recovery Readiness',
        description:
          'Establish immutable backup policies and scheduled recovery drills to protect critical business data.',
      },
      {
        title: 'Structured Security Governance',
        description:
          'Align technical controls with regional data protection laws including NDPA and Canadian privacy guidance.',
      },
    ],
    capabilities: [
      {
        title: 'Identity & Access Governance',
        description: 'Close the most common entry point for unauthorized breaches.',
        items: [
          'Single Sign-On (SSO) and adaptive MFA rollout',
          'Privileged account reviews and offboarding automation',
          'Email authentication hardening (SPF, DKIM, DMARC)',
        ],
      },
      {
        title: 'Endpoint Protection & Monitoring',
        description: 'Visibility and containment across laptops, servers, and cloud workloads.',
        items: [
          'Partner-delivered EDR/MDR deployment and policy tuning',
          'Patch cadence monitoring and vulnerability assessments',
          'Centralized security event logging and escalation runbooks',
        ],
      },
      {
        title: 'Data Protection & Recovery Planning',
        description: 'Ensure business continuity when disruptions happen.',
        items: [
          'Encrypted, isolated backup architecture',
          'Documented incident response and recovery playbooks',
          'Staff phishing awareness and security hygiene workshops',
        ],
      },
    ],
    conceptSteps: [
      {
        step: '01',
        title: 'Baseline Security Assessment',
        detail: 'Audit identity exposure, endpoint coverage, backup posture, and policy gaps.',
      },
      {
        step: '02',
        title: 'Architecture & Partner Selection',
        detail: 'Match verified security vendor tools to your infrastructure and budget.',
      },
      {
        step: '03',
        title: 'Hardening & Deployment',
        detail: 'Implement MFA, endpoint agents, encrypted backups, and access rules.',
      },
      {
        step: '04',
        title: 'Ongoing Monitoring & Reviews',
        detail: 'Coordinate continuous alerts, quarterly posture reviews, and recovery testing.',
      },
    ],
    industries: ['financial-services', 'healthcare', 'government', 'education', 'energy'],
    useCases: [
      {
        role: 'Chief Information Officer / IT Manager',
        scenario: 'Hardening hybrid workforce access across cloud suites and internal apps.',
        outcome: 'Standardizes MFA, endpoint monitoring, and documented recovery procedures.',
      },
      {
        role: 'Compliance & Risk Officer',
        scenario: 'Establishing verifiable access controls and incident runbooks for regulators.',
        outcome: 'Delivers clear architectural documentation and audit-ready security controls.',
      },
    ],
    integrations: [
      'Microsoft Entra ID & Defender Ecosystem',
      'Google Workspace Security Center',
      'Qualified Partner EDR / MDR & Backup Platforms',
      'BoardIntel & DocuSecure Governance Controls',
    ],
    deploymentOptions: [
      'Security Posture Assessment & Remediation Engagement',
      'Partner-Delivered Managed Endpoint & Monitoring Stack',
      'Executive Incident Readiness Advisory',
    ],
    securityCapabilities: [
      'Delivered strictly through qualified security technology partners and verified vendor authorizations',
      'Zero unsupported compliance or unverified certification claims—controls are documented transparently',
      'Supports alignment with NDPA 2023 and Canadian PIPEDA safeguard expectations',
    ],
    faqs: [
      {
        question: 'Is Secure360 proprietary antivirus software built by Macklemore?',
        answer:
          'No. To ensure maximum reliability, Secure360 combines Macklemore’s security architecture, identity hardening, and governance implementation with proven endpoint and monitoring platforms delivered through qualified technology partners.',
      },
      {
        question: 'Can we request a security assessment before committing to new tools?',
        answer:
          'Yes. Every Secure360 engagement can begin with a focused baseline audit of your existing identities, endpoints, and backups.',
      },
    ],
    relatedSlugs: ['boardintel', 'docusecure', 'flowai'],
  },

  // =========================================================================
  // 7. PEOPLE360
  // =========================================================================
  {
    slug: 'people360',
    name: 'People360',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    tagline: 'Recruitment, onboarding, employee records, leave, and payroll integration.',
    category: 'enterprise-management',
    categoryLabel: 'Enterprise Management',
    featured: false,
    availability: 'early-access',
    deliveryModel: 'Configurable Enterprise Suite',
    ctaLabel: 'Request Information',
    shortDescription:
      'Recruitment, onboarding, employee records, leave, performance and payroll integration.',
    overview:
      'People360 streamlines the complete employee lifecycle—connecting applicant tracking, structured onboarding checklists, centralized personnel records, leave approvals, performance reviews, and payroll export integrations.',
    problemStatement:
      'HR and operations teams often manage hiring in email, store employee contracts in shared folders, approve leave via chat messages, and manually reconcile attendance spreadsheets before every payroll cycle.',
    problemPoints: [
      'Inconsistent candidate tracking and slow offer-to-onboarding handoffs',
      'Scattered employee files, certifications, and contract renewal dates',
      'Manual leave balance tracking creating payroll discrepancies',
      'Ad-hoc performance appraisal cycles with no historical continuity',
    ],
    benefits: [
      {
        title: 'Structured Hiring to Day-One Readiness',
        description:
          'Move approved candidates seamlessly from interview feedback into IT and HR onboarding tasks.',
      },
      {
        title: 'Single Employee Record',
        description:
          'Keep contracts, IDs, emergency contacts, and role history organized with strict privacy permissions.',
      },
      {
        title: 'Automated Leave & Attendance Summaries',
        description:
          'Provide self-service leave requests, manager approvals, and clean monthly payroll export summaries.',
      },
      {
        title: 'Clear Performance Alignment',
        description:
          'Run consistent quarterly or annual review cycles tied to documented role objectives.',
      },
    ],
    capabilities: [
      {
        title: 'Recruitment & Onboarding',
        description: 'Organize hiring pipelines and standardize new-hire readiness.',
        items: [
          'Requisition approvals and candidate stage pipelines',
          'Structured onboarding checklists across HR, IT, and managers',
          'Digital document collection and policy acknowledgments',
        ],
      },
      {
        title: 'Core HR & Leave Administration',
        description: 'Accurate workforce records without spreadsheet chaos.',
        items: [
          'Centralized employee directory and org structure',
          'Configurable leave policies, accruals, and approval chains',
          'Expiring credential and contract renewal reminders',
        ],
      },
      {
        title: 'Performance & Payroll Integrations',
        description: 'Connect people operations to compensation workflows.',
        items: [
          'Goal tracking and structured appraisal templates',
          'Payroll-ready attendance and deduction export files',
          'API hooks for regional payroll providers',
        ],
      },
    ],
    conceptSteps: [
      {
        step: '01',
        title: 'Candidate Selection',
        detail: 'Manage job requisitions, interview scorecards, and offer approvals.',
      },
      {
        step: '02',
        title: 'Automated Onboarding',
        detail: 'Trigger equipment, system access, and documentation tasks upon acceptance.',
      },
      {
        step: '03',
        title: 'Active Lifecycle Management',
        detail: 'Handle leave, policy updates, and performance reviews in one portal.',
      },
      {
        step: '04',
        title: 'Payroll Sync',
        detail: 'Export verified time-off and headcount changes directly to payroll.',
      },
    ],
    industries: ['professional-services', 'healthcare', 'education', 'retail', 'manufacturing'],
    useCases: [
      {
        role: 'HR & People Operations Manager',
        scenario: 'Scaling distributed teams across multiple offices and contract types.',
        outcome: 'Standardizes onboarding, leave tracking, and audit-ready personnel records.',
      },
      {
        role: 'Finance & Payroll Administrator',
        scenario: 'Reconciling approved leave, overtime, and new-hire start dates monthly.',
        outcome: 'Receives clean, pre-approved payroll change summaries.',
      },
    ],
    integrations: [
      'Regional Payroll Systems & CSV/API Exports',
      'DocuSecure Employment Contracts',
      'FlowAI Provisioning Triggers',
      'Microsoft 365 & Google Workspace Directories',
    ],
    deploymentOptions: [
      'Configured Cloud HR Workspace',
      'Multi-Country Leave & Holiday Calendars',
      'Data Migration from Existing HR Spreadsheets',
    ],
    securityCapabilities: [
      'Strict PII segmentation limiting salary and personnel records to authorized HR roles',
      'Encrypted document storage for employee IDs and employment contracts',
      'Audit trail of record updates, role changes, and approvals',
    ],
    faqs: [
      {
        question: 'Can People360 support both full-time staff and contractors?',
        answer:
          'Yes. Worker profiles distinguish full-time employees, interns, and fixed-term contractors with tailored onboarding and document rules.',
      },
      {
        question: 'Does People360 process bank disbursements directly?',
        answer:
          'People360 prepares verified attendance, leave, and compensation adjustments and integrates with your regional payroll provider or accounting rail.',
      },
    ],
    relatedSlugs: ['docusecure', 'flowai', 'businessos'],
  },

  // =========================================================================
  // 8. BUSINESSOS
  // =========================================================================
  {
    slug: 'businessos',
    name: 'BusinessOS',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
    tagline: 'Procurement, inventory, projects, and operational finance integration.',
    category: 'enterprise-management',
    categoryLabel: 'Enterprise Management',
    featured: false,
    availability: 'early-access',
    deliveryModel: 'Configurable Enterprise Suite',
    ctaLabel: 'Request Information',
    shortDescription:
      'Integrated procurement, inventory, finance integrations, projects and operational reporting.',
    overview:
      'BusinessOS connects purchasing, stock movement, project cost allocation, and financial system synchronization into a cohesive operational backbone tailored to mid-market enterprises.',
    problemStatement:
      'Many growing companies outgrow basic accounting tools long before they are ready for bloated legacy ERPs—leaving procurement, warehouse stock, and project delivery trapped in disconnected spreadsheets.',
    problemPoints: [
      'Purchase orders issued without live visibility into stock levels or project budgets',
      'Inventory shrinkage or stockouts across multiple warehouses or branches',
      'Weeks spent manually reconciling operational deliveries with accounting ledgers',
      'Delayed management visibility into departmental spending and project margins',
    ],
    benefits: [
      {
        title: 'Controlled Procurement Lifecycle',
        description:
          'Track requisitions, vendor quotes, purchase orders, and goods-received notes in one flow.',
      },
      {
        title: 'Multi-Location Inventory Accuracy',
        description:
          'Monitor stock movements, reorder thresholds, and warehouse transfers in real time.',
      },
      {
        title: 'Cleaner Finance Synchronization',
        description:
          'Push approved bills, inventory valuations, and project costs cleanly to accounting software.',
      },
      {
        title: 'Cross-Functional Operational Reporting',
        description:
          'Give leadership clear views of spend, stock turnover, and project delivery margins.',
      },
    ],
    capabilities: [
      {
        title: 'Procurement & Vendor Management',
        description: 'Enforce purchasing discipline before cash leaves the business.',
        items: [
          'Departmental purchase requisitions and budget checks',
          'Multi-vendor RFQs, PO generation, and 3-way matching',
          'Approved supplier directory and lead-time tracking',
        ],
      },
      {
        title: 'Inventory & Project Operations',
        description: 'Align physical stock and service projects with delivery commitments.',
        items: [
          'Real-time stock levels across depots and branches',
          'Project task milestones, resource allocation, and cost tagging',
          'Low-stock and reorder point notifications',
        ],
      },
      {
        title: 'Finance Integrations & Reporting',
        description: 'Keep operations and finance working from the same numbers.',
        items: [
          'Synchronized syncs to QuickBooks, Xero, Sage, or ERP ledgers',
          'Departmental spend and margin dashboards',
          'Exportable audit packs for external accountants',
        ],
      },
    ],
    conceptSteps: [
      {
        step: '01',
        title: 'Requisition & Approval',
        detail: 'Teams request materials or services against active project or department budgets.',
      },
      {
        step: '02',
        title: 'PO & Receiving',
        detail: 'Approved orders go to vendors and goods receipts update inventory automatically.',
      },
      {
        step: '03',
        title: 'Project & Stock Allocation',
        detail: 'Costs and inventory items allocate directly to client projects or branches.',
      },
      {
        step: '04',
        title: 'Accounting Sync & Reporting',
        detail: 'Verified entries sync to finance alongside live operational reporting.',
      },
    ],
    industries: ['manufacturing', 'logistics', 'construction', 'retail', 'energy'],
    useCases: [
      {
        role: 'Chief Operating Officer / Operations Lead',
        scenario: 'Coordinating procurement, inventory, and client projects across regional offices.',
        outcome: 'Eliminates blind spots between purchasing, stock availability, and project spend.',
      },
      {
        role: 'Finance Director',
        scenario: 'Enforcing PO approval limits before supplier invoices arrive.',
        outcome: 'Ensures every supplier bill ties back to an approved PO and delivery receipt.',
      },
    ],
    integrations: [
      'QuickBooks Online, Xero & ERP Finance APIs',
      'Construct360 & FleetIQ Asset Modules',
      'FlowAI Approval Workflows',
      'DataIQ Operational Dashboards',
    ],
    deploymentOptions: [
      'Modular Cloud ERP Configuration',
      'Phased Rollout by Department (Procurement First)',
      'Legacy Data Migration & Staff Training',
    ],
    securityCapabilities: [
      'Segregation of duties between requesters, approvers, and receiving officers',
      'Approval threshold policies and immutable financial audit logs',
      'Encrypted cloud infrastructure with scheduled automated backups',
    ],
    faqs: [
      {
        question: 'Do we have to replace our accounting software to adopt BusinessOS?',
        answer:
          'No. BusinessOS is designed to handle operational procurement, inventory, and project workflows while syncing cleanly with your existing accounting ledger.',
      },
      {
        question: 'Can we start with procurement and add inventory later?',
        answer:
          'Yes. Modules can be phased in so your teams adopt each workflow cleanly without operational disruption.',
      },
    ],
    relatedSlugs: ['flowai', 'dataiq', 'construct360'],
  },

  // =========================================================================
  // 9. DATAIQ
  // =========================================================================
  {
    slug: 'dataiq',
    name: 'DataIQ',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    tagline: 'Enterprise data integration, unified dashboards, and predictive analytics.',
    category: 'ai-intelligence',
    categoryLabel: 'AI & Intelligence',
    featured: false,
    availability: 'early-access',
    deliveryModel: 'Configurable Enterprise Suite',
    ctaLabel: 'Request Information',
    shortDescription:
      'Enterprise data integration, dashboards, analytics and predictive insights.',
    overview:
      'DataIQ consolidates operational, financial, and customer data from disparate databases and SaaS tools into a governed analytical layer—powering reliable executive dashboards and practical predictive forecasting.',
    problemStatement:
      'Executive teams frequently walk into weekly meetings with conflicting numbers because sales, finance, and operations export separate spreadsheets with different definitions and manual formulas.',
    problemPoints: [
      'Hours lost every week manually stitching CSV exports for board and management reports',
      'Conflicting KPI definitions across sales, operations, and finance teams',
      'Inability to spot early trends in churn, cash flow, or inventory bottlenecks',
      'Sensitive operational data sitting in uncontrolled local spreadsheet copies',
    ],
    benefits: [
      {
        title: 'Single Source of Truth',
        description:
          'Harmonize data definitions across CRM, ERP, finance, and operations pipelines.',
      },
      {
        title: 'Automated Executive Reporting',
        description:
          'Replace manual Monday-morning spreadsheet assembly with scheduled, trusted dashboards.',
      },
      {
        title: 'Practical Predictive Insights',
        description:
          'Identify demand trends, anomalous cost spikes, and pipeline risks early using validated models.',
      },
      {
        title: 'Governed Self-Service Access',
        description:
          'Let department heads filter and explore approved metrics without risking raw database integrity.',
      },
    ],
    capabilities: [
      {
        title: 'Multi-Source Data Pipelines',
        description: 'Cleanly ingest and transform data from across your stack.',
        items: [
          'Automated connectors for SQL databases, ERPs, CRMs, and SaaS APIs',
          'Data validation, deduplication, and schema normalization',
          'Incremental sync scheduling with pipeline health monitoring',
        ],
      },
      {
        title: 'Executive BI & KPI Dashboards',
        description: 'Role-specific views built around real operational decisions.',
        items: [
          'Finance, operations, sales, and fleet KPI workbooks',
          'Drill-down views by region, branch, or product line',
          'Scheduled PDF/board summary snapshots',
        ],
      },
      {
        title: 'Predictive & Anomaly Intelligence',
        description: 'Move from backward-looking reports to proactive planning.',
        items: [
          'Demand, revenue, and capacity trend forecasting',
          'Automated threshold and variance alerting',
          'Natural-language query exploration over governed datasets',
        ],
      },
    ],
    conceptSteps: [
      {
        step: '01',
        title: 'Connect Data Sources',
        detail: 'Ingest records from ERP, CRM, billing, and operational databases.',
      },
      {
        step: '02',
        title: 'Model & Standardize',
        detail: 'Apply clean business definitions, deduplication, and access rules.',
      },
      {
        step: '03',
        title: 'Visualize & Alert',
        detail: 'Surface department KPIs and variance alerts to decision-makers.',
      },
      {
        step: '04',
        title: 'Forecast & Act',
        detail: 'Use trend projections to guide staffing, inventory, and capital plans.',
      },
    ],
    industries: ['financial-services', 'retail', 'logistics', 'healthcare', 'manufacturing'],
    useCases: [
      {
        role: 'CEO / Managing Director',
        scenario: 'Reviewing unified weekly revenue, margin, and operational capacity across business units.',
        outcome: 'Replaces 5 manual departmental slide decks with one reconciled live view.',
      },
      {
        role: 'Operations & Supply Chain Analyst',
        scenario: 'Tracking warehouse stockouts and regional fulfillment delays.',
        outcome: 'Flags anomalies early before customer SLAs are impacted.',
      },
    ],
    integrations: [
      'PostgreSQL, Supabase, SQL Server & Snowflake',
      'SalesIQ, BusinessOS & FleetIQ',
      'QuickBooks, Stripe & Banking Feeds',
      'Power BI / Looker / Custom Web Portals',
    ],
    deploymentOptions: [
      'Managed Cloud Data Warehouse + BI Layer',
      'Private VPC Data Pipeline Deployment',
      'Custom KPI Architecture & Modelling Engagement',
    ],
    securityCapabilities: [
      'Row-level security restricting branch or regional metrics by user role',
      'Read-only encrypted ingestion connectors protecting production transaction databases',
      'Zero external public model training on proprietary business metrics',
    ],
    faqs: [
      {
        question: 'Can DataIQ work alongside Power BI or our existing BI tools?',
        answer:
          'Yes. DataIQ can serve both as your unified governed data layer feeding Power BI/Tableau and as a ready-to-use executive dashboard portal.',
      },
      {
        question: 'How do you handle messy or duplicate source data?',
        answer:
          'Our implementation phase includes data quality audits, standardization rules, and automated validation checks before metrics go live.',
      },
    ],
    relatedSlugs: ['flowai', 'businessos', 'boardintel'],
  },

  // =========================================================================
  // 10. ENGAGEAI
  // =========================================================================
  {
    slug: 'engageai',
    name: 'EngageAI',
    image: 'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=900&q=80',
    tagline: 'Omnichannel AI support across chat, WhatsApp, and voice with human escalation.',
    category: 'ai-intelligence',
    categoryLabel: 'AI & Intelligence',
    featured: false,
    availability: 'early-access',
    deliveryModel: 'Configurable Enterprise Suite',
    ctaLabel: 'Request Information',
    shortDescription:
      'Customer support across chat, WhatsApp, voice and other channels, with human escalation.',
    overview:
      'EngageAI delivers responsive, brand-aligned customer support across web chat, WhatsApp, email, and voice—resolving routine inquiries instantly from verified knowledge bases while handing complex cases cleanly to human agents.',
    problemStatement:
      'Support teams are overwhelmed by repetitive status inquiries across WhatsApp, website chat, and phone lines—causing long response delays for customers who genuinely need expert human assistance.',
    problemPoints: [
      'High ticket backlogs driven by repetitive FAQ and order-status questions',
      'Disconnected customer conversations across WhatsApp, web chat, and phone',
      'Bot experiences that trap frustrated customers without smooth human handoff',
      'Inconsistent answers when agents search through outdated internal documents',
    ],
    benefits: [
      {
        title: 'Grounded, Policy-Safe Responses',
        description:
          'Responses are anchored strictly in your approved documentation, pricing rules, and system APIs.',
      },
      {
        title: 'Seamless Human Escalation',
        description:
          'Transfer sensitive or complex tickets to live agents with full conversation history intact.',
      },
      {
        title: 'Unified Omnichannel Inbox',
        description:
          'Manage WhatsApp, web widget, email, and voice interactions from one shared agent workspace.',
      },
      {
        title: 'Actionable Topic Insights',
        description:
          'Spot recurring customer friction points and knowledge gaps from categorized inquiry logs.',
      },
    ],
    capabilities: [
      {
        title: 'Omnichannel Conversational Routing',
        description: 'Meet customers where they already communicate.',
        items: [
          'Web chat widget, WhatsApp Business API, and voice IVR integration',
          'Multilingual support aligned with regional customer bases',
          'Business-hours and SLA-aware routing rules',
        ],
      },
      {
        title: 'Knowledge-Grounded AI Assistance',
        description: 'Accurate answers without hallucinated promises.',
        items: [
          'Retrieval from approved help articles, SOPs, and product catalogs',
          'Lookup integrations for order, booking, or ticket status',
          'Strict fallback behavior when confidence thresholds are not met',
        ],
      },
      {
        title: 'Human Handoff & Agent Copilot',
        description: 'Keep people firmly in control of customer relationships.',
        items: [
          'One-click or automatic escalation on sentiment or topic triggers',
          'Conversation summary cards for receiving support agents',
          'Full transcript logging linked to customer CRM profiles',
        ],
      },
    ],
    conceptSteps: [
      {
        step: '01',
        title: 'Customer Inquiry',
        detail: 'User messages via WhatsApp, web chat, or voice channel.',
      },
      {
        step: '02',
        title: 'Verified Knowledge Check',
        detail: 'EngageAI answers routine requests using approved policies and live system lookups.',
      },
      {
        step: '03',
        title: 'Context-Rich Escalation',
        detail: 'Complex, billing, or sensitive requests route straight to a human specialist.',
      },
      {
        step: '04',
        title: 'CRM Sync & QA',
        detail: 'Transcripts, resolution tags, and feedback log back to SalesIQ and service teams.',
      },
    ],
    industries: ['retail', 'financial-services', 'healthcare', 'education', 'logistics'],
    useCases: [
      {
        role: 'Head of Customer Experience',
        scenario: 'Handling high WhatsApp and web inquiry volumes across North America and Nigeria.',
        outcome: 'Delivers instant off-hours responses while preserving personal agent care for complex issues.',
      },
      {
        role: 'Service Operations Lead',
        scenario: 'Onboarding support agents faster across expanding product lines.',
        outcome: 'Provides agents with AI-summarized context and suggested approved replies.',
      },
    ],
    integrations: [
      'WhatsApp Business Platform & Voice Trunks',
      'Web360 & Existing Corporate Websites',
      'SalesIQ CRM & Ticketing Systems',
      'FlowAI Backend Action Triggers',
    ],
    deploymentOptions: [
      'Managed Omnichannel Cloud Workspace',
      'Knowledge Base Curation & Guardrail Setup',
      'Phased Pilot on Web Chat or WhatsApp First',
    ],
    securityCapabilities: [
      'Guardrails preventing unauthorized discounts, policy invention, or PII leakage',
      'Role-based agent permissions and encrypted transcript storage',
      'Private enterprise LLM inference with non-training data contracts',
    ],
    faqs: [
      {
        question: 'Can customers always reach a real human agent?',
        answer:
          'Yes. EngageAI is designed around clear escalation paths—both customer-requested ("talk to a person") and rule-triggered (billing disputes, complaints, or low confidence).',
      },
      {
        question: 'Can it integrate with WhatsApp Business?',
        answer:
          'Yes. EngageAI connects with official WhatsApp Business API channels alongside web chat and voice.',
      },
    ],
    relatedSlugs: ['salesiq', 'web360', 'flowai'],
  },

  // =========================================================================
  // 11. SALESIQ
  // =========================================================================
  {
    slug: 'salesiq',
    name: 'SalesIQ',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    tagline: 'CRM, lead qualification, structured outreach, pipeline, and forecasting.',
    category: 'ai-intelligence',
    categoryLabel: 'AI & Intelligence',
    featured: false,
    availability: 'early-access',
    deliveryModel: 'Configurable Enterprise Suite',
    ctaLabel: 'Request Information',
    shortDescription:
      'CRM, prospecting, lead qualification, outreach, pipeline and forecasting.',
    overview:
      'SalesIQ brings lead capture, structured qualification, multi-touch outreach, deal pipeline tracking, and revenue forecasting together so commercial teams convert inquiries into closed business consistently.',
    problemStatement:
      'High-value B2B inquiries often go cold when leads sit in scattered spreadsheets, follow-up relies on individual memory, and leadership lacks accurate visibility into pipeline health.',
    problemPoints: [
      'Slow follow-up on inbound demo and consultation requests',
      'Inconsistent qualification criteria across sales reps and regions',
      'Deals stalling in pipeline stages with no clear next action or owner',
      'Unreliable quarterly revenue forecasts based on guesswork',
    ],
    benefits: [
      {
        title: 'Faster Lead Response & Qualification',
        description:
          'Automatically route inbound inquiries to the right territory or product specialist with instant context.',
      },
      {
        title: 'Disciplined Pipeline Execution',
        description:
          'Standardize deal stages, next-step reminders, and stakeholder tracking across your sales team.',
      },
      {
        title: 'AI-Assisted Prospecting & Summaries',
        description:
          'Summarize call notes, draft tailored follow-ups, and prioritize active opportunities.',
      },
      {
        title: 'Grounded Revenue Forecasting',
        description:
          'View weighted pipeline coverage by product line, region, and expected close month.',
      },
    ],
    capabilities: [
      {
        title: 'Lead Capture & Qualification',
        description: 'Turn marketing traffic and referrals into qualified opportunities.',
        items: [
          'Direct integration with Web360 forms and campaign attribution',
          'Configurable lead scoring and territory/product routing',
          'Account enrichment and duplicate prevention',
        ],
      },
      {
        title: 'Pipeline & Outreach Workflows',
        description: 'Keep every active deal moving forward.',
        items: [
          'Visual Kanban and table pipeline views',
          'Structured email and follow-up sequence reminders',
          'Meeting notes, proposal tracking, and stakeholder maps',
        ],
      },
      {
        title: 'Commercial Forecasting & Analytics',
        description: 'Clear visibility for sales directors and executives.',
        items: [
          'Stage conversion rates and cycle-time reporting',
          'Monthly and quarterly forecast rollups',
          'Win/loss reason tracking to sharpen messaging',
        ],
      },
    ],
    conceptSteps: [
      {
        step: '01',
        title: 'Inbound or Outbound Capture',
        detail: 'Leads enter from Web360 demo forms, events, or prospecting lists.',
      },
      {
        step: '02',
        title: 'Qualification & Routing',
        detail: 'Inquiries are scored and assigned by region, industry, and product fit.',
      },
      {
        step: '03',
        title: 'Guided Deal Progression',
        detail: 'Reps track discovery, demos, proposals, and approvals in clear stages.',
      },
      {
        step: '04',
        title: 'Forecast & Onboarding Handoff',
        detail: 'Closed deals trigger delivery workflows cleanly in BusinessOS or FlowAI.',
      },
    ],
    industries: ['professional-services', 'retail', 'financial-services', 'construction', 'logistics'],
    useCases: [
      {
        role: 'VP of Sales / Commercial Director',
        scenario: 'Managing B2B sales pipelines across US, Canadian, and Nigerian territories.',
        outcome: 'Delivers clear weekly forecast accuracy and territory accountability.',
      },
      {
        role: 'Account Executive',
        scenario: 'Managing multi-stakeholder enterprise software and service proposals.',
        outcome: 'Keeps every demo follow-up, proposal, and stakeholder note in one record.',
      },
    ],
    integrations: [
      'Web360 & EngageAI Lead Capture',
      'Microsoft 365 & Gmail Calendar/Email Sync',
      'DocuSecure Proposal & Contract Sign-Off',
      'DataIQ Revenue Analytics',
    ],
    deploymentOptions: [
      'Configured Cloud CRM Workspace',
      'CRM Data Migration from HubSpot/Zoho/Spreadsheets',
      'Sales Playbook & Pipeline Design Advisory',
    ],
    securityCapabilities: [
      'Territory and rep-level record visibility controls',
      'Encrypted customer contact storage and GDPR/NDPA consent flags',
      'Full export and deletion support for privacy compliance requests',
    ],
    faqs: [
      {
        question: 'Can Macklemore migrate our existing contacts and deal history into SalesIQ?',
        answer:
          'Yes. We clean, deduplicate, and import existing CSV, HubSpot, or Zoho records as part of implementation.',
      },
      {
        question: 'Does SalesIQ support multi-currency deal values?',
        answer:
          'Yes. Opportunities can be logged in USD, CAD, NGN, or GBP with consolidated reporting.',
      },
    ],
    relatedSlugs: ['web360', 'engageai', 'dataiq'],
  },

  // =========================================================================
  // 12. DOCUSECURE
  // =========================================================================
  {
    slug: 'docusecure',
    name: 'DocuSecure',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=80',
    tagline: 'Controlled document access, contract workflows, retention, and e-signatures.',
    category: 'enterprise-management',
    categoryLabel: 'Enterprise Management',
    featured: false,
    availability: 'early-access',
    deliveryModel: 'Configurable Enterprise Suite',
    ctaLabel: 'Request Information',
    shortDescription:
      'Controlled document access, contract workflows, retention and electronic signature integration.',
    overview:
      'DocuSecure provides structured document governance—combining encrypted repository permissions, contract review and redline workflows, automated retention schedules, and legally traceable electronic signature integrations.',
    problemStatement:
      'Critical vendor contracts, NDAs, and compliance policies frequently live across personal desktops and shared drives with no standardized approval workflow, expiry alerts, or retention discipline.',
    problemPoints: [
      'Lost contract versions and unclear approval history prior to signing',
      'Missed auto-renewal or contract expiry deadlines costing unnecessary fees',
      'Over-exposed sensitive folders with no watermarking or view tracking',
      'No automated retention enforcement for regulatory compliance',
    ],
    benefits: [
      {
        title: 'Disciplined Contract Lifecycle',
        description:
          'Route drafts from legal review to commercial sign-off and e-signature without email bottlenecks.',
      },
      {
        title: 'Verifiable Access Governance',
        description:
          'Control who can view, download, or share confidential records with detailed audit logs.',
      },
      {
        title: 'Proactive Renewal & Expiry Alerts',
        description:
          'Receive automated advance reminders ahead of vendor renewals or compliance document expirations.',
      },
      {
        title: 'Automated Retention Schedules',
        description:
          'Enforce structured archival and disposal policies aligned with legal and privacy requirements.',
      },
    ],
    capabilities: [
      {
        title: 'Controlled Repository & Permissions',
        description: 'Keep confidential corporate records secure and searchable.',
        items: [
          'Folder and document-level RBAC permissions',
          'Full version history and check-in/check-out controls',
          'Comprehensive view, print, and download audit logs',
        ],
      },
      {
        title: 'Contract Workflows & E-Signature',
        description: 'Move agreements from template to executed record smoothly.',
        items: [
          'Standardized NDA, MSA, and vendor agreement templates',
          'Parallel and sequential internal review approvals',
          'Integrated electronic signature execution and certificate storage',
        ],
      },
      {
        title: 'Retention & Compliance Tracking',
        description: 'Maintain clean governance across regulatory jurisdictions.',
        items: [
          'Automated retention and disposal schedules by document class',
          'Renewal and obligation milestone alerts',
          'Legal hold capabilities for audit readiness',
        ],
      },
    ],
    conceptSteps: [
      {
        step: '01',
        title: 'Draft or Ingest',
        detail: 'Create an agreement from approved templates or upload third-party documents.',
      },
      {
        step: '02',
        title: 'Internal Review & Approval',
        detail: 'Legal, finance, and business owners sign off with full version tracking.',
      },
      {
        step: '03',
        title: 'E-Signature Execution',
        detail: 'Counterparties sign electronically with tamper-evident completion records.',
      },
      {
        step: '04',
        title: 'Vault Storage & Retention',
        detail: 'Executed agreements index automatically with renewal and retention rules.',
      },
    ],
    industries: ['financial-services', 'government', 'healthcare', 'construction', 'professional-services'],
    useCases: [
      {
        role: 'Legal & Compliance Team',
        scenario: 'Managing client MSAs, DPAs, vendor contracts, and corporate policies.',
        outcome: 'Centralizes every executed agreement with automated renewal reminders and audit logs.',
      },
      {
        role: 'Procurement & Vendor Management',
        scenario: 'Collecting signed vendor NDAs and compliance certificates before onboarding.',
        outcome: 'Accelerates vendor clearance while maintaining verifiable document records.',
      },
    ],
    integrations: [
      'BoardIntel Governance & Resolutions',
      'SalesIQ & People360 Contract Triggers',
      'FlowAI Approval & Extraction Pipelines',
      'Supported E-Signature Providers',
    ],
    deploymentOptions: [
      'Managed Encrypted Document Vault',
      'Private VPC Storage Integration',
      'Legacy Contract Digitization & Metadata Tagging',
    ],
    securityCapabilities: [
      'Encrypted storage at rest and TLS transmission for all document previews and downloads',
      'Time-stamped signature certificates and version-level audit history',
      'Granular external sharing controls with expiration dates',
    ],
    faqs: [
      {
        question: 'Can DocuSecure integrate with our existing e-signature tool?',
        answer:
          'Yes. DocuSecure supports native electronic signature workflows as well as integrations with established providers such as DocuSign or Adobe Sign.',
      },
      {
        question: 'Can we migrate contracts currently stored in SharePoint or Google Drive?',
        answer:
          'Yes. Macklemore assists with structured migration, metadata indexing, and retention tagging during onboarding.',
      },
    ],
    relatedSlugs: ['boardintel', 'flowai', 'secure360'],
  },
];

export function getProductBySlug(slug: string): ProductDefinition | undefined {
  return PRODUCTS_CATALOG.find((p) => p.slug === slug.toLowerCase());
}
