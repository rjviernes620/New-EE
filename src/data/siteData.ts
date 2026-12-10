import type { IconName } from "../components/Icons";

export type ServiceSlug =
  | "esos"
  | "secr"
  | "net-zero"
  | "procurement"
  | "site-audits"
  | "enco";

export interface ServiceItem {
  slug: ServiceSlug;
  number: string;
  title: string;
  shortTitle: string;
  navSummary: string;
  tagline: string;
  heroDescription: string;
  icon: IconName;
  primaryMetric: { value: string; label: string };
  secondaryMetric: { value: string; label: string };
  whoItIsFor: string[];
  deliverables: { title: string; description: string }[];
  processSteps: { step: string; title: string; description: string }[];
  outcomes: { stat: string; label: string }[];
  faqs: { question: string; answer: string }[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: "Compliance" | "Net Zero" | "Procurement" | "Culture & EnCo";
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  featured?: boolean;
  theme: "emerald" | "lime" | "sage" | "moss";
  keyTakeaways: string[];
  sections: { heading: string; paragraphs: string[] }[];
}

export type ClientCategory =
  | "Finance & Markets"
  | "Retail & Hospitality"
  | "Public & Education"
  | "Industrial & Logistics";

export interface ClientEntry {
  name: string;
  category: ClientCategory;
  sectorLabel: string;
  focus: string;
  monogram: string;
}

export interface ClientSpotlight {
  sector: string;
  clientLabel: string;
  challenge: string;
  delivery: string;
  outcomeTag: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  eyebrow: string;
  qualifications: string;
  bio: string;
  focusAreas: string[];
  photoUrl?: string;
  theme: "dark" | "sage";
}

export interface DirectContactPerson {
  id: string;
  initials: string;
  name: string;
  role: string;
  focusNote: string;
  email: string;
  phone: string;
  phoneHref: string;
}

export const services: ServiceItem[] = [
  {
    slug: "esos",
    number: "01",
    title: "ESOS Surveys",
    shortTitle: "ESOS Surveys",
    navSummary: "Lead Assessor audits, action plans & statutory Phase compliance.",
    tagline: "Compliance turned into measurable commercial savings",
    heroDescription:
      "Mandatory Energy Savings Opportunity Scheme assessments delivered directly by a Chartered Lead Assessor—combining rigorous regulatory sign-off with practical, costed recommendations.",
    icon: "shield",
    primaryMetric: { value: "Phase 4", label: "Ready & Lead Assessor led" },
    secondaryMetric: { value: "100%", label: "Audit & action plan coverage" },
    whoItIsFor: [
      "UK undertakings employing 250 or more staff across offices, retail, logistics, or manufacturing.",
      "Organisations with annual turnover exceeding £44m and balance sheet total over £38m.",
      "Multi-site groups requiring coordinated building, industrial process, and fleet transport audits.",
      "Leadership teams looking beyond tick-box compliance to uncover realistic 10–25% energy savings.",
    ],
    deliverables: [
      {
        title: "Total Energy Consumption Profiling",
        description:
          "12-month data collation across electricity, gas, thermal fuels, and grey/commercial transport to establish your compliant energy baseline.",
      },
      {
        title: "Significant Energy Area Audits",
        description:
          "In-depth technical site visits covering at least 95% of your total energy consumption, examining HVAC, lighting, controls, and process loads.",
      },
      {
        title: "Costed Opportunity Register",
        description:
          "Clear capital cost, annual kWh reduction, carbon saving, and simple payback calculations tailored to your operational realities.",
      },
      {
        title: "ESOS Action Plan & Progress Updates",
        description:
          "Structured post-audit action planning and annual progress reporting so your board stays ahead of Environment Agency deadlines.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Qualification & Data Scope",
        description:
          "We confirm organisational boundaries, gather 12 months of utility and transport fuel records, and identify significant energy uses.",
      },
      {
        step: "02",
        title: "On-Site Engineering Surveys",
        description:
          "John Carden conducts physical site appraisals—never delegating to junior checklists—to spot real operational waste and control improvements.",
      },
      {
        step: "03",
        title: "Opportunity Modelling & Action Plan",
        description:
          "Every recommendation is ranked by financial payback, operational feasibility, and decarbonisation impact into a board-ready report.",
      },
      {
        step: "04",
        title: "Lead Assessor Sign-Off & Notification",
        description:
          "Formal Chartered Lead Assessor verification, evidence pack archiving, and submission support through the compliance portal.",
      },
    ],
    outcomes: [
      { stat: "95%+", label: "Energy spend audited with precision" },
      { stat: "12–24m", label: "Typical payback on low-cost controls" },
      { stat: "1:1", label: "Direct Chartered Lead Assessor delivery" },
    ],
    faqs: [
      {
        question: "Do we qualify for ESOS if our headcount is under 250?",
        answer:
          "You may still qualify if your turnover exceeds £44m and your balance sheet exceeds £38m, or if you belong to a UK corporate group where another entity meets the threshold. We run a fast qualification check on our discovery call.",
      },
      {
        question: "What changed with ESOS Action Plans and Annual Progress Updates?",
        answer:
          "Following Phase 3 reforms, qualifying organisations must now submit formal ESOS Action Plans and follow-up annual progress updates outlining which energy-saving measures are being implemented and why.",
      },
      {
        question: "Can ESOS surveys link directly into our Net Zero or SECR work?",
        answer:
          "Yes. We structure your ESOS energy dataset and audit findings so they feed cleanly into SECR disclosures and multi-year Net Zero capital roadmaps without duplicating effort.",
      },
    ],
  },
  {
    slug: "secr",
    number: "02",
    title: "SECR Reporting",
    shortTitle: "SECR Reporting",
    navSummary: "Audit-ready Scope 1, 2 & 3 carbon reporting for annual accounts.",
    tagline: "Clear, defensible energy and carbon disclosures",
    heroDescription:
      "Streamlined Energy and Carbon Reporting designed for finance directors, sustainability leads, and auditors—turning scattered utility and mileage data into compliant Directors' Report narratives.",
    icon: "fileText",
    primaryMetric: { value: "Scope 1–3", label: "DEFRA conversion factors" },
    secondaryMetric: { value: "Audit-Ready", label: "Directors' Report output" },
    whoItIsFor: [
      "Quoted companies of any size required to disclose global energy use and GHG emissions.",
      "Large unquoted companies and LLPs meeting two of three criteria: 250+ staff, £36m+ turnover, £18m+ balance sheet.",
      "Finance and ESG teams needing verifiable methodologies that stand up to external financial audit.",
      "Growing businesses preparing voluntary SECR-aligned disclosures for tenders and stakeholders.",
    ],
    deliverables: [
      {
        title: "Utility & Fleet Data Validation",
        description:
          "Reconciliation of electricity, natural gas, heating fuels, company vehicles, and reimbursed business mileage with gap-filling transparency.",
      },
      {
        title: "UK Government GHG Calculations",
        description:
          "Accurate conversion of kWh and fuel volumes into tonnes of CO2e using the latest DESNZ / DEFRA emission factors.",
      },
      {
        title: "Intensity Ratio Benchmarking",
        description:
          "Selection and year-on-year tracking of the most meaningful commercial intensity metrics (per £m revenue, per FTE, or per sq m).",
      },
      {
        title: "Directors' Report Narrative",
        description:
          "Concise, publication-ready prose detailing energy efficiency actions undertaken during the financial year, plus full supporting audit trail.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Reporting Boundary Alignment",
        description:
          "We align energy data collection with your financial year-end and corporate consolidation structure.",
      },
      {
        step: "02",
        title: "Data Audit & Gap Resolution",
        description:
          "Meters, landlord recharges, and transport logs are verified for completeness, flagging billing anomalies along the way.",
      },
      {
        step: "03",
        title: "Emissions & Intensity Modelling",
        description:
          "Scope 1, Scope 2 (location and market-based), and relevant Scope 3 transport emissions are calculated alongside prior-year comparisons.",
      },
      {
        step: "04",
        title: "Board Narrative & Auditor Pack",
        description:
          "You receive the final wording for your statutory accounts plus a clean calculation workbook for your financial auditors.",
      },
    ],
    outcomes: [
      { stat: "Zero", label: "Last-minute audit scrambles" },
      { stat: "100%", label: "Aligned with Companies Act rules" },
      { stat: "YoY", label: "Clear intensity trend tracking" },
    ],
    faqs: [
      {
        question: "How early before our financial year-end should we start SECR?",
        answer:
          "Ideally we establish your data collection template 4–6 weeks before year-end so final Q4 invoices can be slotted straight in ahead of your audit deadline.",
      },
      {
        question: "Can we report both location-based and market-based electricity emissions?",
        answer:
          "Yes. While SECR mandates location-based grid factors, including market-based figures lets organisations on certified renewable tariffs demonstrate the impact of green procurement.",
      },
      {
        question: "What if some sites are serviced offices with unmetered landlord bills?",
        answer:
          "We apply recognised floor-area or benchmark estimation methodologies and document every assumption clearly so auditors can sign off without friction.",
      },
    ],
  },
  {
    slug: "net-zero",
    number: "03",
    title: "Net Zero Strategies",
    shortTitle: "Net Zero Strategies",
    navSummary: "Pragmatic decarbonisation roadmaps grounded in ROI.",
    tagline: "Credible decarbonisation built on engineering reality",
    heroDescription:
      "We help organisations move from high-level pledges to funded, engineering-led Net Zero roadmaps—sequenced to slash operational waste first before committing major capital expenditure.",
    icon: "leaf",
    primaryMetric: { value: "4-Stage", label: "Structured transition model" },
    secondaryMetric: { value: "Capex-Smart", label: "Savings fund future upgrades" },
    whoItIsFor: [
      "Organisations responding to public-sector PPN 06/21 or corporate supply-chain Net Zero tender requirements.",
      "Boards wanting a realistic 5-to-15 year decarbonisation pathway with transparent cost and payback curves.",
      "Estates teams weighing heat pumps, solar PV, LED retrofits, and BMS optimisation.",
      "Leadership teams wary of vague greenwashing who want numbers verified by a Chartered Energy Engineer.",
    ],
    deliverables: [
      {
        title: "Full Operational Carbon Baseline",
        description:
          "Granular breakdown of Scope 1, 2, and key Scope 3 emissions across sites, buildings, and business operations.",
      },
      {
        title: "No-Cost & Low-Cost Quick Wins",
        description:
          "Immediate BMS scheduling, tariff, setpoint, and operational adjustments that trim emissions and fund subsequent capital stages.",
      },
      {
        title: "Capital Decarbonisation Roadmap",
        description:
          "Technical and financial appraisal of LED lighting, fabric upgrades, heat decarbonisation, and on-site solar generation.",
      },
      {
        title: "Residual Offset & Governance Plan",
        description:
          "Guidance on credible verified carbon removals only for genuine residual emissions, paired with KPI governance.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Baseline & Hotspot Mapping",
        description:
          "Establish where carbon sits today across heating, power, cooling, and transport using metered half-hourly and fuel data.",
      },
      {
        step: "02",
        title: "Optimise Before You Electrify",
        description:
          "Strip out baseload waste and poor control settings first so future low-carbon plant isn't oversized or overpriced.",
      },
      {
        step: "03",
        title: "Phased Capital Modelling",
        description:
          "Sequence plant replacements at natural end-of-life alongside energy price, grid decarbonisation, and ROI projections.",
      },
      {
        step: "04",
        title: "Target Setting & Reporting",
        description:
          "Deliver a clear Net Zero Strategy & Carbon Reduction Plan ready for boards, tenders, and annual progress reviews.",
      },
    ],
    outcomes: [
      { stat: "15–30%", label: "Typical early waste reduction" },
      { stat: "PPN 06/21", label: "Tender-ready Carbon Reduction Plans" },
      { stat: "4 Stages", label: "From audit to verified Net Zero" },
    ],
    faqs: [
      {
        question: "Why start with controls and demand reduction before buying heat pumps or solar?",
        answer:
          "Cutting wasted heating and out-of-hours baseload first shrinks the size and capital cost of renewable plant required, dramatically improving whole-life project returns.",
      },
      {
        question: "Can you produce a Carbon Reduction Plan for NHS or public sector bids?",
        answer:
          "Yes. We prepare compliant PPN 06/21 Carbon Reduction Plans with credible reduction trajectories and board-ready commitment documentation.",
      },
      {
        question: "Do you stay involved to oversee implementation?",
        answer:
          "Yes—we can support supplier specification review, contractor tender evaluation, and post-installation verification so projected savings actually materialise.",
      },
    ],
  },
  {
    slug: "procurement",
    number: "04",
    title: "Energy Procurement",
    shortTitle: "Energy Procurement",
    navSummary: "Independent market timing, green tariffs & bill validation.",
    tagline: "Smarter buying, transparent pricing, zero hidden agendas",
    heroDescription:
      "Volatile wholesale markets punish passive contract renewals. We deliver truly independent procurement strategies—aligning contract structure, risk tolerance, and renewable provenance with your commercial goals.",
    icon: "bolt",
    primaryMetric: { value: "100%", label: "Transparent fee & commission clarity" },
    secondaryMetric: { value: "REGO", label: "Verified renewable supply options" },
    whoItIsFor: [
      "Businesses facing upcoming electricity or gas renewals wanting clear, unbiased market comparison.",
      "Multi-site portfolios seeking aligned contract end-dates, flexible baskets, or consolidated billing.",
      "Sustainability-focused organisations transitioning to backed renewable (REGO / RGGO) tariffs.",
      "Finance teams tired of opaque broker commissions and unexplained non-commodity pass-through charges.",
    ],
    deliverables: [
      {
        title: "Contract & Load Profile Review",
        description:
          "Analysis of half-hourly load shapes, available capacity (kVA) charges, and current supplier terms to remove hidden over-payments.",
      },
      {
        title: "Whole-Market Tender Comparison",
        description:
          "Side-by-side evaluation of fixed, flex, and green supply quotes from vetted UK commercial suppliers.",
      },
      {
        title: "Renewable & PPA Advisory",
        description:
          "Guidance on REGO-backed contracts, sleeved corporate PPAs, and additionality claims that withstand ESG scrutiny.",
      },
      {
        title: "Ongoing Bill Validation & Capacity Checks",
        description:
          "Spot-checking invoices against contracted unit rates, standing charges, and seasonal demand penalties.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Portfolio & Contract Audit",
        description:
          "We gather meter numbers (MPAN/MPRN), termination windows, and 12 months of half-hourly consumption profiles.",
      },
      {
        step: "02",
        title: "Strategy & Timing Design",
        description:
          "Agree whether fixed budget certainty or staged wholesale purchasing best fits your risk appetite and market conditions.",
      },
      {
        step: "03",
        title: "Supplier Tender & Negotiation",
        description:
          "In partnership with specialist procurement capability, we run competitive tenders with full cost and margin transparency.",
      },
      {
        step: "04",
        title: "Smooth Onboarding & Verification",
        description:
          "Manage supplier switches, termination notices, and first-bill verification so savings hit your bottom line cleanly.",
      },
    ],
    outcomes: [
      { stat: "30+", label: "Years navigating UK energy markets" },
      { stat: "Clear", label: "Like-for-like supplier comparisons" },
      { stat: "0%", label: "Hidden pass-through surprises" },
    ],
    faqs: [
      {
        question: "How far ahead of renewal should we review our energy contracts?",
        answer:
          "Starting 6 to 12 months ahead gives you flexibility to watch wholesale dips rather than being forced into an emergency renewal window.",
      },
      {
        question: "Can you check if our current kVA availability capacity is too high?",
        answer:
          "Yes. Many commercial sites pay thousands each year for excess capacity set years ago—reducing unused kVA often creates instant risk-free savings.",
      },
      {
        question: "Are green business tariffs genuinely zero-carbon?",
        answer:
          "Not all green tariffs are equal. We explain the provenance behind REGO certificates and help you select options that genuinely support your ESG reporting.",
      },
    ],
  },
  {
    slug: "site-audits",
    number: "05",
    title: "Site Appraisals & Audits",
    shortTitle: "Site Appraisals & Audits",
    navSummary: "On-site technical audits of HVAC, lighting, controls & water.",
    tagline: "Forensic engineering insight across your buildings and plant",
    heroDescription:
      "Desk spreadsheets never spot a stuck damper, poorly zoned boiler, or running compressed air leak. Our hands-on site appraisals uncover practical, fast-payback efficiency gains inside your live operations.",
    icon: "building",
    primaryMetric: { value: "Chartered", label: "On-site engineering inspection" },
    secondaryMetric: { value: "Costed", label: "Prioritised payback schedule" },
    whoItIsFor: [
      "Commercial offices, retail estates, heritage venues, studios, and industrial facilities.",
      "Operations directors seeing unexplained baseload spikes or rising utility spend despite lower occupancy.",
      "Organisations preparing capital budgets who need independent business cases before engaging contractors.",
      "Sites looking to reduce both energy and water consumption simultaneously.",
    ],
    deliverables: [
      {
        title: "Building Services & Plant Inspection",
        description:
          "Physical assessment of boilers, chillers, air handling units, heat pumps, refrigeration, and distribution pipework.",
      },
      {
        title: "BMS & Control Strategy Review",
        description:
          "Interrogation of time schedules, deadbands, weather compensation, frost protection, and night-setback settings.",
      },
      {
        title: "Out-of-Hours Baseload Analysis",
        description:
          "Matching half-hourly smart meter signatures against physical site walkarounds to eliminate phantom overnight loads.",
      },
      {
        title: "Water & Fabric Opportunity Report",
        description:
          "Practical recommendations on lighting upgrades, insulation, glazing, compressed air, and water efficiency measures.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Pre-Visit Metering Diagnostics",
        description:
          "Before stepping on site, we analyse 12 months of half-hourly demand curves to pinpoint anomalies and out-of-hours waste.",
      },
      {
        step: "02",
        title: "Full Technical Walkaround",
        description:
          "Detailed inspection of plant rooms, risers, tenant spaces, BMS head-end schedules, and operational habits with site staff.",
      },
      {
        step: "03",
        title: "Engineering & Payback Appraisal",
        description:
          "Each finding is quantified for kWh, cost, and CO2e savings, grouped into immediate control fixes and capital projects.",
      },
      {
        step: "04",
        title: "Action Walkthrough",
        description:
          "We present findings directly to facilities and finance stakeholders so maintenance teams can act from day one.",
      },
    ],
    outcomes: [
      { stat: "10–25%", label: "Typical site efficiency potential" },
      { stat: "Immediate", label: "BMS & scheduling wins identified" },
      { stat: "Independent", label: "No hardware sales bias" },
    ],
    faqs: [
      {
        question: "Do you sell lighting, solar, or HVAC equipment?",
        answer:
          "No. Because we are 100% independent and do not sell hardware, every recommendation is made purely in your organisation's commercial and technical interest.",
      },
      {
        question: "How disruptive is a site appraisal to daily staff operations?",
        answer:
          "Minimal. We shadow your facilities or operations lead for a structured walkaround (typically half a day to one day per building) with zero downtime.",
      },
      {
        question: "What happens if we don't have sub-metering across every zone?",
        answer:
          "We combine main fiscal half-hourly profiles, plant nameplate ratings, operational schedules, and spot measurements to build an accurate energy balance.",
      },
    ],
  },
  {
    slug: "enco",
    number: "06",
    title: "EnCo Support",
    shortTitle: "EnCo Support",
    navSummary: "Energy Conscious Organisation behaviour programmes & accreditation.",
    tagline: "Turning everyday workplace habits into lasting energy savings",
    heroDescription:
      "Even the smartest building controls underperform without engaged people. As an EnCo Registered Consultant, we help teams embed energy-conscious culture and achieve recognised accreditation.",
    icon: "users",
    primaryMetric: { value: "EnCo", label: "Energy Institute & ESTA backed" },
    secondaryMetric: { value: "5–15%", label: "Behaviour-led savings potential" },
    whoItIsFor: [
      "Organisations that have invested in plant upgrades and now want staff habits to lock in the gains.",
      "Multi-department offices, arts venues, universities, and retail groups seeking visible ESG engagement.",
      "Sustainability committees looking for a proven, structured framework rather than one-off poster campaigns.",
      "Employers pursuing formal Energy Conscious Organisation (EnCo) accreditation.",
    ],
    deliverables: [
      {
        title: "Culture & Engagement Baseline",
        description:
          "Assessment of current staff awareness, facilities communication loops, and operational ownership across your estate.",
      },
      {
        title: "Energy Champion Network Setup",
        description:
          "Practical coaching, toolkits, and light-touch checklists empowering local champions across floors or branches.",
      },
      {
        title: "Feedback & Data Storytelling",
        description:
          "Translating smart meter trends into clear, motivating updates that show teams the real impact of their actions.",
      },
      {
        title: "EnCo Accreditation Readiness",
        description:
          "Structured evidence gathering and guidance toward achieving the Energy Institute & ESTA backed EnCo mark.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Discover Current Habits",
        description:
          "Understand how staff interact with heating, cooling, lighting, and equipment alongside existing meter trends.",
      },
      {
        step: "02",
        title: "Design Tailored Programme",
        description:
          "Build a pragmatic calendar of briefings, champion workshops, and visible operational nudges matched to your culture.",
      },
      {
        step: "03",
        title: "Engage & Measure",
        description:
          "Launch initiatives with live meter feedback loops so teams celebrate tangible drops in out-of-hours and peak consumption.",
      },
      {
        step: "04",
        title: "Sustain & Accredit",
        description:
          "Embed routines into onboarding and facilities reviews, supporting formal EnCo recognition.",
      },
    ],
    outcomes: [
      { stat: "Low Capex", label: "High-return cultural efficiency" },
      { stat: "EnCo", label: "Recognised industry accreditation" },
      { stat: "Lasting", label: "Prevents post-audit energy drift" },
    ],
    faqs: [
      {
        question: "What is EnCo accreditation?",
        answer:
          "EnCo (Energy Conscious Organisation) is a framework backed by the Energy Institute and ESTA that recognises organisations successfully embedding staff behaviour change to cut energy waste.",
      },
      {
        question: "Is behaviour change really worthwhile if we already have an automated BMS?",
        answer:
          "Yes—occupant overrides, propped-open loading doors, local heaters, and unswitched studio/IT equipment routinely account for 5–15% of avoidable spend even in BMS-controlled buildings.",
      },
      {
        question: "How long does an EnCo support programme run?",
        answer:
          "Initial setup and champion mobilisation usually spans 3–6 months, with light-touch quarterly check-ins to keep momentum and prepare accreditation evidence.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}

export const aboutData = {
  foundedYear: 1994,
  yearsExperience: 32,
  directorName: "John Carden",
  directorTitle: "Founder & Principal Energy Consultant",
  directorQualifications:
    "CEng • Chartered Energy Engineer • Chartered Energy Manager • Fellow of the Energy Institute (FEI) • Member of RPEC • EnCo Registered Consultant",
  headline: "Independent energy expertise grounded in three decades of engineering reality.",
  intro:
    "Founded in 1994, Economic Energy (UK) Ltd is one of the UK's longest-established independent energy management consultancies. Led by Chartered Energy Engineer John Carden alongside Yolanda Danday, we deliver senior-level advisory from initial site walkaround through to boardroom sign-off.",
  philosophy:
    "We don't sell boilers, LEDs, or biased supplier contracts. Our sole commitment is helping private and public sector organisations buy smarter, eliminate operational waste, satisfy complex regulations, and build credible Net Zero pathways.",
  team: [
    {
      id: "john-carden",
      name: "John Carden",
      initials: "JC",
      role: "Founder & Principal Energy Consultant",
      eyebrow: "Chartered Engineering Leadership",
      qualifications:
        "CEng • Chartered Energy Engineer • Chartered Energy Manager • Fellow of the Energy Institute (FEI) • RPEC • EnCo Registered Consultant",
      bio: "John founded Economic Energy in 1994 and personally oversees technical site appraisals, ESOS Lead Assessor compliance, SECR reporting, and Net Zero engineering roadmaps across private and public estates.",
      focusAreas: [
        "ESOS Lead Assessor",
        "Site Appraisals & BMS",
        "Net Zero Engineering",
        "SECR & Carbon Governance",
      ],
      photoUrl: "",
      theme: "dark",
    },
    {
      id: "yolanda-danday",
      name: "Yolanda Danday",
      initials: "YD",
      role: "Director of Client Operations & Sustainability Programmes",
      eyebrow: "Client Strategy & Delivery",
      qualifications:
        "Client Advisory • Sustainability Reporting • Stakeholder & EnCo Programme Coordination • Portfolio Operations",
      bio: "Yolanda works closely with client finance, facilities, and ESG teams to coordinate multi-site data collection, guide EnCo workplace engagement initiatives, and keep compliance and procurement timelines running smoothly.",
      focusAreas: [
        "SECR Data Coordination",
        "EnCo Culture & Engagement",
        "Multi-Site Client Delivery",
        "Sustainability Roadmaps",
      ],
      photoUrl: "",
      theme: "sage",
    },
  ] as TeamMember[],
  credentials: [
    {
      title: "Chartered Energy Engineer",
      detail: "Rigorous engineering discipline applied to heating, cooling, power, and building physics.",
    },
    {
      title: "Fellow of the Energy Institute (FEI)",
      detail: "Recognised senior standing across the UK energy management profession.",
    },
    {
      title: "Chartered Energy Manager",
      detail: "Strategic command of metering, tariff structures, compliance, and portfolio governance.",
    },
    {
      title: "RPEC & ESOS Lead Assessor",
      detail: "Registered Professional Energy Consultant qualified for statutory ESOS Phase sign-off.",
    },
    {
      title: "EnCo Registered Consultant",
      detail: "Accredited specialist in Energy Conscious Organisation staff behaviour-change programmes.",
    },
  ],
  milestones: [
    {
      year: "1994",
      title: "Founded in the UK",
      description:
        "Economic Energy established to give businesses unbiased, engineering-led advice on utility efficiency and cost reduction.",
    },
    {
      year: "2004",
      title: "Multi-Sector Expansion",
      description:
        "Extended technical auditing and strategic energy management across retail chains, finance institutions, media studios, and arts venues.",
    },
    {
      year: "2015",
      title: "ESOS Leadership",
      description:
        "Became a trusted Lead Assessor practice guiding large UK undertakings through Phase 1, Phase 2, Phase 3, and now Phase 4 obligations.",
    },
    {
      year: "2020",
      title: "SECR & Net Zero Integration",
      description:
        "Unified statutory carbon reporting with multi-stage decarbonisation roadmaps and EnCo cultural engagement frameworks.",
    },
    {
      year: "Today",
      title: "30+ Years Independent",
      description:
        "Continuing 1:1 Chartered consultancy support nationwide—combining heritage engineering rigor with modern climate targets.",
    },
  ],
  sectors: [
    {
      name: "Retail & Hospitality",
      detail: "Multi-site estates balancing customer comfort, refrigeration, and lighting controls.",
    },
    {
      name: "Financial & Professional Services",
      detail: "City offices, SECR disclosures, ESOS compliance, and landlord-tenant energy clarity.",
    },
    {
      name: "Media, Broadcast & Studios",
      detail: "High-intensity production spaces, HVAC acoustics, and complex peak load profiles.",
    },
    {
      name: "Arts, Culture & Heritage",
      detail: "Sensitive conservation environments requiring low-energy climate stability.",
    },
    {
      name: "Public Sector & Education",
      detail: "Schools, civic buildings, and decarbonisation plans built around tight capital budgets.",
    },
    {
      name: "Commercial & Light Industrial",
      detail: "Process optimisation, compressed air, boiler efficiency, and kVA capacity savings.",
    },
  ],
  values: [
    {
      title: "100% Independent",
      description: "We never push hardware for commission. Every recommendation is judged strictly on merit and payback.",
    },
    {
      title: "Senior-Led Always",
      description: "Your sites and board reports are handled directly by a Chartered Energy Engineer, never handed off to junior templates.",
    },
    {
      title: "Commercial Clarity",
      description: "Sustainability only sticks when the financial case makes sense. We speak both engineering and finance fluently.",
    },
    {
      title: "Measured Follow-Through",
      description: "From BMS tweak to annual progress verification, we focus on savings that actually show up on your meter.",
    },
  ],
  clients: [
    {
      name: "Citibank",
      category: "Finance & Markets",
      sectorLabel: "Global Banking & Financial Services",
      focus: "Commercial office energy strategy & high-reliability estate audits",
      monogram: "CB",
    },
    {
      name: "Marriott",
      category: "Retail & Hospitality",
      sectorLabel: "International Hospitality",
      focus: "24/7 HVAC, domestic hot water & guest-comfort efficiency",
      monogram: "MR",
    },
    {
      name: "King's College London",
      category: "Public & Education",
      sectorLabel: "Higher Education",
      focus: "Complex campus buildings, academic estates & decarbonisation",
      monogram: "KCL",
    },
    {
      name: "City of London Police",
      category: "Public & Education",
      sectorLabel: "Public Sector & Civic Estates",
      focus: "Operational resilience, compliance & building controls optimisation",
      monogram: "CLP",
    },
    {
      name: "Wren Kitchens",
      category: "Retail & Hospitality",
      sectorLabel: "National Retail & Manufacturing",
      focus: "Showroom portfolio audits, ESOS compliance & cost reduction",
      monogram: "WK",
    },
    {
      name: "Majestic",
      category: "Retail & Hospitality",
      sectorLabel: "Specialist Multi-Site Retail",
      focus: "Branch lighting, heating controls & portfolio energy management",
      monogram: "MJ",
    },
    {
      name: "Sika",
      category: "Industrial & Logistics",
      sectorLabel: "Specialty Chemicals & Manufacturing",
      focus: "Industrial process energy surveys & statutory compliance",
      monogram: "SK",
    },
    {
      name: "Toll",
      category: "Industrial & Logistics",
      sectorLabel: "Global Logistics & Warehousing",
      focus: "Distribution centre lighting, fleet transport & ESOS auditing",
      monogram: "TL",
    },
    {
      name: "MTS",
      category: "Industrial & Logistics",
      sectorLabel: "Commercial Operations & Services",
      focus: "Fleet and site utility profiling & efficiency recommendations",
      monogram: "MTS",
    },
  ] as ClientEntry[],
  clientSpotlights: [
    {
      sector: "Commercial Banking & City Offices",
      clientLabel: "Multi-floor financial estates",
      challenge:
        "Managing round-the-clock trading, server cooling, and tenant comfort while keeping baseload consumption disciplined.",
      delivery:
        "Granular half-hourly metering diagnostics paired with BMS schedule refinement and audit-ready statutory reporting.",
      outcomeTag: "Precision Baseload Control",
    },
    {
      sector: "National Retail & Hospitality Groups",
      clientLabel: "Distributed UK branch portfolios",
      challenge:
        "Maintaining consistent customer environments across dozens of branches and hotels without runaway heating and lighting spend.",
      delivery:
        "Standardised site appraisal benchmarks, ESOS Lead Assessor sign-off, and targeted EnCo staff awareness toolkits.",
      outcomeTag: "Portfolio-Wide Consistency",
    },
    {
      sector: "Higher Education & Civic Institutions",
      clientLabel: "Heritage & mission-critical campuses",
      challenge:
        "Decarbonising diverse legacy buildings with varying occupancy patterns inside strict public-sector capital budgets.",
      delivery:
        "Phased Net Zero roadmaps prioritising low-cost operational controls before funded plant electrification.",
      outcomeTag: "Capex-Smart Decarbonisation",
    },
  ] as ClientSpotlight[],
};

export const blogPosts: BlogPost[] = [
  {
    slug: "esos-phase-4-action-plans-what-boards-need-now",
    title: "ESOS Action Plans & Annual Progress: Turning Compliance Into Real Savings",
    category: "Compliance",
    date: "November 2026",
    readTime: "5 min read",
    author: "John Carden",
    authorRole: "Chartered Energy Engineer & Lead Assessor",
    excerpt:
      "ESOS is no longer a once-every-four-years audit tucked into a drawer. Here is how to structure your action plan and annual updates so the work pays for itself.",
    featured: true,
    theme: "emerald",
    keyTakeaways: [
      "Annual ESOS progress updates require boards to track implementation against stated targets.",
      "Prioritising no-cost BMS and scheduling fixes funds later capital projects.",
      "Aligning ESOS datasets with SECR prevents double-handling utility records.",
    ],
    sections: [
      {
        heading: "From Four-Year Snapshot to Continuous Governance",
        paragraphs: [
          "For many qualifying UK organisations, earlier ESOS phases felt like a cyclical compliance hurdle: gather twelve months of utility bills, complete site audits, submit a notification, and move on.",
          "With formal ESOS Action Plans and mandatory annual progress updates now embedded in the scheme, the Environment Agency expects a clear thread linking identified opportunities to genuine implementation.",
        ],
      },
      {
        heading: "Sequence Quick Wins Before Heavy Capex",
        paragraphs: [
          "The most resilient action plans don't overload year one with high-capex plant replacements. Instead, they capture immediate no-cost and low-cost control adjustments—such as narrowing heating deadbands, adjusting air-handling unit timeclocks, and trimming out-of-hours baseload.",
          "Those early savings build internal credibility with finance directors and create measurable cashflow momentum ahead of larger LED, solar, or heat pump investments.",
        ],
      },
      {
        heading: "One Clean Dataset Across ESOS and SECR",
        paragraphs: [
          "When metered electricity, gas, and fleet mileage logs are structured cleanly from the outset, your ESOS energy baseline becomes the exact foundation for annual SECR disclosures—saving management time and removing audit discrepancies.",
        ],
      },
    ],
  },
  {
    slug: "optimise-before-you-electrify-net-zero-order-of-merit",
    title: "Optimise Before You Electrify: The Commercial Order of Merit for Net Zero",
    category: "Net Zero",
    date: "October 2026",
    readTime: "6 min read",
    author: "John Carden",
    authorRole: "Chartered Energy Engineer",
    excerpt:
      "Replacing an oversized gas boiler with an oversized heat pump simply locks in avoidable capital cost. Why demand reduction must come first.",
    theme: "lime",
    keyTakeaways: [
      "Reducing building thermal demand by 25% directly shrinks required heat pump capacity.",
      "Electricity still carries higher unit costs than gas—making efficiency critical before electrification.",
      "Phased plant replacement at end-of-life protects ROI.",
    ],
    sections: [
      {
        heading: "The Hidden Trap of Premature Electrification",
        paragraphs: [
          "Under pressure to demonstrate rapid climate progress, some estates rush straight to quoting heat pumps or large-scale electrical plant without checking how efficiently their buildings currently operate.",
          "If a building is overheating unoccupied zones, running ventilation at weekends, or losing heat through uninsulated plant valves, sizing low-carbon heating against inflated historical load wastes tens of thousands in unnecessary capital.",
        ],
      },
      {
        heading: "The Four-Stage Economic Energy Sequence",
        paragraphs: [
          "Our four-stage Net Zero framework tackles baseline measurement first, followed by no-cost/low-cost operational tuning, then targeted capital upgrades—and only then addresses genuine residual emissions through verified offsets.",
          "By driving down kWh demand first, electrical supply upgrades are smaller, COP efficiency is higher, and operating budgets remain protected.",
        ],
      },
    ],
  },
  {
    slug: "secr-audit-trail-avoiding-year-end-reporting-headaches",
    title: "Building an Audit-Proof SECR Trail Before Financial Year-End",
    category: "Compliance",
    date: "September 2026",
    readTime: "4 min read",
    author: "John Carden",
    authorRole: "Chartered Energy Manager",
    excerpt:
      "How finance and ESG teams can eliminate missing landlord bills, mileage gaps, and last-minute auditor queries in their annual Directors' Report.",
    theme: "sage",
    keyTakeaways: [
      "Agree corporate boundary and intensity ratios ahead of year-end.",
      "Document estimation methods transparently for unmetered serviced offices.",
      "Include both energy efficiency narrative and prior-year benchmarks.",
    ],
    sections: [
      {
        heading: "Why SECR Trips Up Finance Teams",
        paragraphs: [
          "Statutory SECR figures sit inside the annual Directors' Report, meaning external financial auditors review carbon numbers with the same scrutiny applied to revenue and accruals.",
          "Most delays stem not from calculation errors, but from missing multi-tenant utility recharges, inconsistent mileage expense formats, or unrecorded site openings mid-year.",
        ],
      },
      {
        heading: "Practical Steps That Save Weeks",
        paragraphs: [
          "Establishing a quarterly meter and mileage log, locking in your chosen commercial intensity ratio early, and keeping a clear calculation workbook with current DEFRA factors turns year-end reporting into a calm, repeatable sign-off.",
        ],
      },
    ],
  },
  {
    slug: "why-behaviour-change-remains-highest-roi-efficiency-lever",
    title: "Why Staff Behaviour Remains the Highest-ROI Energy Lever",
    category: "Culture & EnCo",
    date: "August 2026",
    readTime: "5 min read",
    author: "John Carden",
    authorRole: "EnCo Registered Consultant",
    excerpt:
      "Automation gets buildings halfway there. Embedding an Energy Conscious Organisation (EnCo) culture closes the 10–15% gap caused by everyday overrides.",
    theme: "moss",
    keyTakeaways: [
      "Technology alone rarely prevents local heaters, propped doors, or out-of-hours equipment loads.",
      "Feedback loops using real meter wins motivate teams far better than generic posters.",
      "EnCo accreditation provides a clear governance structure for lasting engagement.",
    ],
    sections: [
      {
        heading: "Where Automated Controls Meet Human Reality",
        paragraphs: [
          "Walk through almost any modern office after 7pm and you will still find studio screens glowing, kitchen equipment simmering, or staff overriding thermostats because a zone felt stuffy at midday.",
          "Without explaining the 'why' behind control strategies and giving teams simple ownership, technical savings steadily erode over twelve months.",
        ],
      },
      {
        heading: "The EnCo Approach to Lasting Change",
        paragraphs: [
          "Backed by the Energy Institute and ESTA, the EnCo framework treats workplace energy culture as a structured operational discipline—pairing local champions with crisp meter feedback so teams see tangible weekly results.",
        ],
      },
    ],
  },
  {
    slug: "hidden-kva-capacity-and-baseload-leaks-on-commercial-sites",
    title: "What Half-Hourly Smart Meter Data Reveals in the First 30 Minutes",
    category: "Net Zero",
    date: "July 2026",
    readTime: "4 min read",
    author: "John Carden",
    authorRole: "Chartered Energy Engineer",
    excerpt:
      "Before stepping onto a site, 30-minute interval data exposes overnight baseloads, weekend plant schedules, and inflated kVA capacity charges.",
    theme: "emerald",
    keyTakeaways: [
      "Overnight baseloads exceeding 30% of daytime peak almost always point to control waste.",
      "Reviewing authorised kVA capacity against maximum demand can unlock immediate savings.",
      "Visual load profiles guide physical site walkarounds straight to root causes.",
    ],
    sections: [
      {
        heading: "Reading the Pulse of a Building",
        paragraphs: [
          "Every commercial building leaves a distinct electrical signature across 17,520 half-hour intervals each year. Plotting weekday against Sunday load curves instantly shows whether HVAC, lighting, and IT loads truly shut down when staff go home.",
        ],
      },
      {
        heading: "Turning Diagnostics Into Action On Site",
        paragraphs: [
          "Armed with interval anomalies, an experienced engineer walks directly into plant rooms knowing what to check—turning abstract graphs into fixed timeclocks, adjusted variable speed drives, and lower monthly invoices.",
        ],
      },
    ],
  },
  {
    slug: "navigating-green-business-tariffs-without-overpaying",
    title: "Green Business Tariffs & Procurement Timing: Cutting Through the Noise",
    category: "Procurement",
    date: "June 2026",
    readTime: "5 min read",
    author: "John Carden",
    authorRole: "Principal Consultant",
    excerpt:
      "How to balance budget certainty, wholesale market timing, and credible REGO renewable backing without falling for opaque broker commissions.",
    theme: "sage",
    keyTakeaways: [
      "Start renewal planning 6–12 months before contract expiry to avoid forced distress buying.",
      "Demand full visibility into supplier pass-through charges and brokerage margins.",
      "Verify REGO / RGGO provenance when claiming zero-emission electricity in ESG reports.",
    ],
    sections: [
      {
        heading: "Why Last-Minute Renewals Cost More",
        paragraphs: [
          "Waiting until the final 30 days before a supply contract ends leaves businesses exposed to whatever wholesale spike happens to land that week. Early preparation creates room to evaluate fixed versus staged purchasing objectively.",
        ],
      },
      {
        heading: "Independent Comparison Builds Confidence",
        paragraphs: [
          "Comparing total landed costs—unit rates, standing charges, capacity, and green certification premiums—on a true like-for-like basis empowers boards to sign contracts with complete clarity.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export const contactData = {
  director: "John Carden",
  role: "Director & Chartered Energy Engineer",
  email: "john.carden@economic-energy.com",
  phone: "077 3636 4688",
  phoneHref: "tel:+447736364688",
  location: "United Kingdom — Nationwide On-Site & Remote Advisory",
  hours: "Monday – Friday, 08:30 – 17:30 GMT",
  responseSla: "Typically replies within 1 working day",
  people: [
    {
      id: "john-carden",
      initials: "JC",
      name: "John Carden",
      role: "Founder & Principal Energy Consultant",
      focusNote: "Technical site appraisals, ESOS Lead Assessor sign-off & Net Zero engineering",
      email: "john.carden@economic-energy.com",
      phone: "077 3636 4688",
      phoneHref: "tel:+447736364688",
    },
    {
      id: "yolanda-danday",
      initials: "YD",
      name: "Yolanda Danday",
      role: "Director of Client Operations & Sustainability Programmes",
      focusNote: "SECR data coordination, EnCo workplace engagement & client delivery",
      email: "yolanda.danday@economic-energy.com",
      phone: "077 0090 0000",
      phoneHref: "tel:+447700900000",
    },
  ] as DirectContactPerson[],
  consultationTypes: [
    {
      id: "discovery",
      title: "30-Min Energy Discovery Call",
      duration: "30 mins",
      summary: "Discuss your sites, upcoming contract renewals, or overall energy goals.",
    },
    {
      id: "compliance",
      title: "ESOS / SECR Compliance Scoping",
      duration: "30 mins",
      summary: "Confirm qualification thresholds, reporting deadlines, and action plan requirements.",
    },
    {
      id: "net-zero",
      title: "Net Zero & Site Audit Scoping",
      duration: "45 mins",
      summary: "Map out technical site appraisals, decarbonisation stages, or EnCo behaviour programmes.",
    },
  ],
  faqs: [
    {
      question: "Who will I be speaking with on a scheduled consultation call?",
      answer:
        "Consultations booked via our calendar bring together our senior team—John Carden and Yolanda Danday—so technical engineering, compliance, and delivery planning are covered together. If you prefer to reach either person directly beforehand, both are individually contactable by email or phone.",
    },
    {
      question: "What should I have handy before booking a discovery call?",
      answer:
        "Nothing formal is required. If you have an approximate annual energy spend, site count, or upcoming ESOS/SECR deadline in mind, that helps—but an open conversation about your priorities is plenty to start.",
    },
    {
      question: "Do you work across the whole of the UK?",
      answer:
        "Yes. We support private and public sector organisations nationwide across England, Scotland, Wales, and Northern Ireland, combining on-site engineering visits with responsive remote advisory.",
    },
    {
      question: "How quickly can an ESOS survey, SECR report, or site audit begin?",
      answer:
        "Following our scoping call and proposal sign-off, data diagnostics typically begin within the same week, with site surveys scheduled promptly around your team's availability.",
    },
  ],
};
