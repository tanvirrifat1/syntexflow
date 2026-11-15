import Link from "next/link";
import { Blue, Icon } from "./ui";

const standards = [
  {
    icon: "ai/cpu.svg",
    title: "Modern Architecture",
    body: "Production-grade stacks built on proven, scalable patterns - never trend-chasing for its own sake.",
  },
  {
    icon: "stack/clock.svg",
    title: "Rapid Weekly Demos",
    body: "Working software every week, so you see real progress and can steer early instead of late.",
  },
  {
    icon: "why/quality.svg",
    title: "90-Day Included Support",
    body: "Every launch ships with three months of support, monitoring and quarterly security reviews.",
  },
  {
    icon: "ai/database.svg",
    title: "Global Reach",
    body: "A remote-first team serving clients across time zones with overlapping working hours.",
  },
];

// Names and roles are read from the design screenshot; bios and skills are placeholder copy.
const team = [
  {
    name: "Md. Amdadul Hoque",
    role: "Founder & Lead Architect",
    initials: "AH",
    bio: "Leads architecture for AI and platform engagements, with a focus on production reliability.",
    skills: ["AI Systems", "Architecture", "Cloud"],
  },
  {
    name: "K. K. Rahman",
    role: "Principal Web Engineer",
    initials: "KR",
    bio: "Builds high-performance web platforms and owns our front-end engineering standards.",
    skills: ["Next.js", "React", "Node.js"],
  },
  {
    name: "Tanvir Ahmed",
    role: "DevOps & Cloud Engineer",
    initials: "TA",
    bio: "Designs the pipelines and infrastructure that keep client products fast, secure and observable.",
    skills: ["Kubernetes", "AWS", "CI/CD"],
  },
  {
    name: "Farhan Kabir",
    role: "Senior ML Engineer",
    initials: "FK",
    bio: "Takes models from prototype to production with evaluation, monitoring and guardrails.",
    skills: ["LLMs", "RAG", "MLOps"],
  },
];

const code = `const engagement = {
  team:      "senior-only",
  cadence:   "weekly demos",
  proposal:  "within 48h",
  support:   "90 days included",
  hypeTax:   0,
};

export async function ship(scope) {
  const plan = await architect(scope);
  while (!plan.done) await sprint(plan);
  return deploy(plan, { zeroDowntime: true });
}`;

