import Link from "next/link";
import { deliverySteps, serviceHref, services, type Service } from "../data/services";
import type { Project } from "../data/projects";
import ConsultCTA from "./ConsultCTA";
import ProjectCard from "./ProjectCard";
import { Badge, Blue, Icon } from "./ui";

export default function ServiceView({ service: s, projects }: { service: Service; projects: Project[] }) {
  const related = projects.filter((p) => p.cats.includes(s.filter)).slice(0, 6);

  return (
    <>
      {/* hero + service picker */}
      <section className="relative overflow-hidden pb-8 pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(0,102,255,0.10),rgba(0,102,255,0))]"
        />
        <div className="relative mx-auto flex max-w-[1088px] flex-col items-center gap-9 px-5">
          <div className="flex flex-col items-center gap-4 text-center">
            <Badge icon="stack/sparkle.svg">Full-Stack Services</Badge>
            <h1 className="font-playfair text-[34px] font-extrabold leading-[1.2] tracking-[-1.2px] text-[#0f172b] md:text-[52px]">
              Everything From Idea to <Blue>Production Scale</Blue>
            </h1>
            <p className="max-w-[720px] text-lg leading-[29.25px] text-[#45556c]">
              AI needs a home. We build the web apps, mobile apps, APIs, and DevOps pipelines that make your software
              reliable and profitable in production.
            </p>
          </div>

          <nav aria-label="Services" className="flex max-w-[915px] flex-wrap justify-center gap-[11px]">
            {services.map((t) => {
              const on = t.id === s.id;
              return (
                <Link
                  key={t.id}
                  href={serviceHref(t.id)}
                  aria-current={on ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-xl border-[0.8px] px-4 py-2.5 text-sm font-semibold leading-5 transition-colors ${
                    on
                      ? "border-brand bg-brand text-white shadow-[0_4px_7.6px_rgba(0,102,255,0.25)]"
                      : "border-[#e2e8f0] bg-white text-[#334155] hover:border-brand/50"
                  }`}
                >
                  <Icon src={`stack/tab-${t.icon}-${on ? "white" : "blue"}.svg`} size={16} />
                  <span className="whitespace-nowrap">{t.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* service detail */}
          <div className="relative w-full overflow-hidden rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] md:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 right-[130px] size-64 rounded-full bg-[rgba(0,102,255,0.06)] blur-[64px]"
            />
            <div className="relative grid gap-10 lg:grid-cols-[minmax(0,574px)_minmax(0,401px)] lg:justify-between">
              <div className="flex flex-col">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border-[0.8px] border-[#dbeafe] bg-[#eff6ff] px-3 py-1">
                  <Icon src="stack/dot.svg" size={8} />
                  <span className="text-xs font-semibold leading-4 text-brand">{s.tagline}</span>
                </span>
                <h2 className="pt-1.5 font-outfit text-[30px] font-bold leading-9 text-[#0f172b]">{s.label}</h2>
                <p className="pt-4 text-base leading-[26px] text-[#45556c]">{s.intro}</p>
                <ul className="flex flex-col gap-2.5 pt-6">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <span className="pt-0.5">
                        <Icon src="stack/check-circle.svg" size={16} />
                      </span>
                      <span className="text-sm leading-5 text-[#314158]">{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-8">
                  <p className="text-xs font-bold uppercase leading-4 tracking-[0.6px] text-[#62748e]">
                    Core Technologies &amp; Frameworks
                  </p>
                  <ul className="flex flex-wrap gap-2 pt-2.5">
                    {s.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border-[0.8px] border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 font-mono text-xs leading-4 text-[#314158]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="flex flex-col justify-between rounded-2xl border-[0.8px] border-[#e2e8f0] bg-[#f8fafc] p-7 shadow-[0_1px_1.5px_rgba(0,0,0,0.1)] lg:min-h-[400px]">
                <div>
                  <div className="flex items-center justify-between border-b-[0.8px] border-[#e2e8f0] pb-4">
                    <span className="flex items-center gap-2">
                      <Icon src="stack/clock.svg" size={16} />
                      <span className="text-xs font-medium leading-4 text-[#45556c]">Typical Sprint Delivery</span>
                    </span>
                    <span className="rounded-full border-[0.8px] border-[#e2e8f0] bg-white px-3 py-1 text-xs font-bold leading-4 text-[#0f172b]">
                      {s.sprint}
                    </span>
                  </div>
                  <h3 className="pt-5 text-lg font-bold leading-7 text-[#0f172b]">Ready to scope {s.label}?</h3>
                  <p className="pb-6 pt-2 text-sm leading-[22.75px] text-[#45556c]">
                    Get a fixed-price sprint roadmap and technical architecture blueprint within 48 hours.
                  </p>
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(s.label)}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3.5 shadow-[0_4px_3px_rgba(0,0,0,0.1),0_2px_2px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#0052cc]"
                >
                  <span className="text-sm font-bold leading-5 text-white">Request Proposal for {s.label}</span>
                  <Icon src="stack/arrow.svg" size={16} />
                </Link>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* everything you get */}
      <section className="px-5 py-14">
        <div className="mx-auto max-w-[1088px]">
          <div className="mx-auto flex max-w-[640px] flex-col items-center gap-3 text-center">
            <span className="text-xs font-bold uppercase leading-4 tracking-[0.6px] text-brand">What&apos;s included</span>
            <h2 className="font-playfair text-[30px] font-extrabold leading-[1.2] tracking-[-0.8px] text-[#0f172b] md:text-[40px]">
              Everything You <Blue>Get</Blue>
            </h2>
          </div>
          <ul className="grid gap-4 pt-10 md:grid-cols-2">
            {s.features.map((f) => (
              <li
                key={f}
                className="flex items-center gap-3 rounded-xl border-[0.8px] border-[#e2e8f0] bg-white px-5 py-4 shadow-[0_1px_1px_rgba(0,0,0,0.05)]"
              >
                <Icon src="stack/check-circle.svg" size={18} />
                <span className="text-sm font-medium leading-5 text-[#314158]">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* how we deliver */}
      <section className="border-y-[0.8px] border-[#e2e8f0] bg-[#f8fafc] px-5 py-14">
        <div className="mx-auto max-w-[1088px]">
          <div className="mx-auto flex max-w-[640px] flex-col items-center gap-3 text-center">
            <span className="text-xs font-bold uppercase leading-4 tracking-[0.6px] text-brand">Our process</span>
            <h2 className="font-playfair text-[30px] font-extrabold leading-[1.2] tracking-[-0.8px] text-[#0f172b] md:text-[40px]">
              How We <Blue>Deliver</Blue>
            </h2>
          </div>
          <ol className="grid gap-5 pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {deliverySteps.map((st, i) => (
              <li
                key={st.title}
                className="rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]"
              >
                <span className="font-outfit text-3xl font-extrabold leading-9 text-brand/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="pt-2 font-outfit text-base font-bold leading-6 text-[#0f172b]">{st.title}</h3>
                <p className="pt-2 text-xs leading-[19.5px] text-[#45556c]">{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* projects */}
      <section className="px-5 py-14">
        <div className="mx-auto max-w-[1088px]">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-outfit text-[26px] font-extrabold leading-8 tracking-[-0.5px] text-[#0f172b]">
              Projects in <Blue>{s.label}</Blue>
            </h2>
            <Link href="/projects" className="flex items-center gap-1.5 text-sm font-bold text-brand">
              View all projects
              <Icon src="cases/arrow.svg" size={14} />
            </Link>
          </div>
          {related.length === 0 ? (
            <p className="mt-8 rounded-2xl border-[0.8px] border-dashed border-[#cbd5e1] py-14 text-center text-sm text-[#62748e]">
              No {s.label} case studies published yet.
            </p>
          ) : (
            <div className="grid gap-6 pt-8 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.slug} p={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      <ConsultCTA label={s.label} />
    </>
  );
}
