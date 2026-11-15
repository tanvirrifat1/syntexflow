export const blogFilters = ["All", "LLM & AI Systems", "Web & Automation", "Cloud & DevOps"] as const;
export type BlogFilter = (typeof blogFilters)[number];

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  cat: Exclude<BlogFilter, "All">;
  date: string;
  read: string;
  author: string;
  authorRole: string;
  img?: string;
  alt?: string;
  fallback?: string;
  body: Block[];
  published?: boolean;
};

// NOTE: titles, dates and authors come from the design; the article bodies are placeholder text.
export const posts: Post[] = [
  {
    slug: "production-rag-sub-200ms",
    title: "Building Production RAG Systems with Sub-200ms Latency: Lessons from 120k Users",
    excerpt:
      "How we shaved 80% off retrieval latency with hybrid search, semantic caching and smarter embedding strategies in production.",
    tag: "LLM & AI Systems",
    cat: "LLM & AI Systems",
    date: "February 10, 2026",
    read: "8 min read",
    author: "Md. Amdadul Hoque",
    authorRole: "Founder & Lead Architect",
    fallback: "from-[#0b1e3f] via-[#0f2a4a] to-[#050b18]",
    body: [
      { type: "p", text: "Retrieval-augmented generation looks simple in a notebook: embed documents, search, stuff the top results into a prompt. In production, with real traffic and real latency budgets, almost every step needs rethinking. This is what we learned taking a RAG system from a 1.4 second median response to under 200 ms of retrieval time for 120k users." },
      { type: "h2", text: "Start by measuring the right thing" },
      { type: "p", text: "We split end-to-end latency into four spans: query understanding, retrieval, re-ranking and generation. Only the first three are under your control before the model starts streaming. Once each span had its own p50 and p95 dashboard, the real offenders were obvious and rarely the vector database." },
      { type: "ul", items: ["Query rewriting: 180 ms before caching", "Vector search: 40 ms at p50, 310 ms at p95", "Cross-encoder re-ranking: 220 ms for top-50 candidates", "Prompt assembly and network: under 30 ms"] },
      { type: "h2", text: "Hybrid search beats pure vectors" },
      { type: "p", text: "Dense embeddings miss exact identifiers such as product codes and error messages. Combining BM25 with vector similarity using reciprocal rank fusion improved recall at 10 by 14 points and let us shrink the candidate set, which in turn made re-ranking cheaper." },
      { type: "code", text: "const [dense, sparse] = await Promise.all([\n  vectors.search(embedding, { k: 30 }),\n  bm25.search(query, { k: 30 }),\n]);\nconst fused = reciprocalRankFusion([dense, sparse]).slice(0, 12);" },
      { type: "h2", text: "Cache semantically, not just by string" },
      { type: "p", text: "A semantic cache keyed on query embeddings served 38% of requests with no retrieval at all. The trick is a conservative similarity threshold and a short TTL for volatile content, so stale answers never outlive the documents behind them." },
      { type: "quote", text: "The fastest retrieval call is the one you never make - but only if you can prove the cached answer is still correct." },
      { type: "h2", text: "What we would do again" },
      { type: "ul", items: ["Instrument every span before optimising anything", "Use hybrid retrieval from day one", "Keep the re-ranker small and run it on a bounded candidate set", "Evaluate with a frozen question set on every deploy"] },
    ],
  },
  {
    slug: "nextjs-15-react-19-streaming",
    title: "Why We Chose Next.js 15 & React 19 for High-Concurrency Streaming AI Workflows",
    excerpt:
      "Server Actions, streaming Suspense boundaries and concurrent rendering fundamentally transform how we ship production-scale AI interfaces.",
    tag: "Web & Architecture",
    cat: "Web & Automation",
    date: "January 24, 2026",
    read: "6 min read",
    author: "K. K. Rahman",
    authorRole: "Principal Web Engineer",
    fallback: "from-[#cbd5e1] via-[#94a3b8] to-[#475569]",
    body: [
      { type: "p", text: "AI interfaces behave differently from classic CRUD apps: responses stream for seconds, many requests are in flight at once and the UI must stay responsive while tokens arrive. After shipping several of these products, here is why Next.js and React keep winning for us." },
      { type: "h2", text: "Streaming is a first-class primitive" },
      { type: "p", text: "Suspense boundaries let us stream the shell immediately and fill in slow, model-backed sections as they resolve. Users see structure in milliseconds instead of a spinner for the whole generation." },
      { type: "code", text: "<Suspense fallback={<AnswerSkeleton />}>\n  <Answer promise={generate(question)} />\n</Suspense>" },
      { type: "h2", text: "Server Actions simplify mutation paths" },
      { type: "p", text: "Collapsing the API route, fetch call and loading state into a single action cut a surprising amount of glue code, and kept secrets such as model keys strictly on the server." },
      { type: "ul", items: ["Fewer client bundles to ship and cache", "Type-safe calls from form to server", "Progressive enhancement when JavaScript is slow to load"] },
      { type: "h2", text: "Concurrency without jank" },
      { type: "p", text: "Transitions keep typing and scrolling smooth while heavy re-renders happen in the background. For chat-style UIs with long histories, this was the difference between usable and unusable on mid-range phones." },
      { type: "quote", text: "Pick the framework that makes the slow thing feel fast - for AI products, that is almost always streaming." },
    ],
  },
  {
    slug: "kubernetes-vs-serverless-gpu",
    title: "Kubernetes vs. Serverless GPU Clusters: When to Migrate to RunPod or Modal",
    excerpt:
      "A cost and cold-start breakdown of self-managed GPU clusters versus serverless inference, with a decision framework for traffic patterns.",
    tag: "Cloud & DevOps",
    cat: "Cloud & DevOps",
    date: "November 12, 2025",
    read: "9 min read",
    author: "Tanvir Ahmed",
    authorRole: "DevOps & Cloud Engineer",
    fallback: "from-[#0a1a33] via-[#1d4e89] to-[#050b18]",
    body: [
      { type: "p", text: "GPU capacity is the most expensive line item in most AI products, and the right way to buy it depends almost entirely on your traffic shape. We ran the same inference workload on a managed Kubernetes cluster and on serverless GPU platforms to find the break-even point." },
      { type: "h2", text: "The two models" },
      { type: "ul", items: ["Kubernetes: you reserve nodes, pay for idle time, and control everything", "Serverless GPU: you pay per second of use but accept cold starts and platform limits"] },
      { type: "h2", text: "What the numbers showed" },
      { type: "p", text: "Below roughly 35% sustained utilisation, serverless was cheaper in every scenario we tested, even after accounting for cold starts. Above 60%, reserved Kubernetes nodes won by a wide margin. In between, the answer depended on how latency-sensitive the product was." },
      { type: "code", text: "monthlyCostK8s       = nodes * hourlyRate * 730\nmonthlyCostServerless = busySeconds * perSecondRate\nmigrate = monthlyCostServerless < monthlyCostK8s * 0.8" },
      { type: "h2", text: "A simple decision framework" },
      { type: "ul", items: ["Spiky or unpredictable traffic: start serverless", "Steady, high utilisation: reserve capacity", "Strict p95 latency: keep a warm pool either way", "Regulated data: check where the platform runs before anything else"] },
      { type: "quote", text: "Do not optimise for the architecture you wish you had - optimise for the utilisation curve you actually have." },
    ],
  },
  {
    slug: "eliminating-llm-hallucinations-healthcare",
    title: "Eliminating LLM Hallucinations in Healthcare: Red-Teaming Strategies that Work",
    excerpt:
      "How we stress-test clinical assistants with adversarial prompts, grounded retrieval and human review before anything reaches patients.",
    tag: "AI in Healthcare",
    cat: "LLM & AI Systems",
    date: "October 3, 2025",
    read: "7 min read",
    author: "Md. Amdadul Hoque",
    authorRole: "Founder & Lead Architect",
    img: "/figma/cases/nova.jpg",
    alt: "Doctor holding a phone",
    body: [
      { type: "p", text: "In healthcare, a confident wrong answer is worse than no answer. We treat hallucination as a safety problem, not a quality nuisance, and test for it the way security teams test for vulnerabilities: adversarially and continuously." },
      { type: "h2", text: "Ground every claim" },
      { type: "p", text: "Clinical assistants answer only from retrieved, versioned sources and must cite them. If retrieval returns nothing relevant, the assistant says so and escalates to a human instead of improvising." },
      { type: "h2", text: "Build a red-team set" },
      { type: "ul", items: ["Ambiguous symptoms with several plausible causes", "Prompts that pressure the model to give a diagnosis", "Questions outside the knowledge base", "Contradictory or outdated source documents"] },
      { type: "h2", text: "Gate releases on evaluation" },
      { type: "p", text: "Every model, prompt or retrieval change must pass the frozen red-team suite before deploy. A regression in groundedness blocks the release, regardless of how good the demo looks." },
      { type: "quote", text: "If you cannot show where an answer came from, it should not reach a patient." },
      { type: "h2", text: "Keep a human in the loop" },
      { type: "p", text: "High-risk outputs are sampled and reviewed by clinicians weekly, and their corrections feed straight back into the evaluation set, so the system gets safer the longer it runs." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
