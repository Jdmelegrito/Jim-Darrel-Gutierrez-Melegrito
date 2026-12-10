export type RoleTrackId =
  | 'all'
  | 'sales-engineer'
  | 'web-ai-builder'
  | 'b2b-sales'
  | 'non-voice-va'
  | 'dog-breeder';

export interface RoleTrack {
  id: RoleTrackId;
  label: string;
  shortLabel: string;
  headline: string;
  executivePitch: string;
  primaryMetrics: { value: string; label: string; context: string }[];
  featuredSkillCategoryIds: string[];
}

export interface TimelineSubTrack {
  id: string;
  title: string;
  roleTrack: RoleTrackId;
  description: string;
}

export interface TimelineEntry {
  id: string;
  index: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  tracks: RoleTrackId[];
  summary?: string;
  bullets: string[];
  subTracks?: TimelineSubTrack[];
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  category: string;
  shortSummary: string;
  tracks: RoleTrackId[];
  featuredSpan?: boolean;
  imageUrl?: string;
  schematicType?: 'fitness-portal' | 'b2b-automation';
  clientContext: string;
  challenge: string;
  architectureAndSolution: string[];
  deliverables: string[];
  outcomeMetric: string;
  techStack: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  tracks: RoleTrackId[];
  skills: {
    name: string;
    context: string;
    tracks: RoleTrackId[];
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuerOrFocus: string;
  date: string;
  tracks: RoleTrackId[];
}

export interface CharacterReference {
  id: string;
  name: string;
  title: string;
  organization: string;
  phone: string;
}

export const EXECUTIVE_PROFILE = {
  name: 'Jim Darrel G. Melegrito',
  degreeTag: 'B.S. in Computer Engineering',
  headline:
    'Product Sales Engineer | Full-Stack Web Developer & AI Systems Builder | B2B Sales Executive | Non-Voice Virtual Assistant | Independent Dog Breeder',
  subheadline:
    'Computer Engineering graduate bridging technical solution selling, full-stack web & AI automation systems, remote digital operations, and independent canine breeding operations.',
  locations: [
    'Mandaluyong City, Metro Manila',
    'Cauayan City, Isabela, Philippines',
  ],
  locationLine:
    'Mandaluyong City, Metro Manila & Cauayan City, Isabela, Philippines',
  email: 'jimdarrelmelegrito@gmail.com',
  phones: ['(+63) 908 128 0724', '(+63) 961 003 8479'],
  phoneLine: '(+63) 908 128 0724 / (+63) 961 003 8479',
  portraitPrimary: '/portrait.png',
  education: {
    degree: 'Bachelor of Science in Computer Engineering',
    institution:
      'University of Perpetual Help System Laguna – Isabela Campus',
    period: '2013 – 2018',
  },
};

export const ROLE_TRACKS: RoleTrack[] = [
  {
    id: 'all',
    label: 'All / Full Profile',
    shortLabel: 'Full Profile',
    headline:
      'Multidisciplinary Engineer, Technical Sales Specialist & Digital Systems Builder',
    executivePitch:
      'Complete executive dossier spanning industrial instrumentation & construction steel sales engineering, full-stack web and AI workflow development, B2B revenue acquisition, asynchronous virtual operations, and selective canine breeding.',
    primaryMetrics: [
      {
        value: '7+ Years',
        label: 'Technical & Industrial Experience',
        context: 'Plant utilities, instrumentation & construction steel',
      },
      {
        value: '10+ Systems',
        label: 'Production Web & AI Deployments',
        context: 'Full-stack portals, booking engines & n8n/Claude pipelines',
      },
      {
        value: '50+ Decks',
        label: 'Executive Presentations Built',
        context: 'Up to +30% measurable client & audience engagement lift',
      },
      {
        value: '5 Tracks',
        label: 'Integrated Capability Pillars',
        context: 'Engineering sales, software, B2B growth, VA ops & kennel management',
      },
    ],
    featuredSkillCategoryIds: [
      'sales-account',
      'web-ai-design',
      'va-productivity',
      'engineering-plant',
      'kennel-operations',
    ],
  },
  {
    id: 'sales-engineer',
    label: 'Sales Engineer (Industrial Instrumentation & Construction Steel)',
    shortLabel: 'Sales Engineer',
    headline:
      'Technical Solution Selling across Industrial Instrumentation, Calibration & Structural Steel',
    executivePitch:
      'Hands-on Computer Engineer and former plant utilities operator translating complex site conditions into precise bills of materials, instrumentation specifications, calibration schedules, and commercial quotations.',
    primaryMetrics: [
      {
        value: 'GYMA & DN Steel',
        label: 'Industrial & Construction B2B',
        context: 'Testing/calibration instruments & structural steel packages',
      },
      {
        value: '4+ Years',
        label: 'Plant Utilities & Maintenance Foundation',
        context: 'Boilers, compressors, refrigeration, PLC/HMI & pump systems',
      },
      {
        value: 'End-to-End',
        label: 'Consultative Take-Off to Fulfillment',
        context: 'Site audits, live demos, compliance docs & calibration logistics',
      },
      {
        value: '6 Certs',
        label: 'Industrial & Automation Credentials',
        context: 'Siemens PLC/HMI/VFD, Pumps 101, Boilers & Motor Control',
      },
    ],
    featuredSkillCategoryIds: ['sales-account', 'engineering-plant'],
  },
  {
    id: 'web-ai-builder',
    label: 'Web Developer & AI Systems Builder',
    shortLabel: 'Web & AI Builder',
    headline:
      'Full-Stack Web Applications, Booking Engines & AI Workflow Automation',
    executivePitch:
      'Architecting responsive commercial web platforms, real-time financial/match dashboards, 24/7 booking portals, and autonomous lead-routing workflows powered by React, TypeScript, n8n, Claude, and Base44.',
    primaryMetrics: [
      {
        value: '7 Featured',
        label: 'Commercial Web & Automation Systems',
        context: 'Hospitality, healthcare, F&B, clean energy & billiards telemetry',
      },
      {
        value: 'n8n + Claude',
        label: 'AI Workflow & Lead Automation',
        context: 'Automated qualification, CRM routing & Notion synchronization',
      },
      {
        value: '24/7 Ready',
        label: 'Self-Service Booking & Commerce',
        context: 'Direct WhatsApp ordering, solar calculators & resort calendars',
      },
      {
        value: 'B.S. CpE',
        label: 'Computer Engineering Foundation',
        context: 'Systems architecture, logic design & hardware-software integration',
      },
    ],
    featuredSkillCategoryIds: ['web-ai-design', 'va-productivity'],
  },
  {
    id: 'b2b-sales',
    label: 'B2B Sales Executive',
    shortLabel: 'B2B Sales Executive',
    headline:
      'Consultative Outbound Prospecting, Pipeline Architecture & Commercial Closing',
    executivePitch:
      'Driving B2B revenue growth across industrial, hospitality, construction, and commercial service accounts through disciplined pipeline management in Salesforce and GoHighLevel, high-converting proposal decks, and technical authority.',
    primaryMetrics: [
      {
        value: '+30% Lift',
        label: 'Pitch & Proposal Engagement',
        context: 'Across 50+ custom B2B presentation decks and visual suites',
      },
      {
        value: 'Multi-Sector',
        label: 'Commercial & Industrial Accounts',
        context: 'Contractors, developers, architects, plants & hospitality groups',
      },
      {
        value: 'CRM Native',
        label: 'Salesforce & GoHighLevel Execution',
        context: 'Structured lead qualification, follow-up cadences & deal tracking',
      },
      {
        value: 'Full-Cycle',
        label: 'Prospecting to After-Sales Retention',
        context: 'Cold outreach, technical scoping, negotiation & fulfillment',
      },
    ],
    featuredSkillCategoryIds: ['sales-account', 'va-productivity'],
  },
  {
    id: 'non-voice-va',
    label: 'Non-Voice Virtual Assistant',
    shortLabel: 'Non-Voice VA',
    headline:
      'Asynchronous Digital Operations, CRM Administration & Notion Workspace Architecture',
    executivePitch:
      'Reliable, systems-driven non-voice operations partner managing Salesforce and GoHighLevel databases, building custom Notion operating systems, executing lead-gen and email campaigns, and producing high-impact visual assets.',
    primaryMetrics: [
      {
        value: '50+ Decks',
        label: 'Custom Presentations & Visual Assets',
        context: 'Up to 30% improvement in client & stakeholder engagement',
      },
      {
        value: 'CRM + Notion',
        label: 'Structured Workspace Architecture',
        context: 'Salesforce, GoHighLevel, Notion SOPs & automated trackers',
      },
      {
        value: '100% Async',
        label: 'Non-Voice Back-Office Execution',
        context: 'Email marketing, chat support, lead research & YouTube SEO',
      },
      {
        value: 'Nov 2025',
        label: 'The VA Bar Certified Specialist',
        context: 'Intermediate Freelancing & Digital Operations Course graduate',
      },
    ],
    featuredSkillCategoryIds: ['va-productivity', 'web-ai-design'],
  },
  {
    id: 'dog-breeder',
    label: 'Dog Breeder & Kennel Operator',
    shortLabel: 'Dog Breeder & Kennel',
    headline:
      'Selective Bloodline Pairing, Canine Conditioning & Ethical Kennel Operations',
    executivePitch:
      'Managing end-to-end independent canine breeding operations with disciplined engineering rigor—covering genetics-informed bloodline selection, structured maternal and neonatal protocols, health documentation, and responsible buyer screening.',
    primaryMetrics: [
      {
        value: 'End-to-End',
        label: 'Canine Breeding & Whelping Care',
        context: 'Selective pairing, conditioning, neonatal care & socialization',
      },
      {
        value: '100% Logged',
        label: 'Health & Vaccination Traceability',
        context: 'Structured deworming, immunization & veterinary health records',
      },
      {
        value: 'Vetted Homes',
        label: 'Buyer Screening & After-Care Advisory',
        context: 'Strict placement interviews & ongoing nutrition/care guidance',
      },
      {
        value: '2023 – 2025+',
        label: 'Independent Kennel Operations',
        context: 'Disciplined biosecurity, facility hygiene & conditioning protocols',
      },
    ],
    featuredSkillCategoryIds: ['kennel-operations'],
  },
];

export const CAREER_TIMELINE: TimelineEntry[] = [
  {
    id: 'gyma-instruments',
    index: '01',
    role: 'Product Sales Engineer',
    organization: 'GYMA Instruments Corporation',
    period: 'August 5, 2026 – Present',
    location: 'Metro Manila, Philippines',
    tracks: ['all', 'sales-engineer', 'b2b-sales'],
    bullets: [
      'Drive new business acquisition for testing, measurement, monitoring, and calibration instruments across industrial and hospitality sectors.',
      'Conduct client meetings, site visits, product demonstrations, and consultative technical assessments.',
      'Prepare quotations, technical proposals, and compliance documentation for temperature/humidity meters, data loggers, thermal imagers, gas detectors, pressure instruments, and calibration equipment.',
      'Coordinate with internal teams on availability, pricing, calibration scheduling, and order fulfillment.',
    ],
  },
  {
    id: 'dn-steel',
    index: '02',
    role: 'Sales Engineer',
    organization: 'DN Steel Marketing, Inc.',
    period: 'November 2025 – August 3, 2026',
    location: 'Philippines',
    tracks: ['all', 'sales-engineer', 'b2b-sales'],
    bullets: [
      'Developed commercial and industrial construction accounts by promoting roofing, insulation, and structural steel products to contractors, developers, architects, and engineers.',
      'Conducted on-site project assessments to deliver accurate material take-offs, cost estimates, and technical specifications.',
      'Coordinated with production, logistics, and project teams for timely delivery and provided after-sales technical support.',
    ],
  },
  {
    id: 'independent-specialist',
    index: '03',
    role: 'Independent Multi-Role Specialist & Entrepreneur',
    organization: 'Independent Practice & Venture Operations',
    period: '2023 – November 2025',
    location: 'Remote & Cauayan City, Isabela / Metro Manila',
    tracks: [
      'all',
      'sales-engineer',
      'web-ai-builder',
      'b2b-sales',
      'non-voice-va',
      'dog-breeder',
    ],
    summary:
      'Operated independently across five specialized tracks combining remote digital services, technical sales, and kennel management:',
    bullets: [
      'Delivered full-stack web platforms, AI workflow automations, and asynchronous CRM operations for commercial clients.',
      'Executed independent engineering product scoping, B2B outbound pipeline generation, and selective canine kennel operations.',
    ],
    subTracks: [
      {
        id: 'sub-web-dev',
        title: 'Web Developer (Freelance & Independent Builder)',
        roleTrack: 'web-ai-builder',
        description:
          'Designed, built, and deployed responsive full-stack web applications, online reservation portals, and digital ordering systems for clinics, resorts, and commercial businesses, integrating AI workflow automations (n8n, Claude, Base44).',
      },
      {
        id: 'sub-non-voice-va',
        title: 'Non-Voice Virtual Assistant (Digital Operations & Admin Support)',
        roleTrack: 'non-voice-va',
        description:
          'Delivered asynchronous back-office support for remote clients, managing CRM databases (Salesforce, GoHighLevel), building Notion workspaces, running email marketing and lead generation campaigns, and designing 50+ presentation decks and visual assets.',
      },
      {
        id: 'sub-freelance-se',
        title: 'Freelance Sales Engineer',
        roleTrack: 'sales-engineer',
        description:
          'Provided independent technical product scoping, specification matching, and quotation preparation for engineering and construction supply inquiries.',
      },
      {
        id: 'sub-b2b-exec',
        title: 'B2B Sales Executive',
        roleTrack: 'b2b-sales',
        description:
          'Executed outbound prospecting, lead qualification, proposal pitching, and deal closing across commercial service accounts with structured pipeline tracking.',
      },
      {
        id: 'sub-dog-breeder',
        title: 'Dog Breeder & Kennel Operator',
        roleTrack: 'dog-breeder',
        description:
          'Managed end-to-end canine breeding operations, including selective bloodline pairing, conditioning and nutrition programs, whelping and neonatal care, health/vaccination tracking, and buyer screening.',
      },
    ],
  },
  {
    id: 'east-pacific-star',
    index: '04',
    role: 'Packaging Operator / Utilities Operator',
    organization: 'East Pacific Star Bottlers Phils., Inc.',
    period: 'May 2019 – 2023',
    location: 'Cauayan City, Isabela, Philippines',
    tracks: ['all', 'sales-engineer'],
    bullets: [
      'Operated and monitored bottle washers, fillers, carton packers, steam boilers, air compressors, refrigeration systems, generator sets, and deep-well/fire pumps.',
      'Executed preventive maintenance and mechanical/electrical troubleshooting to minimize downtime and uphold safety and quality standards.',
      'Maintained calibration logs, energy efficiency metrics, and equipment performance records.',
    ],
  },
  {
    id: 'yamaha-guanzon',
    index: '05',
    role: 'Service Advisor',
    organization: 'United Excelsior Marketing Inc. (Yamaha Guanzon)',
    period: 'July 2018 – September 2018',
    location: 'Philippines',
    tracks: ['all', 'sales-engineer', 'b2b-sales'],
    bullets: [
      'Assessed customer requests and vehicle concerns, recommending targeted diagnostic and maintenance procedures.',
    ],
  },
];

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'poolhub',
    index: '01',
    title: 'PoolHub',
    category: 'Full-Stack Web App',
    shortSummary:
      'Match management and cash-tracking dashboard for real-time operational visibility.',
    tracks: ['all', 'web-ai-builder', 'non-voice-va'],
    featuredSpan: true,
    imageUrl:
      '/src/assets/images/project_poolhub_dashboard_1796859532984.jpg',
    clientContext: 'Commercial Billiards & Recreational Venue Operations',
    challenge:
      'Venue operators relied on manual paper tallies to track active table sessions, tournament brackets, and cash collections, causing reconciliation discrepancies and blind spots during peak hours.',
    architectureAndSolution: [
      'Engineered a real-time match management and table queue lifecycle tracker with automated session timers and fee calculation.',
      'Built an integrated cash-tracking ledger recording table settlements, tournament pot distributions, and shift-by-shift financial summaries.',
      'Designed a high-contrast dark operator console optimized for low-light venue environments across desktop and tablet screens.',
    ],
    deliverables: [
      'Live Match & Table Queue Controller',
      'Shift Cash-Flow & Reconciliation Ledger',
      'Player & Bracket Performance Analytics',
    ],
    outcomeMetric:
      '100% real-time shift cash visibility with zero end-of-night tally discrepancies',
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Full-Stack State Ledger',
      'Responsive UI',
    ],
  },
  {
    id: 'jhay-vet-clinic',
    index: '02',
    title: 'Jhay Vet Clinic',
    category: 'Healthcare / Booking Portal',
    shortSummary:
      '24/7 emergency veterinary booking portal and service directory.',
    tracks: ['all', 'web-ai-builder', 'dog-breeder', 'non-voice-va'],
    imageUrl:
      '/src/assets/images/project_vet_clinic_portal_1796859532746.jpg',
    clientContext: 'Veterinary Healthcare & Emergency Companion Animal Clinic',
    challenge:
      'Pet owners facing urgent after-hours emergencies needed immediate triage routing and appointment booking without waiting on busy phone lines, while routine wellness clients needed clear service categorization.',
    architectureAndSolution: [
      'Created a 24/7 emergency intake and appointment reservation portal separating urgent triage requests from routine vaccination, wellness, and surgical consultations.',
      'Structured a comprehensive veterinary service directory covering diagnostics, whelping/neonatal support, preventive immunization, and dental care.',
      'Integrated instant confirmation summaries and mobile-first contact escalation for critical cases.',
    ],
    deliverables: [
      '24/7 Emergency Triage & Booking Workflow',
      'Categorized Veterinary Service Directory',
      'Client Intake & Pet Health Record Form',
    ],
    outcomeMetric:
      'Round-the-clock digital booking availability for emergency and routine pet care',
    techStack: [
      'Full-Stack Web',
      'Responsive UI/UX',
      'Booking Workflow Automation',
      'Base44',
    ],
  },
  {
    id: 'burgerjoint',
    index: '03',
    title: 'BurgerJoint',
    category: 'F&B Commerce System',
    shortSummary:
      'Mobile-first digital menu with integrated WhatsApp ordering workflow.',
    tracks: ['all', 'web-ai-builder', 'b2b-sales'],
    imageUrl:
      '/src/assets/images/project_burgerjoint_commerce_1796859533609.jpg',
    clientContext: 'Quick-Service Restaurant & Artisanal Burger Brand',
    challenge:
      'Third-party delivery apps charged steep commission fees while unstructured chat orders required tedious back-and-forth messaging to confirm add-ons, quantities, and delivery addresses.',
    architectureAndSolution: [
      'Developed an interactive, mobile-first digital menu with modifier selection (patty doneness, add-on toppings, combo upgrades, and beverages).',
      'Built a deterministic cart-to-WhatsApp payload compiler that formats itemized orders, customer location, and payment method into a single structured dispatch message.',
      'Eliminated marketplace commission overhead while preserving instant conversational order confirmation.',
    ],
    deliverables: [
      'Interactive Mobile Menu & Cart Engine',
      'Structured WhatsApp Order Payload Generator',
      'Promotional Bundle & Add-On Upsell UI',
    ],
    outcomeMetric:
      'Zero-commission direct ordering with structured 1-tap WhatsApp checkout',
    techStack: [
      'Mobile-First Web App',
      'WhatsApp Commerce API Integration',
      'React',
      'Tailwind CSS',
    ],
  },
  {
    id: 'solarpower-solutions',
    index: '04',
    title: 'SolarPower Solutions',
    category: 'Clean Energy Web Platform',
    shortSummary:
      'Commercial and residential solar package showcase with an interactive financing calculator.',
    tracks: ['all', 'sales-engineer', 'web-ai-builder', 'b2b-sales'],
    imageUrl:
      '/src/assets/images/project_solarpower_platform_1796859534708.jpg',
    clientContext: 'Commercial & Residential Solar EPC Provider',
    challenge:
      'Prospective commercial and residential buyers struggled to correlate kW system capacities with their monthly utility bills, payback horizons, and monthly financing amortizations.',
    architectureAndSolution: [
      'Combined consultative sales engineering principles with interactive web engineering to showcase grid-tie, hybrid, and commercial solar packages.',
      'Engineered an interactive solar ROI and financing calculator modeling monthly bill offset, kWp sizing, down-payment tiers, and projected payback periods.',
      'Connected calculator outputs directly into pre-qualified technical consultation inquiry forms.',
    ],
    deliverables: [
      'Commercial & Residential Solar Tier Catalog',
      'Interactive ROI & Financing Amortization Calculator',
      'Technical Site Assessment Lead Capture',
    ],
    outcomeMetric:
      'Pre-qualified technical inquiries equipped with calculated kWp & financing specs',
    techStack: [
      'Technical Sales Engineering',
      'Interactive Financial Modeling',
      'React',
      'Lead Routing',
    ],
  },
  {
    id: 'private-resort-systems',
    index: '05',
    title: 'Private Resort Reservation Systems',
    category: 'Hospitality Web Apps',
    shortSummary:
      "Custom online reservation and booking platforms built for Alejandro's Private Resort and Rainier's Private Resort.",
    tracks: ['all', 'web-ai-builder', 'non-voice-va', 'b2b-sales'],
    imageUrl:
      '/src/assets/images/project_private_resort_portal_1796859536145.jpg',
    clientContext: "Alejandro's Private Resort & Rainier's Private Resort",
    challenge:
      'Private resort bookings managed manually over social media inbox threads frequently suffered from double-booking risks, delayed rate quotes for day/night/22-hour packages, and lost inquiries.',
    architectureAndSolution: [
      "Architected tailored online reservation portals for both Alejandro's Private Resort and Rainier's Private Resort featuring package rate matrices, amenity showcases, and guest capacity rules.",
      'Implemented date-slot selection workflows covering day tour, overnight, and full-estate private bookings with transparent down-payment instructions.',
      'Centralized reservation requests into structured guest logs for rapid host verification.',
    ],
    deliverables: [
      "Alejandro's Private Resort Booking Platform",
      "Rainier's Private Resort Reservation Portal",
      'Dynamic Day/Overnight Package Rate Engine',
    ],
    outcomeMetric:
      '2 custom hospitality platforms eliminating manual inbox quoting bottlenecks',
    techStack: [
      'Full-Stack Booking Portal',
      'Hospitality UX',
      'Automated Inquiry Routing',
      'Responsive Design',
    ],
  },
  {
    id: 'atleta-fitness-center',
    index: '06',
    title: 'Atleta Fitness Center',
    category: 'Membership Portal',
    shortSummary: 'Gym membership showcase and member inquiry portal.',
    tracks: ['all', 'web-ai-builder', 'b2b-sales'],
    schematicType: 'fitness-portal',
    clientContext: 'Atleta Fitness Center — Commercial Gym & Training Facility',
    challenge:
      'Prospective gym members needed a clear breakdown of membership tiers, personal training packages, and facility schedules with a frictionless way to lock in introductory rates online.',
    architectureAndSolution: [
      'Designed an athletic, high-conversion membership showcase comparing monthly, quarterly, annual, and coaching tiers.',
      'Built a structured member inquiry and trial-pass registration workflow capturing fitness goals, preferred training hours, and coaching preferences.',
      'Streamlined front-desk onboarding so staff receive structured prospect profiles prior to walk-in visits.',
    ],
    deliverables: [
      'Tiered Membership Comparison Showcase',
      'Coach & Facility Program Directory',
      'Member Inquiry & Trial Registration Portal',
    ],
    outcomeMetric:
      'Streamlined digital member onboarding and structured trial-pass conversion flow',
    techStack: [
      'Responsive Web Portal',
      'UI/UX Architecture',
      'Lead Capture Workflow',
      'Tailwind CSS',
    ],
  },
  {
    id: 'b2b-automation-visual-suites',
    index: '07',
    title: 'B2B Automation & Visual Suites',
    category: 'Workflow & CRM Systems',
    shortSummary:
      'Custom Notion workspaces, n8n/Claude/Base44 lead-routing automations, and 50+ custom pitch decks that improved audience engagement by up to 30%.',
    tracks: [
      'all',
      'web-ai-builder',
      'non-voice-va',
      'b2b-sales',
      'sales-engineer',
    ],
    featuredSpan: true,
    schematicType: 'b2b-automation',
    clientContext:
      'Remote B2B Agencies, Commercial Accounts & Executive Teams',
    challenge:
      'Distributed B2B teams faced fragmented lead handoffs between landing pages, Salesforce/GoHighLevel CRMs, and Notion task boards—while generic presentation decks failed to hold decision-maker attention.',
    architectureAndSolution: [
      'Engineered automated lead-routing and enrichment pipelines combining n8n webhooks, Claude prompt workflows, and Base44 interfaces with Salesforce and GoHighLevel.',
      'Architected custom Notion operating workspaces with relational CRM trackers, SOP libraries, and asynchronous campaign dashboards.',
      'Designed 50+ bespoke executive pitch decks, technical proposals, and visual suites tailored to B2B buyers.',
    ],
    deliverables: [
      'n8n + Claude + Base44 Lead-Routing Automations',
      'Custom Notion Workspace & CRM Architectures (Salesforce / GoHighLevel)',
      '50+ Executive B2B Pitch Decks & Visual Asset Suites',
    ],
    outcomeMetric:
      'Up to +30% improvement in audience and stakeholder engagement across 50+ decks',
    techStack: [
      'n8n Automation',
      'Claude Prompt Engineering',
      'Base44',
      'Notion Architecture',
      'Salesforce',
      'GoHighLevel',
      'Canva',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'sales-account',
    title: 'Sales & Account Management',
    subtitle: 'Consultative technical selling, estimation & CRM pipeline execution',
    tracks: ['all', 'sales-engineer', 'b2b-sales', 'non-voice-va'],
    skills: [
      {
        name: 'Technical Sales Engineering',
        context: 'Consultative scoping, product demos & specification matching',
        tracks: ['all', 'sales-engineer', 'b2b-sales'],
      },
      {
        name: 'Industrial Instrumentation',
        context:
          'Temp/humidity meters, data loggers, thermal imagers, gas & pressure calibration',
        tracks: ['all', 'sales-engineer'],
      },
      {
        name: 'Quotation & Cost Estimation',
        context: 'Material take-offs, structural steel costing & compliance proposals',
        tracks: ['all', 'sales-engineer', 'b2b-sales'],
      },
      {
        name: 'Site Consultation',
        context: 'On-site project audits with contractors, engineers & architects',
        tracks: ['all', 'sales-engineer', 'b2b-sales'],
      },
      {
        name: 'B2B Prospecting',
        context: 'Outbound lead qualification, pitching & commercial account closing',
        tracks: ['all', 'b2b-sales', 'sales-engineer'],
      },
      {
        name: 'Salesforce',
        context: 'Pipeline tracking, account lifecycle management & reporting',
        tracks: ['all', 'b2b-sales', 'non-voice-va', 'sales-engineer'],
      },
      {
        name: 'GoHighLevel',
        context: 'CRM automation, funnel administration & multi-channel follow-ups',
        tracks: ['all', 'b2b-sales', 'non-voice-va', 'web-ai-builder'],
      },
    ],
  },
  {
    id: 'web-ai-design',
    title: 'Web, AI & Visual Design',
    subtitle: 'Full-stack web engineering, AI workflow orchestration & visual media',
    tracks: ['all', 'web-ai-builder', 'non-voice-va', 'b2b-sales'],
    skills: [
      {
        name: 'Full-Stack Web Development',
        context: 'End-to-end commercial web apps, booking portals & dashboards',
        tracks: ['all', 'web-ai-builder'],
      },
      {
        name: 'Responsive UI/UX',
        context: 'Mobile-first executive interfaces, commerce menus & calculators',
        tracks: ['all', 'web-ai-builder'],
      },
      {
        name: 'Base44',
        context: 'Rapid full-stack application deployment & data-driven portals',
        tracks: ['all', 'web-ai-builder'],
      },
      {
        name: 'n8n Workflow Automation',
        context: 'Webhook orchestration, CRM syncing & automated lead routing',
        tracks: ['all', 'web-ai-builder', 'non-voice-va'],
      },
      {
        name: 'Claude Prompt Engineering',
        context: 'Structured AI system prompts, content pipelines & data extraction',
        tracks: ['all', 'web-ai-builder', 'non-voice-va'],
      },
      {
        name: 'Canva',
        context: '50+ executive pitch decks, proposal kits & brand collateral',
        tracks: ['all', 'non-voice-va', 'b2b-sales', 'web-ai-builder'],
      },
      {
        name: 'Video Editing',
        context: 'Commercial short-form and long-form visual storytelling',
        tracks: ['all', 'non-voice-va', 'web-ai-builder'],
      },
      {
        name: 'YouTube SEO',
        context: 'Channel metadata optimization, keyword research & audience retention',
        tracks: ['all', 'non-voice-va', 'web-ai-builder'],
      },
    ],
  },
  {
    id: 'va-productivity',
    title: 'Non-Voice VA & Productivity',
    subtitle: 'Asynchronous digital back-office operations & workspace architecture',
    tracks: ['all', 'non-voice-va', 'b2b-sales', 'web-ai-builder'],
    skills: [
      {
        name: 'Notion Workspace Architecture',
        context: 'Custom relational databases, team SOP portals & project trackers',
        tracks: ['all', 'non-voice-va', 'web-ai-builder'],
      },
      {
        name: 'Asynchronous Admin & Chat Support',
        context: 'Non-voice client operations, inbox management & documentation',
        tracks: ['all', 'non-voice-va'],
      },
      {
        name: 'Lead Generation',
        context: 'Targeted B2B prospect research, list building & data hygiene',
        tracks: ['all', 'non-voice-va', 'b2b-sales'],
      },
      {
        name: 'Email Marketing',
        context: 'Campaign sequence setup, list segmentation & deliverability tracking',
        tracks: ['all', 'non-voice-va', 'b2b-sales'],
      },
      {
        name: 'Google Workspace',
        context: 'Advanced Sheets, Docs, Drive governance & collaborative workflows',
        tracks: ['all', 'non-voice-va', 'sales-engineer', 'b2b-sales'],
      },
      {
        name: 'Microsoft Office Suite',
        context: 'Excel cost models, technical Word proposals & PowerPoint decks',
        tracks: ['all', 'non-voice-va', 'sales-engineer', 'b2b-sales'],
      },
    ],
  },
  {
    id: 'engineering-plant',
    title: 'Engineering & Plant Systems',
    subtitle: 'Industrial automation, utilities operation & electromechanical diagnostics',
    tracks: ['all', 'sales-engineer'],
    skills: [
      {
        name: 'PLC / HMI',
        context: 'Siemens machine automation, VFD integration & logic diagnostics',
        tracks: ['all', 'sales-engineer'],
      },
      {
        name: 'AutoCAD',
        context: 'Technical schematics, electrical layouts & structural take-offs',
        tracks: ['all', 'sales-engineer'],
      },
      {
        name: 'Industrial Motor Control',
        context: 'Electrical design analysis, contactors, relays & motor protection',
        tracks: ['all', 'sales-engineer'],
      },
      {
        name: 'Power Systems',
        context: 'Generator sets, electrical distribution & plant energy efficiency',
        tracks: ['all', 'sales-engineer'],
      },
      {
        name: 'Boilers',
        context: 'Steam boiler operation, safety compliance & pressure monitoring',
        tracks: ['all', 'sales-engineer'],
      },
      {
        name: 'Refrigeration',
        context: 'Industrial cooling loops, air compressors & thermal utilities',
        tracks: ['all', 'sales-engineer'],
      },
      {
        name: 'Preventive Maintenance',
        context: 'Calibration logs, scheduled servicing & downtime reduction',
        tracks: ['all', 'sales-engineer'],
      },
      {
        name: 'Equipment Diagnostics',
        context: 'Mechanical/electrical troubleshooting across bottling & utility lines',
        tracks: ['all', 'sales-engineer'],
      },
    ],
  },
  {
    id: 'kennel-operations',
    title: 'Kennel & Operations Management',
    subtitle: 'End-to-end selective canine breeding, neonatal care & buyer placement',
    tracks: ['all', 'dog-breeder'],
    skills: [
      {
        name: 'Selective Breeding Protocols',
        context: 'Bloodline evaluation, temperament/conformation pairing & lineage planning',
        tracks: ['all', 'dog-breeder'],
      },
      {
        name: 'Canine Nutrition & Whelping Care',
        context: 'Maternal conditioning diets, whelping supervision & neonatal care',
        tracks: ['all', 'dog-breeder'],
      },
      {
        name: 'Health Record Keeping',
        context: 'Vaccination schedules, deworming logs & veterinary clearance records',
        tracks: ['all', 'dog-breeder'],
      },
      {
        name: 'Buyer Screening & After-Care Advisory',
        context: 'Responsible home vetting, placement contracts & lifelong owner guidance',
        tracks: ['all', 'dog-breeder'],
      },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-va-bar',
    title: 'Intermediate Freelancing & Digital Operations Course',
    issuerOrFocus: 'The VA Bar',
    date: 'November 2025',
    tracks: ['all', 'non-voice-va', 'web-ai-builder', 'b2b-sales'],
  },
  {
    id: 'cert-pumps-101',
    title: 'PUMPS 101: Fundamentals of Pump Operations and Maintenance',
    issuerOrFocus: 'Industrial Utilities & Fluid Systems',
    date: 'April 2023',
    tracks: ['all', 'sales-engineer'],
  },
  {
    id: 'cert-automation-esd',
    title:
      'Industrial Automation Transformation & Electrostatic Control Technology',
    issuerOrFocus: 'Industrial Automation & ESD Control',
    date: 'September 2022',
    tracks: ['all', 'sales-engineer'],
  },
  {
    id: 'cert-siemens',
    title: 'SIEMENS: Machine Automation Day — PLC, HMI, and VFD',
    issuerOrFocus: 'Siemens Industrial Automation',
    date: 'May 2021',
    tracks: ['all', 'sales-engineer'],
  },
  {
    id: 'cert-electrical-motor',
    title: 'Electrical Design Analysis & Industrial Motor Control Design',
    issuerOrFocus: 'Electrical & Motor Control Engineering',
    date: '2021',
    tracks: ['all', 'sales-engineer'],
  },
  {
    id: 'cert-boiler-salesforce',
    title: 'Boiler Operation, Safety and Maintenance & CRM Using Salesforce',
    issuerOrFocus: 'Plant Safety & Enterprise CRM Operations',
    date: 'November 2020',
    tracks: ['all', 'sales-engineer', 'b2b-sales', 'non-voice-va'],
  },
];

export const CHARACTER_REFERENCES: CharacterReference[] = [
  {
    id: 'ref-sadama',
    name: 'Engr. Lester Jay D. Sadama',
    title: 'Engineering Head',
    organization: 'East Pacific Star Bottlers Phils., Inc.',
    phone: '(+63) 917 828 3911',
  },
  {
    id: 'ref-ngayan',
    name: 'Engr. Rolan G. Ngayan',
    title: 'Production Head',
    organization: 'East Pacific Star Bottlers Phils., Inc.',
    phone: '(+63) 917 505 8702',
  },
];
