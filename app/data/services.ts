import type { Filter } from "./projects";

export type Service = {
  id: string;
  label: string;
  icon: string;
  tagline: string;
  intro: string;
  points: string[];
  tech: string[];
  sprint: string;
  /** Project category shown in the "Projects in …" grid of the service page. */
  filter: Filter;
  /** "Everything You Get" list on the service page. */
  features: string[];
};

// Web Development is taken verbatim from the Figma frame. The other services share the same layout in the design,
// but only this one was drawn, so their copy below is placeholder text to be replaced with the real content.
export const services: Service[] = [
  {
    id: "web",
    label: "Web Development",
    icon: "web",
    filter: "Web Development",
    tagline: "High-performance web platforms and scalable full-stack applications",
    intro:
      "We craft production-grade web applications using modern frameworks and best practices. From high-converting landing pages to complex enterprise platforms, every line of code is built for performance, scalability, and long-term maintainability.",
    points: [
      "Next.js 15 & React 19 architecture",
      "Real-time streaming LLM responses & WebSockets",
      "Sub-second page load times with edge caching",
      "Enterprise role-based access control (RBAC)",
    ],
    tech: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "GraphQL", "Vercel"],
    sprint: "2 - 6 weeks",
    features: [
      "Fully responsive, accessibility-first front-end",
      "Scalable REST & GraphQL APIs",
      "Secure authentication and role-based access",
      "SEO-ready, server-rendered pages",
      "Admin dashboards and content management",
      "CI/CD pipeline and zero-downtime releases",
    ],
  },
  {
    id: "app",
    label: "App Development",
    icon: "app",
    filter: "App Development",
    tagline: "Native-quality mobile apps for iOS and Android",
    intro:
      "We ship fast, reliable mobile products from a single codebase, with the polish and performance users expect from native apps.",
    points: ["Cross-platform with React Native & Flutter", "Offline-first data sync", "Push notifications & deep links", "App Store & Play Store launch support"],
    tech: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "TypeScript"],
    sprint: "4 - 8 weeks",
    features: [
      "One codebase for iOS and Android",
      "Native device features: camera, location, biometrics",
      "Offline mode with background sync",
      "In-app payments and subscriptions",
      "Crash reporting and product analytics",
      "Store submission and release management",
    ],
  },
  {
    id: "devops",
    label: "DevOps & Cloud",
    icon: "cloud",
    filter: "DevOps & Cloud",
    tagline: "Resilient infrastructure and automated delivery pipelines",
    intro:
      "We design cloud architectures and CI/CD pipelines that keep releases fast, observable and secure as you scale.",
    points: ["Infrastructure as code", "Zero-downtime deployments", "Monitoring, logging & alerting", "Cost-optimised cloud footprint"],
    tech: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    sprint: "2 - 4 weeks",
    features: [
      "Cloud architecture review and migration plan",
      "Automated build, test and deploy pipelines",
      "Containerised, auto-scaling workloads",
      "Centralised logs, metrics and alerts",
      "Security hardening and secrets management",
      "Cloud cost monitoring and optimisation",
    ],
  },
  {
    id: "design",
    label: "UI/UX Design",
    icon: "design",
    filter: "UI/UX Design",
    tagline: "Research-driven interfaces that convert",
    intro:
      "From discovery to design systems, we create interfaces that are clear, accessible and ready for engineering hand-off.",
    points: ["User research & journey mapping", "Interactive prototypes", "Design systems & component libraries", "Accessibility-first design"],
    tech: ["Figma", "FigJam", "Storybook", "Lottie"],
    sprint: "1 - 3 weeks",
    features: [
      "User research and stakeholder workshops",
      "Wireframes and clickable prototypes",
      "Brand-aligned visual design",
      "Reusable design system and tokens",
      "Usability testing with real users",
      "Developer-ready hand-off files",
    ],
  },
  {
    id: "lms",
    label: "LMS & Integrations",
    icon: "lms",
    filter: "LMS & Integrations",
    tagline: "Learning platforms and enterprise integrations",
    intro:
      "We build learning management systems and connect them with the tools your organisation already relies on.",
    points: ["SCORM / xAPI compliant content", "SSO & HRIS integrations", "Progress analytics & certification", "Scalable video delivery"],
    tech: ["SCORM", "xAPI", "OAuth", "REST", "Webhooks"],
    sprint: "4 - 8 weeks",
    features: [
      "Course authoring and content library",
      "Learner progress tracking and reports",
      "Certificates and compliance records",
      "Single sign-on with your identity provider",
      "HR, CRM and payment integrations",
      "Live classes and video streaming",
    ],
  },
  {
    id: "qa",
    label: "QA & Automation",
    icon: "qa",
    filter: "QA & Automation",
    tagline: "Quality built into every sprint",
    intro: "Automated test suites and release gates that catch regressions before your users do.",
    points: ["End-to-end & API test automation", "Performance & load testing", "CI-integrated quality gates", "Security & dependency scanning"],
    tech: ["Playwright", "Cypress", "Jest", "k6", "SonarQube"],
    sprint: "1 - 2 weeks",
    features: [
      "Test strategy and coverage plan",
      "End-to-end and API test suites",
      "Load and performance benchmarks",
      "Cross-browser and device testing",
      "Quality gates in your CI pipeline",
      "Bug triage and regression reports",
    ],
  },
  {
    id: "ai",
    label: "AI & Machine Learning",
    icon: "ai",
    filter: "AI & Machine Learning",
    tagline: "Production AI that is accurate, explainable and cost-efficient",
    intro:
      "We take models from prototype to production with evaluation, monitoring and guardrails built in from day one.",
    points: ["LLM apps, RAG and agents", "Evaluation & guardrail pipelines", "MLOps with drift monitoring", "Cost & latency optimisation"],
    tech: ["Python", "PyTorch", "LangChain", "OpenAI", "Pinecone", "MLflow"],
    sprint: "3 - 8 weeks",
    features: [
      "Use-case discovery and feasibility study",
      "Retrieval-augmented generation (RAG) pipelines",
      "Fine-tuning and prompt evaluation harness",
      "Guardrails, PII filtering and audit logs",
      "Model monitoring and drift alerts",
      "Latency and token-cost optimisation",
    ],
  },
];

export const getService = (id: string) => services.find((s) => s.id === id);

/** `/services` is the Web Development page; every other service lives at `/services/<id>`. */
export const serviceHref = (id: string) => (id === services[0].id ? "/services" : `/services/${id}`);

export const deliverySteps = [
  { title: "Discovery", body: "We map goals, users and constraints, then agree on scope, risks and success metrics." },
  { title: "Design", body: "Architecture and interface designs you can review and approve before a line of code ships." },
  { title: "Development", body: "Weekly demos of working software, built by senior engineers in short, transparent sprints." },
  { title: "Testing", body: "Automated and manual QA, security checks and performance tests on every release." },
  { title: "Deployment", body: "Zero-downtime launch with monitoring, rollbacks and a documented hand-over." },
  { title: "Support", body: "90 days of included support, with monitoring and quarterly security reviews after launch." },
];
