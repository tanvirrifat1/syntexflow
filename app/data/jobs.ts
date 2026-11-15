export type Job = {
  slug: string;
  title: string;
  dept: string;
  type: string;
  location: string;
  salary: string;
  summary: string;
  description: string;
  requirements: string[];
  published?: boolean;
};

// Seed data. Once you edit jobs in the dashboard they are stored in .data/jobs.json and this list is ignored.
export const jobs: Job[] = [
  {
    slug: "ai-architect",
    title: "Lead AI Systems Architect",
    dept: "AI & ML",
    type: "Full-time",
    location: "Remote",
    salary: "$110K - $150K",
    summary: "Design production-grade LLM, RAG and agent architectures for enterprise clients.",
    description:
      "You will own the technical architecture of our AI engagements, from retrieval pipelines and evaluation harnesses to multi-agent orchestration. You will work directly with clients and a team of senior engineers to take intelligent systems from prototype to production.",
    requirements: [
      "7+ years building production software, 3+ years with LLM or ML systems",
      "Deep experience with RAG, vector databases and evaluation pipelines",
      "Strong Python and TypeScript, with cloud-native deployment experience",
      "Comfortable leading architecture discussions with enterprise stakeholders",
      "Track record of shipping AI features that moved a business metric",
    ],
  },
  {
    slug: "fullstack",
    title: "Senior Full-Stack Engineer (Next.js / Node.js)",
    dept: "Engineering",
    type: "Full-time",
    location: "Remote",
    salary: "$80K - $120K",
    summary: "Build high-performance web platforms with Next.js, Node.js and PostgreSQL.",
    description:
      "You will build and ship customer-facing web platforms end to end: modern React front ends, robust APIs and scalable data models. Expect weekly demos, real ownership and close collaboration with design and product.",
    requirements: [
      "5+ years of professional full-stack experience",
      "Expert in React, Next.js, TypeScript and Node.js",
      "Solid SQL and API design skills",
      "Experience with CI/CD, testing and observability",
      "Clear written communication in an async-first team",
    ],
  },
  {
    slug: "devops",
    title: "Staff DevOps & Cloud Engineer",
    dept: "Infrastructure",
    type: "Full-time",
    location: "Remote",
    salary: "$95K - $135K",
    summary: "Own cloud architecture, CI/CD and reliability for client platforms.",
    description:
      "You will design and operate the infrastructure behind our client products: infrastructure as code, zero-downtime delivery pipelines, observability and cost-efficient scaling across AWS and GCP.",
    requirements: [
      "6+ years in DevOps, SRE or platform engineering",
      "Hands-on with Kubernetes, Terraform and a major cloud",
      "Strong CI/CD and release engineering background",
      "Experience with monitoring, incident response and security hardening",
    ],
  },
  {
    slug: "designer",
    title: "Senior Product UI/UX Designer",
    dept: "Design",
    type: "Full-time",
    location: "Remote",
    salary: "$70K - $100K",
    summary: "Shape clear, accessible interfaces for web and mobile products.",
    description:
      "You will lead design from discovery to hand-off: research, flows, prototypes and design systems that engineering can build with confidence.",
    requirements: [
      "5+ years designing digital products",
      "Excellent Figma and design-system skills",
      "Portfolio showing research-driven, accessible work",
      "Comfortable collaborating closely with engineers",
    ],
  },
];
