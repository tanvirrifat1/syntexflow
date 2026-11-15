export const filters = [
  "All",
  "Web Development",
  "App Development",
  "DevOps & Cloud",
  "UI/UX Design",
  "LMS & Integrations",
  "QA & Automation",
  "AI & Machine Learning",
] as const;
export type Filter = (typeof filters)[number];

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  tag: string;
  cats: Filter[];
  desc: string;
  tech: string[];
  statA: string;
  statB: string;
  img?: string;
  alt?: string;
  fallback?: string;
  // detail page
  industry: string;
  duration: string;
  team: string;
  overview: string;
  challenge: string;
  solution: string[];
  results: { value: string; label: string }[];
  quote?: { text: string; name: string; role: string };
  published?: boolean;
};

// NOTE: all copy, figures and quotes below are placeholder content inferred from the design.
// Replace them with the real, client-approved case-study data.
export const projects: Project[] = [
  {
    slug: "novacare-patient-portal",
    title: "NovaCare Patient Portal",
    client: "NovaCare Health",
    year: "2024",
    tag: "Healthcare",
    cats: ["Web Development", "AI & Machine Learning"],
    desc: "HIPAA-compliant patient portal with AI-assisted triage, appointment booking and secure messaging.",
    tech: ["React", "Next.js", "PostgreSQL", "TypeScript"],
    statA: "42% faster triage",
    statB: "99.4% accuracy",
    img: "/figma/cases/nova.jpg",
    alt: "Doctor holding a phone",
    industry: "Healthcare",
    duration: "14 weeks",
    team: "5 engineers, 1 designer",
    overview:
      "NovaCare needed a single, secure place for patients to book visits, message clinicians and get guided to the right level of care without phoning the front desk.",
    challenge:
      "Legacy scheduling tools and phone-based triage created long wait times and inconsistent routing. Any replacement had to meet strict HIPAA requirements while staying simple enough for patients of every age.",
    solution: [
      "A Next.js patient portal with role-based access, audit logging and end-to-end encrypted messaging.",
      "An AI-assisted triage assistant that asks structured questions and routes cases using clinician-reviewed rules.",
      "Integrations with the existing EHR so appointments and notes stay in sync in real time.",
    ],
    results: [
      { value: "42%", label: "Faster triage" },
      { value: "99.4%", label: "Triage accuracy" },
      { value: "-31%", label: "Front-desk calls" },
      { value: "4.8/5", label: "Patient rating" },
    ],
    quote: {
      text: "SyntexFlow shipped a portal our clinicians actually trust. Triage that used to take a phone call now takes minutes.",
      name: "Dr. Sarah Whitman",
      role: "Chief Medical Officer, NovaCare Health",
    },
  },
  {
    slug: "nexacommerce-platform",
    title: "NexaCommerce Platform",
    client: "NexaRetail Inc.",
    year: "2024",
    tag: "E-commerce",
    cats: ["Web Development", "App Development"],
    desc: "High-volume commerce platform with real-time inventory, headless storefront and one-click checkout.",
    tech: ["Next.js", "Node.js", "Stripe", "Redis"],
    statA: "3.2x conversion",
    statB: "1M+ orders",
    img: "/figma/cases/skillmatrix.jpg",
    alt: "Person pointing at a laptop screen",
    industry: "E-commerce",
    duration: "16 weeks",
    team: "6 engineers, 1 designer",
    overview:
      "NexaRetail wanted to replace a monolithic storefront with a fast, headless platform able to survive flash-sale traffic.",
    challenge:
      "Page loads averaged four seconds, inventory drifted out of sync across channels, and checkout abandonment was above industry norms during peak events.",
    solution: [
      "A headless Next.js storefront with edge caching and incremental regeneration for catalog pages.",
      "A Redis-backed inventory service that reserves stock in real time across web and mobile.",
      "One-click checkout with Stripe, saved payment methods and server-side fraud checks.",
    ],
    results: [
      { value: "3.2x", label: "Conversion lift" },
      { value: "1M+", label: "Orders processed" },
      { value: "0.9s", label: "Median page load" },
      { value: "99.99%", label: "Peak-event uptime" },
    ],
  },
  {
    slug: "finpulse-analytics-saas",
    title: "FinPulse Financial Analytics SaaS",
    client: "FinPulse Analytics",
    year: "2024",
    tag: "FinTech",
    cats: ["Web Development", "AI & Machine Learning"],
    desc: "Real-time analytics dashboard with forecasting models, anomaly detection and role-based reporting.",
    tech: ["React", "Python", "GraphQL", "Vercel"],
    statA: "60% faster reports",
    statB: "SOC2 ready",
    fallback: "from-[#0b1e3f] via-[#0a1a33] to-[#050b18]",
    industry: "FinTech",
    duration: "18 weeks",
    team: "4 engineers, 1 data scientist",
    overview:
      "FinPulse offers finance teams live visibility into cash flow, spend and forecasts through a multi-tenant analytics SaaS.",
    challenge:
      "Reports took minutes to generate, forecasts lived in spreadsheets and enterprise buyers were asking for SOC2-aligned controls before signing.",
    solution: [
      "A React dashboard on a GraphQL API with streaming aggregation for sub-second charts.",
      "Python forecasting and anomaly-detection services with transparent, explainable outputs.",
      "Tenant isolation, audit trails and role-based reporting designed to a SOC2 control set.",
    ],
    results: [
      { value: "60%", label: "Faster reporting" },
      { value: "<1s", label: "Chart refresh" },
      { value: "12", label: "Enterprise accounts won" },
      { value: "SOC2", label: "Audit-ready controls" },
    ],
  },
  {
    slug: "propvault-commercial-exchange",
    title: "PropVault Commercial Exchange",
    client: "PropVault Global",
    year: "2023",
    tag: "Real Estate",
    cats: ["Web Development", "DevOps & Cloud"],
    desc: "High-volume commercial property transaction and listing exchange built for institutional investors.",
    tech: ["Next.js", "AWS", "PostgreSQL", "Terraform"],
    statA: "85% faster cycle",
    statB: "250K+ listings",
    img: "/figma/cases/propvault.jpg",
    alt: "Commercial skyscrapers seen from below",
    industry: "Real Estate",
    duration: "20 weeks",
    team: "7 engineers, 1 designer",
    overview:
      "PropVault needed an exchange where institutions list, evaluate and close commercial property deals on one platform.",
    challenge:
      "Deals were stitched together with email and PDFs, so a typical transaction took weeks. Listings data was fragmented across dozens of brokers.",
    solution: [
      "A listing and offer workflow with document rooms, e-signature and status tracking.",
      "A search platform indexing 250K+ listings with faceted filters and saved alerts.",
      "Infrastructure as code on AWS with automated, zero-downtime deployments.",
    ],
    results: [
      { value: "85%", label: "Faster transaction cycle" },
      { value: "250K+", label: "Active listings" },
      { value: "40+", label: "Broker integrations" },
      { value: "99.95%", label: "Platform uptime" },
    ],
  },
  {
    slug: "medlearn-healthcare-lms",
    title: "MedLearn Healthcare LMS",
    client: "MedLearn Academy",
    year: "2024",
    tag: "EdTech",
    cats: ["LMS & Integrations", "UI/UX Design"],
    desc: "SCORM-compliant learning platform delivering certified clinical training with deep HRIS integrations.",
    tech: ["SCORM", "React", "Node.js", "xAPI"],
    statA: "99.9% SCORM sync",
    statB: "50K+ clinicians",
    img: "/figma/cases/medlearn.jpg",
    alt: "Colleagues smiling around laptops",
    industry: "EdTech",
    duration: "12 weeks",
    team: "4 engineers, 1 designer",
    overview:
      "MedLearn delivers accredited clinical training to hospitals and needed a modern LMS that reports completion reliably.",
    challenge:
      "Course completions were frequently lost between content packages and hospital HR systems, putting clinicians' certifications at risk.",
    solution: [
      "A SCORM and xAPI compliant player with resilient, retry-safe progress syncing.",
      "HRIS and SSO integrations so rosters and completions flow automatically.",
      "A redesigned learner experience with clear progress, reminders and certificates.",
    ],
    results: [
      { value: "99.9%", label: "SCORM sync success" },
      { value: "50K+", label: "Certified clinicians" },
      { value: "92%", label: "Course completion" },
      { value: "-70%", label: "Support tickets" },
    ],
  },
  {
    slug: "skillmatrix-corporate-academy",
    title: "SkillMatrix Corporate Academy",
    client: "SkillMatrix Global",
    year: "2023",
    tag: "Enterprise",
    cats: ["LMS & Integrations", "QA & Automation"],
    desc: "Global corporate academy with adaptive learning paths, SSO and automated quality gates for content.",
    tech: ["Next.js", "OAuth", "Playwright", "AWS"],
    statA: "94% completion",
    statB: "180K employees",
    img: "/figma/cases/skillmatrix.jpg",
    alt: "Person pointing at a laptop screen",
    industry: "Enterprise",
    duration: "15 weeks",
    team: "6 engineers, 1 QA lead",
    overview:
      "SkillMatrix runs internal academies for large enterprises and needed one platform serving 180K employees across regions.",
    challenge:
      "Content quality varied wildly between teams and regressions kept slipping into production, hurting learner trust.",
    solution: [
      "Adaptive learning paths that recommend courses from role, skills and past results.",
      "Single sign-on with enterprise identity providers and per-region data residency.",
      "A Playwright-based quality gate that validates every content release before it ships.",
    ],
    results: [
      { value: "94%", label: "Course completion" },
      { value: "180K", label: "Global employees" },
      { value: "-85%", label: "Release regressions" },
      { value: "18", label: "Regions supported" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
