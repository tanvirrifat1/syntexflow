"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "../data/services";
import { Badge, Blue, Icon, Section } from "./ui";

export default function FullStack() {
  const [active, setActive] = useState(services[0].id);
  const s = services.find((x) => x.id === active) ?? services[0];

  return (
    <Section id="services">
      <div className="flex flex-col items-center gap-9">
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-3">
            <Badge icon="stack/sparkle.svg">Full-Stack Services</Badge>
            <h2 className="text-center font-playfair text-[32px] font-extrabold leading-[1.5] tracking-[-1.2px] text-[#0f172b] md:text-[48px]">
              Everything From <Blue>Idea to Infrastructure</Blue>
            </h2>
          </div>
          <p className="max-w-[768px] text-center text-lg leading-normal text-[#45556c]">
            AI needs a home. We build the web apps, mobile apps, APIs, and DevOps pipelines that make your software
            reliable and profitable in production.
          </p>
        </div>

        <div role="tablist" aria-label="Services" className="flex max-w-[915px] flex-wrap justify-center gap-[11px]">
          {services.map((t) => {
            const on = t.id === active;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                id={`tab-${t.id}`}
                aria-selected={on}
                aria-controls="service-panel"
                onClick={() => setActive(t.id)}
                className={`flex items-center gap-2 rounded-xl border-[0.8px] px-4 py-2.5 text-sm font-semibold leading-5 transition-colors ${
                  on
                    ? "border-brand bg-brand text-white shadow-[0_4px_7.6px_rgba(0,102,255,0.25)]"
                    : "border-[#e2e8f0] bg-white text-[#334155] hover:border-brand/50"
                }`}
              >
                <Icon src={`stack/tab-${t.icon}-${on ? "white" : "blue"}.svg`} size={16} />
                <span className="whitespace-nowrap">{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex w-full flex-col items-center gap-9">
          <div
            role="tabpanel"
            id="service-panel"
            aria-labelledby={`tab-${s.id}`}
            className="relative w-full overflow-hidden rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] md:p-10"
          >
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
                <h3 className="pt-1.5 font-outfit text-[30px] font-bold leading-9 text-[#0f172b]">{s.label}</h3>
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

              <aside className="flex flex-col justify-between rounded-2xl border-[0.8px] border-[#e2e8f0] bg-[#f8fafc] p-7 shadow-[0_1px_1.5px_rgba(0,0,0,0.1)] lg:min-h-[446px]">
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
                  <h4 className="pt-5 text-lg font-bold leading-7 text-[#0f172b]">Ready to scope {s.label}?</h4>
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

          <Link
            href="/services"
            className="flex items-center gap-2 rounded-full border-[0.8px] border-[#e2e8f0] bg-white px-6 py-2.5 shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors hover:border-brand"
          >
            <span className="text-sm font-bold leading-5 text-[#1d293d]">Explore All Services</span>
            <Icon src="stack/arrow-dark.svg" size={14} />
          </Link>
        </div>
      </div>
    </Section>
  );
}
