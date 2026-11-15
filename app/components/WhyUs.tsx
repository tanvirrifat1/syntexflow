import Link from "next/link";
import { Badge, Blue, Icon, Section } from "./ui";

const features = [
  {
    icon: "why/ai-first.svg",
    title: "AI-First by Design",
    body: "Every product we build considers where AI can create competitive advantage - not as an add-on, but from day one.",
  },
  {
    icon: "why/quality.svg",
    title: "Production-Grade Quality",
    body: "We've shipped AI to 500K+ users. We know how to build systems that are accurate, fast, and don't hallucinate at 3am.",
  },
  {
    icon: "why/outcome.svg",
    title: "Outcome Obsessed",
    body: "We track business metrics, not delivery tickets. Every model we ship is benchmarked against a real ROI target.",
  },
  {
    icon: "why/senior.svg",
    title: "Senior-only Teams",
    body: "Every engagement is staffed with senior ML engineers and developers. No juniors learning on your budget.",
  },
];

const steps = [
  { n: "01", title: "Discovery Call", meta: "30 Minutes", body: "Free 30-min call to understand your goals, data, and technical opportunity." },
  { n: "02", title: "Technical Proposal", meta: "48 Hours", body: "Architecture doc, timeline, tech stack rationale, and fixed/sprint pricing in 48 hrs." },
  { n: "03", title: "Build & Evaluate", meta: "Weekly Sprints", body: "Agile sprints - build, test, demonstrate, iterate. Weekly demos with working code." },
  { n: "04", title: "Production Deploy", meta: "Launch Day", body: "Zero-downtime launch with monitoring, performance tuning, and alert runbooks." },
  { n: "05", title: "Support & Improve", meta: "90 Days Guarantee", body: "90-day included support, quarterly security reviews, and continuous improvement." },
];

export default function WhyUs() {
  return (
    <Section>
      <div className="flex flex-col items-center gap-9">
        <div className="flex w-full max-w-[759px] flex-col items-center gap-6 text-center">
          <div className="flex flex-col items-center gap-3">
            <Badge icon="why/sparkle.svg">Why SyntexFlow</Badge>
            <h2 className="font-playfair text-[32px] font-extrabold leading-[1.5] tracking-[-1.2px] text-[#0f172b] md:text-[48px]">
              Software &amp; AI Without the <Blue>Hype Tax</Blue>
            </h2>
          </div>
          <p className="max-w-[672px] text-lg leading-normal text-[#45556c]">
            Most agencies talk about AI. We&apos;ve shipped real web platforms and intelligent systems to 750K+ users
            with transparent execution, guaranteed reliability, and measurable business outcomes.
          </p>
        </div>

        <div className="grid w-full gap-12 lg:grid-cols-2">
          <div className="flex flex-col items-center justify-between gap-10 lg:min-h-[584px]">
            <div className="grid w-full gap-5 sm:grid-cols-2">
              {features.map((f) => (
                <article
                  key={f.title}
                  className="flex min-h-[215.6px] flex-col rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl border-[0.8px] border-[rgba(0,102,255,0.25)] bg-[rgba(0,102,255,0.12)]">
                    <Icon src={f.icon} size={20} />
                  </span>
                  <h3 className="pt-4 font-outfit text-base font-bold leading-6 text-[#0f172b]">{f.title}</h3>
                  <p className="pt-2 text-xs leading-[19.5px] text-[#45556c]">{f.body}</p>
                </article>
              ))}
            </div>
            <Link
              href="/about"
              className="flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 shadow-[0_1px_1.5px_rgba(0,0,0,0.1),0_1px_1px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#0052cc]"
            >
              <span className="text-sm font-bold leading-5 text-white">Meet the Team</span>
              <Icon src="why/arrow.svg" size={16} />
            </Link>
          </div>

          <ol className="flex flex-col gap-5">
            {steps.map((s) => (
              <li
                key={s.n}
                className="flex items-start gap-4 rounded-2xl border-[0.8px] border-[rgba(248,250,252,0.7)] bg-[#e2e8f0] p-5 shadow-[0_1px_0_rgba(0,0,0,0.05)]"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand font-outfit text-sm font-extrabold leading-5 text-white shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                  {s.n}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-outfit text-sm font-bold leading-5 text-[#0f172b]">{s.title}</h4>
                    <span className="font-mono text-[10px] font-medium leading-[15px] text-[#62748e]">{s.meta}</span>
                  </div>
                  <p className="pt-1 text-xs leading-[19.5px] text-[#45556c]">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
