"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Badge, Icon, Section } from "./ui";

type Filter = "all" | "web" | "mobile" | "ai";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile App" },
  { id: "ai", label: "AI & ML" },
];

const projects = [
  {
    cat: "web" as const,
    tag: "WEB DEVELOPMENT",
    client: "NovaCare Health",
    title: "NovaCare Patient Portal",
    result: "42% faster triage • 99.4% triage accuracy",
    cta: "Read case study",
    href: "/projects/novacare-patient-portal",
    img: "/figma/cases/nova.jpg",
    alt: "Doctor holding a phone",
  },
  {
    cat: "mobile" as const,
    tag: "MOBILE APPS",
    client: "HealthSync",
    title: "SyncWell App",
    result: "Seamless data syncing • 4.8-star user rating",
    cta: "Explore features",
    href: "/projects",
    img: "/figma/cases/nova.jpg",
    alt: "Doctor holding a phone",
  },
  {
    cat: "ai" as const,
    tag: "AI IN HEALTHCARE",
    client: "MediAI",
    title: "AI Diagnosis Tool",
    result: "Improved diagnostic speed • 95% accuracy rate",
    cta: "View insights",
    href: "/projects",
    img: "/figma/cases/nova.jpg",
    alt: "Doctor holding a phone",
  },
  {
    cat: "web" as const,
    tag: "WEB DEVELOPMENT",
    client: "PropVault Global",
    title: "PropVault Commercial Exchange",
    result: "85% faster transaction cycle • 250K+ active listings",
    cta: "Read case study",
    href: "/projects/propvault-commercial-exchange",
    img: "/figma/cases/propvault.jpg",
    alt: "Commercial skyscrapers seen from below",
  },
  {
    cat: "lms" as const,
    tag: "LMS & INTEGRATIONS",
    client: "MedLearn Academy",
    title: "MedLearn Healthcare LMS",
    result: "99.9% SCORM sync • 50K+ certified clinicians",
    cta: "Read case study",
    href: "/projects/medlearn-healthcare-lms",
    img: "/figma/cases/medlearn.jpg",
    alt: "Colleagues smiling around laptops",
  },
  {
    cat: "lms" as const,
    tag: "LMS & INTEGRATIONS",
    client: "SkillMatrix Global",
    title: "SkillMatrix Corporate Academy",
    result: "94% course completion rate • 180K global employees",
    cta: "Read case study",
    href: "/projects/skillmatrix-corporate-academy",
    img: "/figma/cases/skillmatrix.jpg",
    alt: "Person pointing at a laptop screen",
  },
];

export default function CaseStudies() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = projects.filter((p) => filter === "all" || p.cat === filter);

  return (
    <Section id="work">
      <div className="flex flex-col items-center gap-[42px]">
        <div className="flex w-full flex-col items-center gap-9">
          <div className="flex w-full max-w-[782px] flex-col items-center gap-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <Badge icon="cases/sparkle.svg">Case Studies</Badge>
              <div className="flex flex-col items-center gap-3">
                <h2 className="font-outfit text-[32px] font-extrabold leading-[1.2] tracking-[-1.2px] text-[#0f172b] md:text-[48px]">
                  Real Software. Real. Business Impact
                </h2>
                <p className="text-lg leading-normal text-[#45556c]">
                  Proof points from production. Every metric is real, every result is benchmarked and verified.
                </p>
              </div>
            </div>
            <div role="group" aria-label="Filter projects" className="flex flex-wrap items-center justify-center gap-2">
              {filters.map((f) => {
                const on = f.id === filter;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilter(f.id)}
                    className={`rounded-full border-[0.8px] px-4 py-1.5 text-xs font-semibold leading-4 transition-colors ${
                      on
                        ? "border-brand bg-brand text-white shadow-[0_2px_5px_rgba(0,102,255,0.25)]"
                        : "border-[#cbd5e1] bg-white text-[#475569] hover:border-brand/60"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <article
                key={p.title}
                className="flex h-[403.6px] flex-col justify-between overflow-hidden rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
              >
                <div className="relative h-[215.7px] w-full shrink-0 overflow-hidden bg-[#f1f5f9]">
                  <Image src={p.img} alt={p.alt} fill sizes="(min-width:1024px) 347px, 50vw" className="object-cover" />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0)_50%)]"
                  />
                  <span className="absolute left-3 top-[15px] rounded-md border-[0.8px] border-white/30 bg-black/60 px-[11px] py-1 text-[10px] font-bold uppercase leading-[15px] tracking-[0.5px] text-white backdrop-blur-[12px]">
                    {p.tag}
                  </span>
                </div>
                <div className="flex flex-col p-6">
                  <p className="text-xs font-bold uppercase leading-4 tracking-[0.6px] text-[#62748e]">{p.client}</p>
                  <h3 className="truncate pt-1 font-outfit text-lg font-bold leading-7 text-[#0f172b]">{p.title}</h3>
                  <div className="mb-5 mt-3 flex items-center gap-1.5 overflow-hidden rounded-lg border-[0.8px] border-[rgba(0,102,255,0.25)] bg-[rgba(0,102,255,0.12)] px-3 py-1.5">
                    <Icon src="cases/trend.svg" size={14} />
                    <span className="truncate text-xs font-semibold leading-4 text-brand">{p.result}</span>
                  </div>
                  <Link
                    href={p.href}
                    className="flex items-center gap-1.5 border-t-[0.8px] border-[#f1f5f9] pt-3 text-xs font-bold leading-4 text-brand"
                  >
                    {p.cta}
                    <Icon src="cases/arrow.svg" size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <Link
          href="/projects"
          className="flex items-center gap-2 rounded-full border-[0.8px] border-[#e2e8f0] bg-brand px-6 py-2.5 shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#0052cc]"
        >
          <span className="text-sm font-bold leading-5 text-white">View All Case Studies</span>
          <Icon src="cases/arrow-white.svg" size={14} />
        </Link>
      </div>
    </Section>
  );
}
