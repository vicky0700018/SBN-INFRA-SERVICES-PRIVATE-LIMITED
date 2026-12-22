export const STORAGE_KEY = 'sbn_infra_portal_state_v3';
export const AUTH_STORAGE_KEY = 'sbn_infra_demo_admin_auth_v1';

export const DEFAULT_IMAGES = {
  hero: '/images/hero-banner.png',
  aboutOverview: '/images/about-overview.png',
  aboutEngineering: '/images/about-engineering.png',
  serviceTendering: '/images/service-tendering.png',
  serviceConstruction1: '/images/service-construction-1.png',
  serviceConstruction2: '/images/service-construction-2.png',
  serviceProjectMgmt: '/images/service-project-mgmt.png',
  serviceGovtReg: '/images/service-govt-reg.png',
  serviceEprocurement: '/images/service-eprocurement.png',
  project1: '/images/project-1.png',
  project2: '/images/project-2.png',
  project3: '/images/project-3.png',
  project4: '/images/project-4.png',
  gallery1: '/images/gallery-1.png',
  gallery2: '/images/gallery-2.png',
  gallery3: '/images/gallery-3.png',
  gallery4: '/images/gallery-4.png',
  contactVisual: '/images/contact-office-visual.png',
};

export const INITIAL_STATE = {
  companyProfile: {
    name: 'SBN INFRA & SERVICES PRIVATE LIMITED',
    shortName: 'SBN INFRA',
    cin: 'U71100MR2026PTC479545',
    tagline: 'Building the Future, Connecting Nations',
    description:
      'SBN INFRA & SERVICES PRIVATE LIMITED is a civil infrastructure, construction, project management, online tendering, e-procurement, and government consultancy enterprise headquartered in Jalgaon, Maharashtra, India.',
    officeAddress:
      'Shop No. 4B, CS No. 6268, Gurudatta HSG. Society, M.J. College, Jalgaon, District Jalgaon, Maharashtra – 425002, India.',
    website: 'www.sbninfra.com',
    logoSubtitle: '& Services Pvt. Ltd.',
  },

  contactInfo: {
    phone1: '+91 87880 25884',
    phone2: '+91 89991 30650',
    email: 'sbninfraservices@gmail.com',
    whatsappNumber: '+918788025884',
    officeHours: 'Monday – Saturday: 10:00 AM – 6:30 PM IST',
    address:
      'Shop No. 4B, CS No. 6268, Gurudatta HSG. Society, M.J. College, Jalgaon, District Jalgaon, Maharashtra – 425002, India.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Gurudatta+Housing+Society+MJ+College+Jalgaon+Maharashtra+425002',
  },

  socialLinks: {
    instagram: '',
    linkedin: '',
    facebook: '',
    youtube: '',
  },

  directors: [
    {
      id: 'dir-1',
      name: 'Sunil Bhaurao Nandurbare',
      designation: 'Director',
      focusArea: 'Infrastructure Execution & Government Tendering Strategy',
      overview:
        'Guides corporate governance, civil infrastructure delivery standards, and strategic public-sector tendering coordination at SBN INFRA & SERVICES PRIVATE LIMITED.',
    },
    {
      id: 'dir-2',
      name: 'Satish Babulal Bhoi',
      designation: 'Director',
      focusArea: 'Project Management, Procurement & Operational Oversight',
      overview:
        'Oversees construction management workflows, contractor registration compliance, e-procurement operations, and structured client coordination across engagements.',
    },
  ],

  heroBanner: {
    image: DEFAULT_IMAGES.hero,
    heading: 'Building the Future, Connecting Nations',
    subheading:
      'Civil infrastructure, construction management, online tendering & government consultancy — delivered on time.',
    description: '',
    primaryButtonText: 'Explore Services',
    primaryButtonLink: '/services',
    secondaryButtonText: 'Contact Us',
    secondaryButtonLink: '/contact',
  },

  homepageSections: {
    showIntro: true,
    introBadge: 'Corporate Overview',
    introHeading: 'Engineering Discipline Meets Public-Sector Readiness',
    introDescription:
      'SBN INFRA & SERVICES PRIVATE LIMITED bridges on-ground civil construction with structured project management, online tendering, and regulatory consultancy.',
    showCoreServices: true,
    servicesHeading: 'Our Core Services',
    servicesSubheading:
      'Integrated civil execution, digital tendering, and consultancy capabilities.',
    showWhyChooseUs: true,
    whyChooseHeading: 'Why Partner With SBN INFRA',
    showProcess: true,
    processHeading: 'Our Working Process',
    showGallery: true,
    galleryHeading: 'Infrastructure & Construction Showcase',
    showCommitment: true,
    commitmentHeading: 'Building Strong Foundations for a Better Tomorrow.',
    commitmentButtonText: 'Discuss Your Requirements',
    showTestimonials: false,
    showContactPreview: true,
  },

  aboutContent: {
    heroImage: DEFAULT_IMAGES.aboutOverview,
    secondaryImage: DEFAULT_IMAGES.aboutEngineering,
    introduction:
      'SBN INFRA & SERVICES PRIVATE LIMITED is an incorporated infrastructure, construction, and consultancy company headquartered in Jalgaon, Maharashtra. We serve public-sector contractors, private developers, institutions, and enterprise stakeholders with disciplined engineering support and administrative clarity.',
    background:
      'Modern infrastructure delivery demands seamless alignment between physical site execution and regulatory compliance. Our practice integrates civil construction management, project monitoring, government contractor registrations, online tendering, and GeM e-procurement under one coordinated roof.',
    businessOverview:
      'Operating across Civil Infrastructure, Construction, Project Management, Online Tendering Services, PWD & Government Contractor Registrations, E-Procurement, Construction Management, Procurement, and Technical/Administrative Consultancy, we support clients from pre-bid preparation through project handover.',
    mission:
      'To deliver reliable civil infrastructure, structured project management, and compliant tendering and consultancy services through transparent workflows, engineering rigor, and accountable timelines.',
    vision:
      'To be recognized across Maharashtra and India as a dependable infrastructure execution and public-procurement advisory partner built on integrity, technical precision, and lasting value.',
    philosophy:
      'We believe strong foundations begin long before site mobilization—through thorough requirement analysis, accurate documentation, disciplined site supervision, and proactive stakeholder communication.',
    qualityCommitment:
      'Every project and consultancy mandate is governed by clear milestones, safety-first site coordination, regulatory adherence, and continuous progress reporting.',
    approach:
      'Our approach unites field-ready construction coordination with digital procurement fluency. Whether preparing an e-tender dossier, managing PWD registration renewals, or monitoring structural execution, we maintain structured checklists and single-point accountability.',
  },

  services: [
    {
      id: 'srv-online-tendering',
      title: 'Online Tendering Services',
      category: 'Tendering & Bidding',
      isCore: true,
      icon: 'document',
      image: DEFAULT_IMAGES.serviceTendering,
      shortSummary:
        'End-to-end tender preparation, BOQ alignment, and compliant online bid submission.',
      bullets: [
        'End-to-end tender preparation and submission.',
        'Tender documentation assistance.',
      ],
      description:
        'Structured assistance across the complete digital bidding lifecycle—from tender discovery and eligibility verification to technical bid compilation, commercial BOQ checks, and timely portal upload.',
      features: [
        'NIT & tender eligibility scrutiny and compliance checklists',
        'Technical & commercial bid documentation structuring',
        'Digital Signature Certificate (DSC) portal upload coordination',
        'Pre-bid query drafting and corrigendum tracking',
      ],
      benefits: [
        'Minimizes risk of technical disqualification from missing enclosures',
        'Saves executive hours with organized, deadline-driven submission workflows',
        'Clear visibility across bid stages and documentation readiness',
      ],
    },
    {
      id: 'srv-construction',
      title: 'Construction Services',
      category: 'Civil & Building Works',
      isCore: true,
      icon: 'building',
      image: DEFAULT_IMAGES.serviceConstruction1,
      secondaryImage: DEFAULT_IMAGES.serviceConstruction2,
      shortSummary:
        'Quality civil and commercial construction backed by site safety and coordinated execution.',
      bullets: [
        'Quality construction.',
        'Safety and commitment.',
        'Construction coordination.',
      ],
      description:
        'Disciplined civil and structural construction services covering commercial buildings, institutional facilities, utility infrastructure, and civil works executed with strict material and workmanship standards.',
      features: [
        'Substructure, RCC superstructure, and finishing execution',
        'Site safety protocols and workforce coordination',
        'Material testing coordination and quality assurance logs',
        'Vendor, subcontractor, and equipment scheduling',
      ],
      benefits: [
        'Consistent structural quality and adherence to engineering drawings',
        'Proactive site coordination preventing costly rework or delays',
        'Accountable delivery aligned with agreed timelines',
      ],
    },
    {
      id: 'srv-project-management',
      title: 'Project Management',
      category: 'PMO & Site Controls',
      isCore: true,
      icon: 'clipboard',
      image: DEFAULT_IMAGES.serviceProjectMgmt,
      shortSummary:
        'Comprehensive planning, execution monitoring, milestone tracking, and structured reporting.',
      bullets: [
        'Planning and execution.',
        'Project monitoring.',
        'Coordination and reporting.',
      ],
      description:
        'End-to-end project management services designed to keep infrastructure and building projects on schedule, within budget, and aligned with technical specifications.',
      features: [
        'Work breakdown structures (WBS) and baseline scheduling',
        'Site progress tracking and milestone variance reviews',
        'Multi-agency coordination between architects, engineers, and contractors',
        'Periodic executive status reports and billing verification',
      ],
      benefits: [
        'Early identification of schedule bottlenecks and resource gaps',
        'Transparent cost control and documentation trail',
        'Coordinated decision-making across all site stakeholders',
      ],
    },
    {
      id: 'srv-pwd-registrations',
      title: 'PWD & Government Contractor Registrations',
      category: 'Regulatory & Compliance',
      isCore: true,
      icon: 'shield',
      image: DEFAULT_IMAGES.serviceGovtReg,
      shortSummary:
        'Dedicated support for contractor registration, class upgrades, renewals, and compliance dossiers.',
      bullets: [
        'Contractor registration assistance.',
        'Renewal and compliance support.',
      ],
      description:
        'Streamlined advisory and documentation support for contractors seeking new Public Works Department (PWD) and government department registrations, renewals, and compliance updates.',
      features: [
        'Eligibility assessment and registration class guidance',
        'Solvency, machinery, technical staff, and work-done file compilation',
        'Online portal application filing and status follow-up',
        'Periodic registration renewal and profile modification support',
      ],
      benefits: [
        'Accurate dossier preparation aligned with departmental norms',
        'Reduced application turnaround delays and fewer compliance queries',
        'Continuity of active contractor eligibility for upcoming tenders',
      ],
    },
    {
      id: 'srv-eprocurement',
      title: 'E-Procurement Support',
      category: 'Digital Procurement',
      isCore: true,
      icon: 'globe',
      image: DEFAULT_IMAGES.serviceEprocurement,
      shortSummary:
        'GeM portal onboarding, catalog management, and public e-marketplace procurement workflows.',
      bullets: [
        'GeM and other government e-marketplace services.',
        'Procurement assistance.',
      ],
      description:
        'Dedicated operational support for navigating the Government e-Marketplace (GeM) and state/central e-procurement portals for smooth vendor participation and order fulfillment.',
      features: [
        'GeM seller/service-provider registration and profile verification',
        'Product & service catalog listing and specification alignment',
        'Bid, reverse auction (RA), and L1 comparison assistance',
        'Order processing, invoicing, and compliance documentation',
      ],
      benefits: [
        'Faster readiness to participate in government digital procurement',
        'Properly structured catalogs minimizing technical rejection',
        'Consistent support for ongoing portal operations',
      ],
    },
    {
      id: 'srv-consultancy',
      title: 'Consultancy Services',
      category: 'Advisory & Governance',
      isCore: true,
      icon: 'briefcase',
      image: DEFAULT_IMAGES.aboutEngineering,
      shortSummary:
        'Integrated technical, financial, and administrative consultancy for infrastructure ventures.',
      bullets: [
        'Technical support.',
        'Financial and administrative consultancy.',
      ],
      description:
        'Holistic consultancy spanning engineering feasibility, project documentation, financial structuring support, and administrative coordination for contractors and infrastructure sponsors.',
      features: [
        'Technical consultancy for civil specifications and quantity estimation',
        'Administrative workflow setup and statutory documentation guidance',
        'Financial documentation readiness for tenders and project execution',
        'Vendor evaluation and procurement advisory',
      ],
      benefits: [
        'Single advisory partner bridging technical and administrative functions',
        'Well-prepared project records supporting smoother approvals',
        'Practical guidance tailored to Indian infrastructure workflows',
      ],
    },
    {
      id: 'srv-gem-portal',
      title: 'GeM Portal Support',
      category: 'Digital Procurement',
      isCore: false,
      icon: 'globe',
      image: DEFAULT_IMAGES.serviceEprocurement,
      shortSummary:
        'Specialized GeM onboarding, OEM/reseller assessment, and bid participation workflows.',
      bullets: [
        'Vendor assessment and catalog listing.',
        'GeM bid & reverse auction support.',
      ],
      description:
        'Focused support for businesses and contractors operating on the Government e-Marketplace (GeM), ensuring compliant account setup, category mapping, and responsive bid execution.',
      features: [
        'Seller profile verification and caution money compliance',
        'BOQ bid and custom bid submission assistance',
        'Incident management and compliance hygiene',
      ],
      benefits: [
        'Uninterrupted GeM account standing',
        'Accurate bid mapping aligned with buyer technical specs',
      ],
    },
    {
      id: 'srv-construction-mgmt',
      title: 'Construction Management',
      category: 'Site Supervision',
      isCore: false,
      icon: 'layers',
      image: DEFAULT_IMAGES.serviceConstruction2,
      shortSummary:
        'On-site engineering supervision, contractor coordination, and quality-cost-schedule control.',
      bullets: [
        'Site supervision and quality audits.',
        'RA bill checking and measurement logs.',
      ],
      description:
        'Dedicated construction management teams overseeing day-to-day site activities, measurement books, material reconciliation, and safety compliance from excavation to commissioning.',
      features: [
        'Daily site progress logs and resource deployment tracking',
        'Measurement verification and contractor running-account bill scrutiny',
        'Drawing coordination and RFI resolution with design consultants',
      ],
      benefits: [
        'Tighter cost predictability and material control',
        'Consistent workmanship across multiple work packages',
      ],
    },
    {
      id: 'srv-procurement-consultancy',
      title: 'Procurement Consultancy',
      category: 'Supply & Vendor Advisory',
      isCore: false,
      icon: 'clipboard',
      image: DEFAULT_IMAGES.serviceTendering,
      shortSummary:
        'Strategic material sourcing, vendor pre-qualification, and comparative tender evaluation.',
      bullets: [
        'RFQ preparation and vendor evaluation.',
        'Cost benchmarking and contract terms.',
      ],
      description:
        'Structured procurement advisory helping project owners and contractors source civil materials, equipment, and specialized work packages transparently and cost-effectively.',
      features: [
        'Vendor shortlisting and comparative commercial statements',
        'Purchase order governance and delivery schedule alignment',
        'Contract clause review for supply continuity',
      ],
      benefits: [
        'Competitive procurement pricing without compromising material grade',
        'Timely material arrival synchronized with site schedules',
      ],
    },
    {
      id: 'srv-technical-consultancy',
      title: 'Technical Consultancy',
      category: 'Engineering Advisory',
      isCore: false,
      icon: 'sparkles',
      image: DEFAULT_IMAGES.aboutOverview,
      shortSummary:
        'Civil engineering reviews, BOQ estimation, method statements, and feasibility guidance.',
      bullets: [
        'Estimation, costing, and BOQ review.',
        'Site feasibility and execution methodology.',
      ],
      description:
        'Engineering-led technical consultancy covering preliminary site assessments, bill of quantities preparation, specification reviews, and construction methodology planning.',
      features: [
        'Detailed quantity take-offs and schedule of rates (SOR) alignment',
        'Method statements and quality assurance plans',
        'Technical evaluation of site constraints and phasing',
      ],
      benefits: [
        'Realistic project budgeting prior to tendering or mobilization',
        'Reduced scope ambiguity during active construction',
      ],
    },
    {
      id: 'srv-financial-admin',
      title: 'Financial & Administrative Consultancy',
      category: 'Corporate & Project Admin',
      isCore: false,
      icon: 'briefcase',
      image: DEFAULT_IMAGES.contactVisual,
      shortSummary:
        'Tender turnover dossiers, EMD/BG documentation coordination, and project administration.',
      bullets: [
        'Bid capacity & financial dossier structuring.',
        'Administrative compliance & record management.',
      ],
      description:
        'Structured financial documentation and administrative coordination supporting contractors and infrastructure firms through tender qualification, billing records, and statutory filings.',
      features: [
        'Net worth, turnover, and bid-capacity dossier organization',
        'EMD, performance security, and contract agreement documentation tracking',
        'Project office administrative workflows and record archiving',
      ],
      benefits: [
        'Audit-ready project and tender documentation',
        'Faster administrative clearances and smoother billing cycles',
      ],
    },
  ],

  tenderingConsultancy: {
    ctaHeading: 'Need Assistance With Your Next Government Tender?',
    ctaSubtext:
      'Connect with our Jalgaon consultancy desk for structured tender preparation, PWD registration, GeM onboarding, or procurement support.',
    ctaButtonText: 'Get Expert Assistance',
    modules: [
      {
        id: 'tc-1',
        title: 'Online Tendering Services',
        tag: 'E-Tendering',
        summary:
          'Complete portal management for state, central, and municipal e-tendering platforms with strict deadline tracking and technical accuracy.',
        highlights: [
          'Daily tender identification matched to contractor profile',
          'Digital certificate (DSC) encryption & portal submission support',
          'Corrigendum monitoring and pre-bid clarification preparation',
        ],
      },
      {
        id: 'tc-2',
        title: 'Tender Documentation',
        tag: 'Compliance Dossiers',
        summary:
          'Meticulous compilation, indexing, and verification of mandatory statutory, technical, and financial enclosures.',
        highlights: [
          'Checklist verification against Notice Inviting Tender (NIT)',
          'Work experience, machinery, and key personnel schedules',
          'Affidavit, undertaking, and annexure formatting',
        ],
      },
      {
        id: 'tc-3',
        title: 'Tender Preparation & Submission',
        tag: 'Bid Execution',
        summary:
          'End-to-end packaging of technical envelopes and commercial price bids to ensure error-free upload well ahead of closing windows.',
        highlights: [
          'BOQ rate-sheet validation and arithmetic cross-checks',
          'Two-envelope technical & financial bid segregation',
          'Submission receipt archiving and post-bid query tracking',
        ],
      },
      {
        id: 'tc-4',
        title: 'Government Contractor Registration Assistance',
        tag: 'New Registrations',
        summary:
          'Guided registration across public infrastructure departments, municipal corporations, and statutory boards.',
        highlights: [
          'Class eligibility evaluation and document roadmap',
          'Application drafting and departmental portal filing',
          'Verification coordination until certificate issuance',
        ],
      },
      {
        id: 'tc-5',
        title: 'PWD Registration & Renewal Assistance',
        tag: 'PWD Maharashtra & Central',
        summary:
          'Dedicated support for Public Works Department (PWD) new enrollments, class upgradations, and timely renewals.',
        highlights: [
          'Bank solvency, technical staff, and equipment compliance files',
          'Renewal tracking prior to validity expiry',
          'Amendment of firm constitution, address, or director details',
        ],
      },
      {
        id: 'tc-6',
        title: 'GeM Registration & E-Procurement Support',
        tag: 'GeM & Portals',
        summary:
          'Seller and service-provider onboarding on the Government e-Marketplace alongside active bid and reverse auction support.',
        highlights: [
          'Profile verification, Udyam/PAN linking, and vendor assessment',
          'Product/service catalog publishing and price updates',
          'GeM bid participation, RA monitoring, and order compliance',
        ],
      },
      {
        id: 'tc-7',
        title: 'Procurement Consultancy',
        tag: 'Sourcing Strategy',
        summary:
          'Transparent procurement planning, vendor pre-qualification, and comparative bid analysis for civil and commercial works.',
        highlights: [
          'Technical specification standardization for RFQs',
          'Multi-vendor bid evaluation matrices',
          'Supply chain scheduling aligned with construction milestones',
        ],
      },
      {
        id: 'tc-8',
        title: 'Construction Management',
        tag: 'Execution Control',
        summary:
          'Structured site coordination, quality control checks, and schedule monitoring bridging tender award and project handover.',
        highlights: [
          'Mobilization planning and site workflow supervision',
          'Measurement book review and RA billing verification',
          'Progress reporting for project owners and contractors',
        ],
      },
      {
        id: 'tc-9',
        title: 'Technical and Administrative Support',
        tag: 'Integrated Advisory',
        summary:
          'Ongoing engineering documentation, bid-capacity computation, and administrative support for growing infrastructure enterprises.',
        highlights: [
          'BOQ estimation and rate analysis assistance',
          'Contract administration and correspondence drafting',
          'Structured project record keeping and compliance hygiene',
        ],
      },
    ],
  },

  projects: [
    {
      id: 'proj-1',
      title: 'Regional Arterial Flyover & Highway Corridor',
      category: 'Infrastructure Projects',
      location: 'Maharashtra Corridor (Demonstration Showcase)',
      status: 'Demonstration Concept',
      isDemo: true,
      image: DEFAULT_IMAGES.project1,
      summary:
        'Sample showcase representing multi-lane concrete viaduct construction, pier foundation engineering, drainage planning, and urban arterial road integration.',
      scope: ['Structural Viaduct Planning', 'Roadway & Drainage Alignment', 'Traffic & Safety Phasing'],
    },
    {
      id: 'proj-2',
      title: 'Corporate Business Tower & Commercial Plaza',
      category: 'Commercial Construction',
      location: 'Urban Commercial Zone (Demonstration Showcase)',
      status: 'Demonstration Concept',
      isDemo: true,
      image: DEFAULT_IMAGES.project2,
      summary:
        'Sample showcase illustrating modern RCC commercial building execution with curtain-wall glazing, MEP coordination, and landscaped forecourt development.',
      scope: ['RCC Superstructure', 'Facade & MEP Coordination', 'Quality & Timeline Control'],
    },
    {
      id: 'proj-3',
      title: 'Institutional Administrative Complex',
      category: 'Building Development',
      location: 'Civic District (Demonstration Showcase)',
      status: 'Demonstration Concept',
      isDemo: true,
      image: DEFAULT_IMAGES.project3,
      summary:
        'Sample showcase depicting a public-use institutional building designed for functional durability, accessible circulation, and structured site management.',
      scope: ['Civil & Finishing Works', 'Project Monitoring', 'Compliance Documentation'],
    },
    {
      id: 'proj-4',
      title: 'Industrial Logistics Hub & Steel Bay Facility',
      category: 'Civil Construction',
      location: 'Industrial Zone (Demonstration Showcase)',
      status: 'Demonstration Concept',
      isDemo: true,
      image: DEFAULT_IMAGES.project4,
      summary:
        'Sample showcase highlighting heavy-duty industrial flooring, structural steel truss erection, crane coordination, and perimeter civil infrastructure.',
      scope: ['Structural Steel Erection', 'Industrial Civil Apron', 'Vendor & Crane Scheduling'],
    },
    {
      id: 'proj-5',
      title: 'Multi-Package Urban Site PMO & Schedule Control',
      category: 'Project Management',
      location: 'Regional Hub (Demonstration Showcase)',
      status: 'Demonstration Concept',
      isDemo: true,
      image: DEFAULT_IMAGES.serviceProjectMgmt,
      summary:
        'Sample project management engagement showcasing baseline scheduling, multi-contractor reporting dashboards, and milestone tracking.',
      scope: ['WBS & Critical Path Tracking', 'Executive MIS Reporting', 'Risk Mitigation'],
    },
    {
      id: 'proj-6',
      title: 'Pre-Construction Survey, BOQ & Engineering Plan',
      category: 'Engineering & Planning',
      location: 'Development Site (Demonstration Showcase)',
      status: 'Demonstration Concept',
      isDemo: true,
      image: DEFAULT_IMAGES.gallery3,
      summary:
        'Sample engineering and planning workflow covering topographical alignment survey, quantity estimation, and tender-ready technical specifications.',
      scope: ['Topographical Survey', 'BOQ & Cost Estimation', 'Tender Readiness Dossier'],
    },
  ],

  clients: [
    {
      id: 'cli-1',
      name: 'Public Works & Civic Contractors Network',
      initials: 'PW',
      sector: 'Government & Public Sector',
      location: 'Jalgaon & North Maharashtra (Demonstration Entry)',
      engagement: 'PWD Registration & Online Tendering',
      status: 'Active Partner',
      since: '2026',
      isDemo: true,
      summary:
        'Representative engagement supporting Class-registered civil contractors with PWD enrollment renewals, NIT compliance dossiers, and timely e-tender submissions.',
      deliverables: ['PWD Class Compliance', 'DSC Bid Submission', 'Pre-Bid Scrutiny'],
    },
    {
      id: 'cli-2',
      name: 'Khandesh Highway & Arterial Infra Partners',
      initials: 'KH',
      sector: 'Infrastructure & Highways',
      location: 'Maharashtra Corridor (Demonstration Entry)',
      engagement: 'Project Management & BOQ Advisory',
      status: 'Ongoing Engagement',
      since: '2026',
      isDemo: true,
      summary:
        'Representative collaboration covering highway corridor scheduling, work breakdown planning, measurement book reviews, and multi-agency site coordination.',
      deliverables: ['Schedule Controls', 'RA Bill Verification', 'Site MIS Reporting'],
    },
    {
      id: 'cli-3',
      name: 'Gurudatta Commercial & Urban Developers',
      initials: 'GC',
      sector: 'Commercial & Real Estate',
      location: 'Jalgaon Urban Zone (Demonstration Entry)',
      engagement: 'Construction Management & Supervision',
      status: 'Active Partner',
      since: '2026',
      isDemo: true,
      summary:
        'Representative commercial building client supported on RCC execution tracking, safety compliance audits, vendor scheduling, and handover readiness.',
      deliverables: ['Quality Assurance Logs', 'Vendor Scheduling', 'MEP Coordination'],
    },
    {
      id: 'cli-4',
      name: 'Regional Civic & Institutional Trust',
      initials: 'RC',
      sector: 'Institutional & Civic',
      location: 'District Jalgaon (Demonstration Entry)',
      engagement: 'Technical & Administrative Consultancy',
      status: 'Completed Mandate',
      since: '2026',
      isDemo: true,
      summary:
        'Representative institutional client assisted with feasibility assessments, schedule-of-rates estimation, tender packaging, and administrative record management.',
      deliverables: ['BOQ Costing', 'Tender Packaging', 'Compliance Filing'],
    },
    {
      id: 'cli-5',
      name: 'Deccan Industrial & Logistics Warehousing',
      initials: 'DI',
      sector: 'Industrial & Logistics',
      location: 'MIDC Industrial Belt (Demonstration Entry)',
      engagement: 'Civil Construction & Procurement',
      status: 'Ongoing Engagement',
      since: '2026',
      isDemo: true,
      summary:
        'Representative industrial client partnered for structural steel bay coordination, heavy-duty civil apron planning, and competitive supplier procurement.',
      deliverables: ['RFQ Evaluation', 'Steel Bay Coordination', 'Material Benchmarking'],
    },
    {
      id: 'cli-6',
      name: 'GeM & E-Procurement Enterprise Vendors',
      initials: 'GE',
      sector: 'Digital Procurement & Supply',
      location: 'Pan-Maharashtra (Demonstration Entry)',
      engagement: 'GeM Onboarding & Reverse Auctions',
      status: 'Active Partner',
      since: '2026',
      isDemo: true,
      summary:
        'Representative supplier group supported with Government e-Marketplace (GeM) catalog alignment, OEM/reseller verification, and compliant bid execution.',
      deliverables: ['GeM Seller Setup', 'Catalog Mapping', 'RA Bid Support'],
    },
  ],

  gallery: [
    {
      id: 'gal-1',
      title: 'Elevated Viaduct & Highway Interchange',
      category: 'Civil Infrastructure',
      image: DEFAULT_IMAGES.gallery1,
      caption: 'Modern multi-span civil transport infrastructure and arterial connectivity.',
    },
    {
      id: 'gal-2',
      title: 'High-Rise Structural Steel & Tower Cranes',
      category: 'Building Construction',
      image: DEFAULT_IMAGES.gallery2,
      caption: 'Precision vertical construction and coordinated crane operations.',
    },
    {
      id: 'gal-3',
      title: 'Precision Surveying & Alignment Control',
      category: 'Engineering Work',
      image: DEFAULT_IMAGES.gallery3,
      caption: 'On-site optical total station survey ensuring accurate civil layout.',
    },
    {
      id: 'gal-4',
      title: 'Modern Commercial Atrium & Handover',
      category: 'Modern Infrastructure',
      image: DEFAULT_IMAGES.gallery4,
      caption: 'Finished architectural concrete and glass commercial interiors.',
    },
    {
      id: 'gal-5',
      title: 'Structural Reinforcement Inspection',
      category: 'Construction Planning',
      image: DEFAULT_IMAGES.serviceConstruction2,
      caption: 'Site engineers verifying rebar geometry prior to concrete placement.',
    },
    {
      id: 'gal-6',
      title: 'Executive Site Coordination & Controls',
      category: 'Project Coordination',
      image: DEFAULT_IMAGES.serviceProjectMgmt,
      caption: 'Cross-functional scheduling and milestone review at site control office.',
    },
  ],

  testimonials: [
    {
      id: 'test-1',
      name: 'Sample Stakeholder — Infrastructure Contractor',
      role: 'Civil Works Partner (Demonstration Entry)',
      quote:
        'Structured tender documentation and timely PWD registration support helped keep our compliance calendar organized ahead of key bid deadlines.',
      rating: 5,
      isDemo: true,
    },
    {
      id: 'test-2',
      name: 'Sample Stakeholder — Commercial Developer',
      role: 'Project Sponsor (Demonstration Entry)',
      quote:
        'Clear project monitoring schedules, consistent site coordination, and transparent weekly reporting brought strong predictability to execution.',
      rating: 5,
      isDemo: true,
    },
    {
      id: 'test-3',
      name: 'Sample Stakeholder — Procurement Lead',
      role: 'Enterprise Supply Partner (Demonstration Entry)',
      quote:
        'Dependable guidance through GeM onboarding and e-procurement documentation made our portal workflows straightforward and well-documented.',
      rating: 5,
      isDemo: true,
    },
  ],

  inquiries: [
    {
      id: 'inq-101',
      name: 'Sample Inquiry — Rajesh Deshmukh',
      email: 'rajesh.demo@example.com',
      phone: '+91 98220 00001',
      subject: 'PWD Class Registration Renewal Inquiry',
      service: 'PWD & Government Contractor Registrations',
      message: 'Demonstration inquiry: Seeking checklist and timeline support for PWD contractor registration renewal.',
      source: 'Tendering & Consultancy Page',
      status: 'New',
      createdAt: '2026-12-20T10:30:00Z',
    },
    {
      id: 'inq-102',
      name: 'Sample Inquiry — Priya Kulkarni',
      email: 'priya.demo@example.com',
      phone: '+91 98220 00002',
      subject: 'Commercial Building Project Management',
      service: 'Project Management',
      message: 'Demonstration inquiry: Looking for structured project planning and site monitoring for a commercial facility.',
      source: 'Contact Page',
      status: 'Reviewed',
      createdAt: '2026-12-18T14:15:00Z',
    },
  ],

  seo: {
    '/': {
      title: 'SBN INFRA & SERVICES PRIVATE LIMITED | Civil Infrastructure & Project Management',
      description:
        'Official corporate portal of SBN INFRA & SERVICES PRIVATE LIMITED (Jalgaon, Maharashtra) — civil infrastructure, construction management, online tendering, PWD registration, e-procurement, and consultancy.',
      keywords:
        'SBN Infra, Civil Infrastructure Jalgaon, Construction Management, Online Tendering, PWD Registration, GeM Consultancy',
    },
    '/about': {
      title: 'About Us | SBN INFRA & SERVICES PRIVATE LIMITED',
      description:
        'Learn about SBN INFRA & SERVICES PRIVATE LIMITED, our leadership, mission, vision, and structured approach to infrastructure and project management in Jalgaon, Maharashtra.',
      keywords: 'About SBN Infra, Sunil Bhaurao Nandurbare, Satish Babulal Bhoi, Jalgaon Infrastructure Company',
    },
    '/services': {
      title: 'Our Services | SBN INFRA & SERVICES PRIVATE LIMITED',
      description:
        'Explore Online Tendering, Construction Services, Project Management, PWD Registrations, GeM E-Procurement, and Technical/Financial Consultancy.',
      keywords: 'Online Tendering Services, Construction Services, Project Management, PWD Contractor Registration, GeM Support',
    },
    '/projects': {
      title: 'Projects Showcase | SBN INFRA & SERVICES PRIVATE LIMITED',
      description:
        'Demonstration showcase of civil infrastructure, commercial construction, building development, and project management capabilities.',
      keywords: 'Infrastructure Projects Showcase, Civil Construction Maharashtra, Building Development',
    },
    '/clients': {
      title: 'Our Clients | SBN INFRA & SERVICES PRIVATE LIMITED',
      description:
        'Explore sectors and representative client partnerships served by SBN INFRA & SERVICES PRIVATE LIMITED across civil infrastructure, construction, and government tendering.',
      keywords: 'SBN Infra Clients, Infrastructure Partners Maharashtra, PWD Consultancy Clients',
    },
    '/tendering-consultancy': {
      title: 'Tendering & Consultancy | SBN INFRA & SERVICES PRIVATE LIMITED',
      description:
        'Specialized government tender preparation, PWD registration & renewal, GeM portal onboarding, and technical/administrative consultancy.',
      keywords: 'Government Tender Consultancy, PWD Renewal Maharashtra, GeM Portal Support, Procurement Consultancy',
    },
    '/contact': {
      title: 'Contact Us | SBN INFRA & SERVICES PRIVATE LIMITED',
      description:
        'Contact SBN INFRA & SERVICES PRIVATE LIMITED at Shop No. 4B, Gurudatta HSG. Society, M.J. College, Jalgaon, Maharashtra – 425002.',
      keywords: 'Contact SBN Infra, Jalgaon Infrastructure Office, sbninfraservices@gmail.com',
    },
  },

  websiteSettings: {
    siteStatusLabel: 'Active Corporate Portal',
    showAnnouncementBar: false,
    announcementText:
      'Headquartered in Jalgaon, Maharashtra — Delivering Infrastructure, Construction & Government Tendering Solutions.',
    demoConfirmationNote:
      'Thank you! Your inquiry has been recorded in this frontend demonstration portal (saved locally in your browser). For immediate official communication, please call +91 87880 25884 or email sbninfraservices@gmail.com.',
    enableScrollReveal: true,
    showDemoBadges: true,
  },
};
