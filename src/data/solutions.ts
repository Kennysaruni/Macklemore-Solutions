export interface SolutionDefinition {
  slug: string;
  title: string;
  shortDescription: string;
  tagline: string;
  overview: string;
  existingRoute?: string;
  deliveryStages: { stage: string; detail: string }[];
  challenges: string[];
  capabilities: string[];
  outcomes: string[];
  relatedProducts: string[];
  relatedIndustries: string[];
  image: string;
}

export const SOLUTIONS_CATALOG: SolutionDefinition[] = [
  {
    slug: 'automation',
    title: 'AI & Automation',
    image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&w=900&q=80',
    shortDescription:
      'Workflow orchestration, intelligent document processing, and autonomous operational pipelines.',
    tagline: 'Eliminate manual bottlenecks with reliable, human-governed automation systems.',
    overview:
      'Macklemore Solutions designs and deploys AI-driven workflow infrastructure that connects your existing business systems, automates repetitive approvals and document handling, and keeps human oversight where judgment matters.',
    existingRoute: '/solutions/automation',
    deliveryStages: [
      { stage: 'Advisory', detail: 'Process mining and ROI-prioritized automation roadmapping.' },
      { stage: 'Implementation', detail: 'Custom workflow orchestration, AI extraction, and API integration.' },
      { stage: 'Managed Operations', detail: 'Continuous monitoring, exception handling, and model governance.' },
    ],
    challenges: [
      'Manual data re-entry across email, spreadsheets, CRM, and finance tools',
      'Slow multi-department approvals lacking SLA tracking',
      'Fragile point-to-point scripts that break silently when APIs change',
    ],
    capabilities: [
      'End-to-end approval orchestration and exception routing',
      'Intelligent invoice, PO, and form document processing',
      'Enterprise AI agent workflows with strict guardrails',
    ],
    outcomes: [
      'Significant reduction in manual processing cycles',
      'Consistent, auditable execution across departments',
      'Staff freed from repetitive copy-paste administration',
    ],
    relatedProducts: ['flowai', 'engageai', 'salesiq'],
    relatedIndustries: ['financial-services', 'logistics', 'healthcare', 'professional-services'],
  },
  {
    slug: 'security',
    title: 'Cybersecurity & Privacy',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
    shortDescription:
      'Identity governance, endpoint protection with vetted partners, and regulatory privacy readiness.',
    tagline: 'Harden enterprise infrastructure and align operations with modern data protection laws.',
    overview:
      'We help institutions close identity vulnerabilities, deploy partner-delivered endpoint and monitoring protections, establish verified backup recovery, and operationalize NDPA and PIPEDA privacy safeguards.',
    existingRoute: '/solutions/security',
    deliveryStages: [
      { stage: 'Advisory', detail: 'Baseline posture audits, gap analysis, and privacy governance mapping.' },
      { stage: 'Implementation', detail: 'Identity hardening (SSO/MFA), partner EDR rollout, and backup isolation.' },
      { stage: 'Managed Operations', detail: 'Scheduled access reviews, recovery drills, and security oversight.' },
    ],
    challenges: [
      'Over-privileged accounts and inconsistent MFA coverage across hybrid staff',
      'Untested backups vulnerable to ransomware or accidental loss',
      'Complex compliance obligations across US, Canadian, and Nigerian jurisdictions',
    ],
    capabilities: [
      'Zero-trust identity & access governance (SSO, RBAC, conditional access)',
      'Partner-delivered EDR/MDR endpoint and threat monitoring',
      'Data retention, encryption, and breach-readiness governance',
    ],
    outcomes: [
      'Reduced attack surface across remote and office environments',
      'Verifiable security controls ready for institutional and regulatory scrutiny',
      'Documented recovery readiness for business continuity',
    ],
    relatedProducts: ['secure360', 'docusecure', 'boardintel'],
    relatedIndustries: ['financial-services', 'healthcare', 'government', 'energy'],
  },
  {
    slug: 'cloud-infrastructure',
    title: 'Cloud & IT Infrastructure',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
    shortDescription:
      'Resilient cloud architecture, hybrid environments, networking, and dependable uptime engineering.',
    tagline: 'Modernize foundational IT infrastructure for performance, security, and predictable scale.',
    overview:
      'Macklemore architects, migrates, and stabilizes cloud and hybrid infrastructure—ensuring your core business applications run on reliable, properly governed compute, storage, and identity foundations.',
    deliveryStages: [
      { stage: 'Advisory', detail: 'Infrastructure audit, cloud readiness assessment, and cost modeling.' },
      { stage: 'Implementation', detail: 'Structured workload migration, network segmentation, and IaC setup.' },
      { stage: 'Managed Operations', detail: 'Uptime monitoring, patch hygiene, and resource cost optimization.' },
    ],
    challenges: [
      'Aging on-premise servers creating single points of failure',
      'Unpredictable cloud spend from unmonitored test and production workloads',
      'Slow provisioning of secure environments for new regional teams',
    ],
    capabilities: [
      'Cloud migration and hybrid architecture (AWS, Azure, GCP)',
      'Network segmentation, VPN/Zero-Trust remote access, and CDN edge delivery',
      'Automated backup policies and disaster recovery engineering',
    ],
    outcomes: [
      'Higher application availability across distributed offices',
      'Transparent cloud cost governance and right-sized capacity',
      'Repeatable, documented infrastructure configuration',
    ],
    relatedProducts: ['secure360', 'web360', 'businessos'],
    relatedIndustries: ['financial-services', 'logistics', 'education', 'government'],
  },
  {
    slug: 'systems-integration',
    title: 'Systems Integration',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    shortDescription:
      'Unify ERP, CRM, HR, telematics, and legacy databases into one synchronized architecture.',
    tagline: 'Eliminate data silos by connecting the software systems your organization already relies on.',
    overview:
      'Enterprise value is lost when critical systems cannot talk to each other. We engineer reliable API, webhook, and middleware integrations that synchronize operational, customer, and financial data seamlessly.',
    deliveryStages: [
      { stage: 'Advisory', detail: 'System landscape mapping, data contract design, and bottleneck discovery.' },
      { stage: 'Implementation', detail: 'Fault-tolerant API bridges, ETL pipelines, and legacy system connectors.' },
      { stage: 'Managed Operations', detail: 'Dead-letter monitoring, schema updates, and throughput assurance.' },
    ],
    challenges: [
      'Sales, inventory, and finance operating on inconsistent customer and SKU records',
      'Legacy industry tools lacking modern webhooks or real-time APIs',
      'Fragile manual CSV imports breaking downstream reporting',
    ],
    capabilities: [
      'Bidirectional CRM, ERP, payroll, and banking integrations',
      'Event-driven middleware and retry-resilient sync workers',
      'Legacy database and SFTP modernization bridges',
    ],
    outcomes: [
      'Eliminates duplicate data entry across departments',
      'Real-time operational consistency between field and finance teams',
      'Extends the lifespan of essential existing software investments',
    ],
    relatedProducts: ['flowai', 'dataiq', 'businessos'],
    relatedIndustries: ['manufacturing', 'logistics', 'retail', 'construction'],
  },
  {
    slug: 'digital-transformation',
    title: 'Digital Transformation',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
    shortDescription:
      'End-to-end modernization of paper-heavy workflows, customer portals, and core operations.',
    tagline: 'Move from fragmented manual processes to cohesive, product-led digital execution.',
    overview:
      'We partner with leadership teams to modernize high-friction operational pillars—replacing paper approvals, email-driven coordination, and disconnected customer journeys with integrated digital platforms.',
    deliveryStages: [
      { stage: 'Advisory', detail: 'Executive alignment, operational prioritization, and phased roadmap.' },
      { stage: 'Implementation', detail: 'Platform deployment, workflow digitization, and change management.' },
      { stage: 'Managed Operations', detail: 'Adoption tracking, user enablement, and iterative enhancement.' },
    ],
    challenges: [
      'Core operational approvals and client interactions stuck in manual paper or chat loops',
      'Low staff adoption after prior unsuccessful software rollouts',
      'Disjointed customer experience across web, mobile, and branch channels',
    ],
    capabilities: [
      'Digital customer portals, web commerce, and omnichannel service delivery',
      'Paperless board, contract, HR, and field site workflows',
      'Structured change management and staff onboarding',
    ],
    outcomes: [
      'Faster turnaround times for customers and internal teams',
      'Higher staff adoption driven by practical, role-fit workflows',
      'Measurable operational visibility for leadership',
    ],
    relatedProducts: ['web360', 'boardintel', 'construct360', 'people360'],
    relatedIndustries: ['construction', 'government', 'education', 'retail'],
  },
  {
    slug: 'managed-technology',
    title: 'Managed Technology',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
    shortDescription:
      'Ongoing platform administration, monitoring, user support, and continuous optimization.',
    tagline: 'Dependable post-deployment stewardship so your technology keeps delivering value.',
    overview:
      'Deploying enterprise software is only step one. Macklemore provides structured SLA-backed support, platform administration, integration maintenance, and partner coordination so internal teams stay focused on core business.',
    deliveryStages: [
      { stage: 'Advisory', detail: 'Support tier structuring, SLA definition, and runbook handoff.' },
      { stage: 'Implementation', detail: 'Monitoring telemetry setup, ticketing integration, and admin onboarding.' },
      { stage: 'Managed Operations', detail: 'Proactive issue resolution, release updates, and quarterly reviews.' },
    ],
    challenges: [
      'Systems degrading over time after initial project consultants leave',
      'Lack of internal bandwidth to manage permissions, updates, and user support',
      'Delayed escalation when third-party cloud or vendor tools change',
    ],
    capabilities: [
      'Dedicated administrative support and user helpdesk escalation',
      'Proactive health checks, backups, and security patch verification',
      'Quarterly system optimization and roadmap alignment',
    ],
    outcomes: [
      'Sustained platform reliability and user satisfaction',
      'Predictable operational support costs across North America and West Africa',
      'Continuous alignment between business changes and system configuration',
    ],
    relatedProducts: ['secure360', 'web360', 'flowai'],
    relatedIndustries: ['financial-services', 'healthcare', 'professional-services', 'retail'],
  },
  {
    slug: 'data-intelligence',
    title: 'Data Intelligence',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    shortDescription:
      'Data warehousing, standardized KPI governance, executive dashboards, and forecasting.',
    tagline: 'Turn fragmented operational records into reliable, timely executive intelligence.',
    overview:
      'We design governed data architectures that clean, unify, and model data across your operational tools—delivering single-source-of-truth KPI reporting and practical predictive forecasting.',
    deliveryStages: [
      { stage: 'Advisory', detail: 'KPI harmonization workshops and source data quality audits.' },
      { stage: 'Implementation', detail: 'Automated ETL pipelines, warehouse modeling, and BI dashboards.' },
      { stage: 'Managed Operations', detail: 'Pipeline reliability monitoring and new metric iteration.' },
    ],
    challenges: [
      'Conflicting revenue or operations figures across departmental spreadsheets',
      'Days spent compiling weekly and monthly executive reporting decks',
      'Lack of forward-looking visibility into utilization, churn, or spend',
    ],
    capabilities: [
      'Governed data warehouse design and automated ingestion pipelines',
      'Executive, financial, fleet, and commercial BI dashboards',
      'Forecasting models and automated variance alerts',
    ],
    outcomes: [
      'Consistent, trusted KPIs across leadership and operations',
      'Faster management decision cycles without manual spreadsheet prep',
      'Early visibility into operational bottlenecks and growth opportunities',
    ],
    relatedProducts: ['dataiq', 'fleetiq', 'salesiq'],
    relatedIndustries: ['financial-services', 'logistics', 'retail', 'manufacturing'],
  },
  {
    slug: 'advisory-implementation',
    title: 'Advisory & Implementation',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
    shortDescription:
      'Technology strategy, architecture blueprints, vendor evaluation, and workforce AI training.',
    tagline: 'Pragmatic strategy paired with disciplined execution and institutional training.',
    overview:
      'Before writing code or purchasing licenses, organizations need clear architecture and business alignment. Our advisory and implementation practice guides leadership from discovery and vendor evaluation through deployment and AI workforce enablement.',
    existingRoute: '/solutions/ai-education',
    deliveryStages: [
      { stage: 'Advisory', detail: 'Operational audits, build-vs-buy guidance, and governance design.' },
      { stage: 'Implementation', detail: 'Phased rollout management, UAT validation, and executive training.' },
      { stage: 'Managed Operations', detail: 'Post-launch enablement workshops and capability maturity reviews.' },
    ],
    challenges: [
      'Purchasing overlapping SaaS tools without an integrated architecture plan',
      'AI pilots stalling between proof-of-concept and secure production deployment',
      'Workforce uncertainty around practical, safe AI adoption',
    ],
    capabilities: [
      'Enterprise architecture reviews and technology selection advisory',
      'Structured program delivery, data migration, and UAT orchestration',
      'Executive AI literacy seminars and role-based workforce training',
    ],
    outcomes: [
      'Clear, phased transformation roadmaps tied to business outcomes',
      'Confident teams equipped to operate new tools safely',
      'Lower implementation risk and faster time to operational value',
    ],
    relatedProducts: ['boardintel', 'flowai', 'businessos'],
    relatedIndustries: ['education', 'government', 'professional-services', 'financial-services'],
  },
];

export function getSolutionBySlug(slug: string): SolutionDefinition | undefined {
  return SOLUTIONS_CATALOG.find((s) => s.slug === slug.toLowerCase());
}
