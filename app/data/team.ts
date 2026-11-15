export type Member = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  /** Uploaded photo URL. When missing, the card shows the person's initials. */
  img?: string;
  /** Lower numbers appear first. */
  order: number;
  published?: boolean;
};

export const initialsOf = (name: string) =>
  name
    .replace(/[^\p{L}\s.]/gu, "")
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "SF";

// Names and roles are read from the design screenshot; bios and skills are placeholder copy.
export const team: Member[] = [
  {
    slug: "md-amdadul-hoque",
    name: "Md. Amdadul Hoque",
    role: "Founder & Lead Architect",
    bio: "Leads architecture for AI and platform engagements, with a focus on production reliability.",
    skills: ["AI Systems", "Architecture", "Cloud"],
    order: 1,
  },
  {
    slug: "k-k-rahman",
    name: "K. K. Rahman",
    role: "Principal Web Engineer",
    bio: "Builds high-performance web platforms and owns our front-end engineering standards.",
    skills: ["Next.js", "React", "Node.js"],
    order: 2,
  },
  {
    slug: "tanvir-ahmed",
    name: "Tanvir Ahmed",
    role: "DevOps & Cloud Engineer",
    bio: "Designs the pipelines and infrastructure that keep client products fast, secure and observable.",
    skills: ["Kubernetes", "AWS", "CI/CD"],
    order: 3,
  },
  {
    slug: "farhan-kabir",
    name: "Farhan Kabir",
    role: "Senior ML Engineer",
    bio: "Takes models from prototype to production with evaluation, monitoring and guardrails.",
    skills: ["LLMs", "RAG", "MLOps"],
    order: 4,
  },
];
