export interface IndustryDefinition {
  slug: string;
  name: string;
  shortDescription: string;
  overview: string;
  challenges: string[];
  capabilities: string[];
  outcomes: string[];
  recommendedProducts: string[];
  recommendedSolutions: string[];
  image: string;
}

export const INDUSTRIES_CATALOG: IndustryDefinition[] = [
  {
    slug: 'financial-services',
    name: 'Financial Services',
    shortDescription:
      'Governed workflows, board oversight, identity hardening, and unified intelligence for banks, fintechs, and insurers.',
    overview:
      'Financial institutions balance rapid digital service expectations with strict regulatory oversight, audit accountability, and data protection demands across every branch and channel.',
    challenges: [
      'Manual onboarding, KYC document handling, and compliance exception tracking',
      'Strict board, risk committee, and regulatory audit documentation requirements',
      'Siloed customer, transaction, and support channels slowing resolution times',
    ],
    capabilities: [
      'Auditable board governance and executive resolution tracking',
      'Automated onboarding, document extraction, and compliance workflows',
      'Partner-delivered identity hardening, monitoring, and backup governance',
      'Unified executive analytics across portfolios and branches',
    ],
    outcomes: [
      'Stronger governance and verifiable audit trails',
      'Faster customer onboarding and reduced operational friction',
      'Consistent security controls across distributed teams',
    ],
    recommendedProducts: ['boardintel', 'docusecure', 'flowai', 'secure360', 'dataiq'],
    recommendedSolutions: ['security', 'automation', 'data-intelligence'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=75',
  },
  {
    slug: 'construction',
    name: 'Construction',
    shortDescription:
      'End-to-end site reporting, budget discipline, contractor control, and fleet visibility for capital projects.',
    overview:
      'Construction firms, developers, and engineering contractors need tight coordination between field sites, quantity surveyors, procurement teams, and project owners to keep schedules and margins intact.',
    challenges: [
      'Cost overruns from untracked material requisitions and variation orders',
      'Delayed daily site reports and disconnected subcontractor paperwork',
      'Lack of real-time visibility across concurrent job sites and heavy equipment fleets',
    ],
    capabilities: [
      'Centralized schedules, BOQ budget controls, and daily field reporting',
      'Subcontractor compliance and milestone valuation workflows',
      'Controlled drawing, RFI, and contract approval repositories',
      'Connected vehicle and heavy-asset fleet tracking across sites',
    ],
    outcomes: [
      'Tighter budget control and earlier variance detection',
      'Standardized daily reporting from field to head office',
      'Clear accountability across contractors and suppliers',
    ],
    recommendedProducts: ['construct360', 'businessos', 'docusecure', 'fleetiq'],
    recommendedSolutions: ['digital-transformation', 'systems-integration', 'automation'],
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=75',
  },
  {
    slug: 'logistics',
    name: 'Logistics & Fleet',
    shortDescription:
      'Connected fleet telemetry, safety analytics, maintenance scheduling, and supply-chain automation.',
    overview:
      'Logistics operators, distribution fleets, and haulage companies depend on vehicle uptime, driver safety, route efficiency, and synchronized dispatch-to-billing documentation.',
    challenges: [
      'Unplanned vehicle breakdowns from missed preventive maintenance intervals',
      'Rising fuel costs, idle time, and limited driver safety visibility',
      'Manual waybill, proof-of-delivery, and carrier invoice reconciliation',
    ],
    capabilities: [
      'Live GPS tracking, geofencing, and supported AI dashcam safety alerts',
      'Mileage and engine-hour preventive maintenance scheduling',
      'Automated proof-of-delivery document extraction and billing sync',
      'Cross-depot utilization and route performance analytics',
    ],
    outcomes: [
      'Higher fleet uptime and safer driver behavior',
      'Faster billing cycles backed by automated document processing',
      'Clear visibility into total fleet cost and asset utilization',
    ],
    recommendedProducts: ['fleetiq', 'flowai', 'dataiq', 'businessos'],
    recommendedSolutions: ['automation', 'data-intelligence', 'systems-integration'],
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=75',
  },
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    shortDescription:
      'Integrated procurement, multi-depot inventory, workforce coordination, and production analytics.',
    overview:
      'Manufacturers require disciplined coordination across raw-material purchasing, warehouse stock accuracy, plant workforce management, and distribution logistics.',
    challenges: [
      'Production delays caused by inaccurate raw-material stock counts',
      'Manual vendor procurement approvals and disconnected ERP ledgers',
      'Limited cross-plant visibility into unit costs and downtime drivers',
    ],
    capabilities: [
      'Procurement approvals, vendor 3-way matching, and multi-warehouse stock control',
      'Automated supplier onboarding and quality/compliance document retention',
      'Shift workforce administration and safety certification tracking',
      'Unified plant, inventory, and margin analytics',
    ],
    outcomes: [
      'Reduced stockouts and tighter working-capital discipline',
      'Faster supplier coordination and invoice reconciliation',
      'Actionable operational visibility across facilities',
    ],
    recommendedProducts: ['businessos', 'flowai', 'dataiq', 'people360', 'fleetiq'],
    recommendedSolutions: ['systems-integration', 'automation', 'data-intelligence'],
    image:
      'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=800&q=75',
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    shortDescription:
      'Privacy-first operational workflows, appointment engagement, staff credentialing, and board oversight.',
    overview:
      'Healthcare providers, clinics, and medical networks must deliver responsive patient communication and smooth administrative operations while enforcing strict privacy and access safeguards.',
    challenges: [
      'High administrative overhead across patient scheduling, referrals, and intake',
      'Managing staff certifications, shift rosters, and clinical governance documents',
      'Protecting sensitive patient and organizational records against cyber threats',
    ],
    capabilities: [
      'Omnichannel patient inquiry and appointment coordination with human handoff',
      'Controlled document retention and executive/clinical board governance',
      'Workforce credential tracking and onboarding workflows',
      'Partner-delivered endpoint protection and access governance',
    ],
    outcomes: [
      'Reduced administrative workload on clinical and front-desk teams',
      'Stronger privacy safeguards and controlled record access',
      'More responsive patient communication across channels',
    ],
    recommendedProducts: ['engageai', 'secure360', 'docusecure', 'people360', 'boardintel'],
    recommendedSolutions: ['security', 'automation', 'digital-transformation'],
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=75',
  },
  {
    slug: 'education',
    name: 'Education',
    shortDescription:
      'Admissions pipelines, digital portals, institutional governance, and workforce AI enablement.',
    overview:
      'Universities, colleges, and training institutions need responsive admissions experiences, organized staff and faculty administration, secure institutional governance, and practical AI adoption programs.',
    challenges: [
      'Fragmented prospective student inquiries across web forms, WhatsApp, and email',
      'Manual onboarding and record management for academic and administrative staff',
      'Need for structured institutional AI policies and faculty upskilling',
    ],
    capabilities: [
      'Integrated institutional web portals, booking, and student inquiry pipelines',
      'Omnichannel admissions support across web chat and WhatsApp',
      'Governing council board packs and controlled policy repositories',
      'Institutional AI education and workforce transformation programs',
    ],
    outcomes: [
      'Faster prospective student response and enrollment conversion',
      'Streamlined campus administration and HR coordination',
      'Responsible, institution-wide AI literacy and governance',
    ],
    recommendedProducts: ['web360', 'engageai', 'people360', 'boardintel'],
    recommendedSolutions: ['advisory-implementation', 'digital-transformation', 'automation'],
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=75',
  },
  {
    slug: 'government',
    name: 'Government & Public Sector',
    shortDescription:
      'Transparent procurement, auditable records, fleet oversight, and secure digital citizen portals.',
    overview:
      'Public agencies, ministries, and parastatals require transparent audit trails, strict data sovereignty and privacy alignment, reliable asset oversight, and accessible citizen service portals.',
    challenges: [
      'Paper-bound approvals slowing public service delivery and procurement',
      'Need for strict document retention, audit trails, and access accountability',
      'Managing public vehicle fleets, infrastructure works, and cybersecurity posture',
    ],
    capabilities: [
      'Auditable committee governance, resolutions, and controlled policy archives',
      'Digitized procurement, contract tracking, and capital project oversight',
      'Public-sector fleet telemetry and preventive maintenance management',
      'Accessible web portals and partner-delivered infrastructure hardening',
    ],
    outcomes: [
      'Transparent, auditable internal workflows and approvals',
      'Improved asset accountability and service responsiveness',
      'Stronger alignment with NDPA and public-sector security standards',
    ],
    recommendedProducts: ['boardintel', 'docusecure', 'construct360', 'fleetiq', 'secure360'],
    recommendedSolutions: ['security', 'digital-transformation', 'advisory-implementation'],
    image:
      'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=75',
  },
  {
    slug: 'energy',
    name: 'Energy & Utilities',
    shortDescription:
      'Capital project control, field fleet safety, infrastructure security, and operational analytics.',
    overview:
      'Energy producers, power distributors, and utility contractors operate capital-intensive infrastructure across dispersed field sites where safety, asset uptime, and governance are paramount.',
    challenges: [
      'Coordinating field engineering crews, service vehicles, and site contractors',
      'Managing high-value procurement, compliance records, and safety incidents',
      'Hardening operational IT identities and remote access across field sites',
    ],
    capabilities: [
      'Field project scheduling, daily site reporting, and contractor tracking',
      'Fleet safety analytics, dashcam integration, and maintenance control',
      'Identity hardening, monitoring, and resilient backup architecture',
      'Cross-asset operational intelligence and variance reporting',
    ],
    outcomes: [
      'Improved field safety visibility and equipment uptime',
      'Tighter capital project and contractor cost governance',
      'Resilient operational infrastructure across remote locations',
    ],
    recommendedProducts: ['construct360', 'fleetiq', 'secure360', 'businessos', 'dataiq'],
    recommendedSolutions: ['security', 'cloud-infrastructure', 'systems-integration'],
    image:
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=75',
  },
  {
    slug: 'retail',
    name: 'Retail & Commerce',
    shortDescription:
      'Unified e-commerce, omnichannel customer support, CRM growth, and multi-branch stock control.',
    overview:
      'Retailers, consumer brands, and multi-branch merchants thrive on seamless online-to-offline experiences, accurate inventory replenishment, and instant customer support.',
    challenges: [
      'Disconnected online storefronts, WhatsApp orders, and warehouse stock counts',
      'Slow responses to customer order inquiries across messaging channels',
      'Manual sales follow-ups and fragmented marketing attribution',
    ],
    capabilities: [
      'Integrated web storefronts, booking, commerce, and lead capture',
      '24/7 AI-assisted WhatsApp & chat support with live agent escalation',
      'Multi-branch stock control, vendor purchasing, and accounting sync',
      'Customer lifecycle CRM and sales trend analytics',
    ],
    outcomes: [
      'Higher online conversion and faster customer support resolution',
      'Accurate inventory visibility preventing overselling or stockouts',
      'Unified customer data fueling repeat revenue',
    ],
    recommendedProducts: ['web360', 'engageai', 'salesiq', 'businessos', 'dataiq'],
    recommendedSolutions: ['digital-transformation', 'automation', 'data-intelligence'],
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=75',
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    shortDescription:
      'Client pipeline management, contract automation, workforce utilization, and digital presence.',
    overview:
      'Advisory firms, legal practices, consultancies, and agencies rely on authoritative digital presence, disciplined client pipelines, rapid NDA/MSA execution, and streamlined team operations.',
    challenges: [
      'Manual proposal, NDA, and engagement letter workflows delaying project kickoffs',
      'Inconsistent lead tracking and partner-level pipeline visibility',
      'Disconnected client portals, time/project tracking, and invoicing',
    ],
    capabilities: [
      'Conversion-ready corporate web presence and consultation booking',
      'Structured B2B CRM, pipeline forecasting, and client onboarding automation',
      'Controlled contract lifecycle workflows and electronic signatures',
      'Workforce onboarding, leave, and performance administration',
    ],
    outcomes: [
      'Shorter proposal-to-engagement turnaround times',
      'Consistent client intake and professional service delivery',
      'Clean governance over confidential client agreements',
    ],
    recommendedProducts: ['web360', 'salesiq', 'docusecure', 'people360', 'flowai'],
    recommendedSolutions: ['automation', 'advisory-implementation', 'managed-technology'],
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=75',
  },
];

export function getIndustryBySlug(slug: string): IndustryDefinition | undefined {
  return INDUSTRIES_CATALOG.find((ind) => ind.slug === slug.toLowerCase());
}