export default function AboutView() {
  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden pb-10 pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(0,102,255,0.10),rgba(0,102,255,0))]"
        />
        <div className="relative mx-auto flex max-w-[1088px] flex-col items-center gap-4 px-5 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-[0.8px] border-[rgba(0,102,255,0.25)] bg-[rgba(0,102,255,0.12)] px-3.5 py-1">
            <Icon src="cases/sparkle.svg" size={12} />
            <span className="text-xs font-semibold uppercase leading-4 tracking-[0.6px] text-brand">
              About SyntexFlow
            </span>
          </span>
          <h1 className="max-w-[820px] font-playfair text-[36px] font-extrabold leading-[1.2] tracking-[-1.2px] text-[#0f172b] md:text-[52px]">
            Senior Engineering <Blue>Without The Hype Tax</Blue>
          </h1>
          <p className="max-w-[660px] text-lg leading-[29.25px] text-[#45556c]">
            We&apos;re a senior-only software and AI studio. No bloated teams, no buzzwords - just transparent
            engineering that turns your roadmap into reliable production software.
          </p>
        </div>
      </section>

      {/* who we are */}
      <section className="px-5 pb-16">
        <div className="mx-auto grid max-w-[1088px] items-stretch gap-6 lg:grid-cols-2">
          <div className="flex flex-col rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.05)] md:p-8">
            <span className="text-xs font-bold uppercase leading-4 tracking-[0.6px] text-brand">Who we are</span>
            <h2 className="pt-3 font-playfair text-[28px] font-extrabold leading-[1.25] tracking-[-0.8px] text-[#0f172b] md:text-[34px]">
              Why High-Growth Teams Choose Us Over Traditional Agencies
            </h2>
            <p className="pt-4 text-sm leading-[22.75px] text-[#45556c]">
              Most agencies staff projects with juniors and bill you for the learning. We do the opposite: every
              engagement is led by senior engineers who have already shipped systems like yours to production.
            </p>
            <p className="pt-3 text-sm leading-[22.75px] text-[#45556c]">
              At SyntexFlow we pair that experience with a transparent process - fixed-scope sprints, weekly demos and
              measurable outcomes - so you always know what you&apos;re paying for and what you&apos;re getting.
            </p>
            <dl className="mt-auto grid grid-cols-2 gap-4 pt-7">
              <div className="flex flex-col rounded-xl border-[0.8px] border-[#e2e8f0] bg-[#f8fafc] p-4">
                <dt className="order-2 text-xs leading-4 text-[#62748e]">Hype tax charged</dt>
                <dd className="font-outfit text-2xl font-extrabold leading-8 text-brand">0%</dd>
              </div>
              <div className="flex flex-col rounded-xl border-[0.8px] border-[#e2e8f0] bg-[#f8fafc] p-4">
                <dt className="order-2 text-xs leading-4 text-[#62748e]">To a technical proposal</dt>
                <dd className="font-outfit text-2xl font-extrabold leading-8 text-brand">48 Hrs</dd>
              </div>
            </dl>
          </div>

          <div className="theme-fixed relative overflow-hidden rounded-2xl bg-[#050b18] p-6 shadow-[0_20px_40px_rgba(15,23,43,0.2)]">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-[rgba(0,102,255,0.25)] blur-[80px]"
            />
            <div className="relative flex gap-1.5 pb-4">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
            </div>
            <pre className="relative overflow-x-auto font-mono text-xs leading-6 text-[#cad5e2]">
              <code>{code}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* standards */}
      <section className="border-y-[0.8px] border-[#f1f5f9] bg-[#f8fafc]/60 px-5 py-16">
        <div className="mx-auto max-w-[1088px]">
          <div className="mx-auto flex max-w-[640px] flex-col items-center gap-3 text-center">
            <span className="text-xs font-bold uppercase leading-4 tracking-[0.6px] text-brand">Foundation</span>
            <h2 className="font-playfair text-[30px] font-extrabold leading-[1.2] tracking-[-0.8px] text-[#0f172b] md:text-[40px]">
              Our Non-Negotiable Standards
            </h2>
          </div>
          <ul className="grid gap-5 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {standards.map((s) => (
              <li
                key={s.title}
                className="rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]"
              >
                <span className="flex size-10 items-center justify-center rounded-xl border-[0.8px] border-[rgba(0,102,255,0.25)] bg-[rgba(0,102,255,0.12)]">
                  <Icon src={s.icon} size={20} />
                </span>
                <h3 className="pt-4 font-outfit text-base font-bold leading-6 text-[#0f172b]">{s.title}</h3>
                <p className="pt-2 text-xs leading-[19.5px] text-[#45556c]">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* team */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-[1088px]">
          <div className="mx-auto flex max-w-[640px] flex-col items-center gap-3 text-center">
            <span className="text-xs font-bold uppercase leading-4 tracking-[0.6px] text-brand">Leadership</span>
            <h2 className="font-playfair text-[30px] font-extrabold leading-[1.2] tracking-[-0.8px] text-[#0f172b] md:text-[40px]">
              Meet the Senior Engineering Leads
            </h2>
            <p className="text-sm leading-[22.75px] text-[#45556c]">
              The people who architect, build and ship your product, from the first call to launch day.
            </p>
          </div>
          <ul className="grid gap-5 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <li
                key={m.name}
                className="flex flex-col items-center rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 text-center shadow-[0_1px_1px_rgba(0,0,0,0.05)]"
              >
                <span
                  aria-hidden
                  className="flex size-20 items-center justify-center rounded-full bg-linear-to-br from-brand to-[#00c2ff] font-outfit text-xl font-extrabold text-white shadow-[0_8px_16px_rgba(0,102,255,0.25)]"
                >
                  {m.initials}
                </span>
                <h3 className="pt-4 font-outfit text-base font-bold leading-6 text-[#0f172b]">{m.name}</h3>
                <p className="text-xs font-semibold leading-4 text-brand">{m.role}</p>
                <p className="pt-3 text-xs leading-[19.5px] text-[#45556c]">{m.bio}</p>
                <ul className="flex flex-wrap justify-center gap-1.5 pt-4">
                  {m.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded border-[0.8px] border-[#e2e8f0] bg-[#f8fafc] px-2 py-0.5 font-mono text-[10px] leading-4 text-[#314158]"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-5 pb-16">
        <div className="theme-fixed relative mx-auto max-w-[1088px] overflow-hidden rounded-3xl bg-[#050b18] px-6 py-14 text-center shadow-[0_20px_40px_rgba(15,23,43,0.2)] md:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[rgba(0,102,255,0.25)] blur-[90px]"
          />
          <h2 className="relative font-outfit text-[28px] font-extrabold leading-9 tracking-[-0.5px] text-white md:text-[34px] md:leading-[44px]">
            Ready to Partner with <span className="text-[#38bdf8]">SyntexFlow</span>?
          </h2>
          <p className="relative mx-auto max-w-[560px] pt-3 text-sm leading-[22.75px] text-[#90a1b9]">
            Schedule a confidential 30-minute discovery session with our senior engineering architects to review your
            technical goals.
          </p>
          <div className="relative flex justify-center pt-7">
            <Link
              href="/contact"
              className="flex h-11 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-white transition-colors hover:bg-[#0052cc]"
            >
              Schedule Technical Discussion
              <Icon src="hero/arrow.svg" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
