"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { filters, type Filter, type Project } from "../data/projects";
import ConsultCTA from "./ConsultCTA";
import { Blue, Icon } from "./ui";

const stats = [
  { value: "100%", label: "Client Satisfaction" },
  { value: "$42M+", label: "Client Revenue Generated" },
  { value: "99.9%", label: "Average Uptime" },
  { value: "5.0", label: "Verified Review Rating", star: true },
];

export default function ProjectsView({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (filter === "All" || p.cats.includes(filter)) &&
        (!q || `${p.title} ${p.client} ${p.tag} ${p.tech.join(" ")}`.toLowerCase().includes(q)),
    );
  }, [projects, filter, query]);

  const ctaLabel = filter === "All" ? "Web Development" : filter;

  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden pb-6 pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(0,102,255,0.10),rgba(0,102,255,0))]"
        />
        <div className="relative mx-auto flex max-w-[1088px] flex-col items-center gap-4 px-5 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-[0.8px] border-[rgba(0,102,255,0.25)] bg-[rgba(0,102,255,0.12)] px-3.5 py-1">
            <Icon src="cases/sparkle.svg" size={12} />
            <span className="text-xs font-semibold uppercase leading-4 tracking-[0.6px] text-brand">Portfolio</span>
          </span>
          <h1 className="font-playfair text-[36px] font-extrabold leading-[1.2] tracking-[-1.2px] text-[#0f172b] md:text-[56px]">
            Projects We&apos;re <Blue>Proud Of</Blue>
          </h1>
          <p className="max-w-[640px] text-lg leading-[29.25px] text-[#45556c]">
            From early-stage startups to enterprise teams - real products, real results, real impact.
          </p>
        </div>
      </section>

      {/* stats */}
      <section className="px-5 pb-8">
        <ul className="mx-auto grid max-w-[1088px] grid-cols-2 gap-px overflow-hidden rounded-2xl border-[0.8px] border-[#e2e8f0] bg-[#e2e8f0] shadow-[0_1px_2px_rgba(0,0,0,0.05)] md:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="flex flex-col items-center bg-white px-4 py-5 text-center">
              <span className="flex items-center gap-1 font-outfit text-2xl font-extrabold leading-8 text-[#0f172b]">
                {s.value}
                {s.star && <Icon src="footer/star.svg" size={16} />}
              </span>
              <span className="text-xs leading-4 text-[#62748e]">{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* filters */}
      <section className="px-5 pb-8">
        <div className="mx-auto flex max-w-[1088px] flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const on = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f)}
                  className={`rounded-full border-[0.8px] px-4 py-1.5 text-xs font-semibold leading-4 transition-colors ${
                    on
                      ? "border-brand bg-brand text-white shadow-[0_2px_5px_rgba(0,102,255,0.25)]"
                      : "border-[#cbd5e1] bg-white text-[#475569] hover:border-brand/60"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
          <label className="relative block w-full lg:w-[220px]">
            <span className="sr-only">Search projects</span>
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#90a1b9]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              className="h-9 w-full rounded-full border-[0.8px] border-[#cbd5e1] bg-white pl-9 pr-3 text-xs text-[#0f172b] placeholder:text-[#90a1b9] focus:border-brand focus:outline-none"
            />
          </label>
        </div>
      </section>

      {/* grid */}
      <section className="px-5 pb-12">
        <div className="mx-auto max-w-[1088px]">
          {shown.length === 0 ? (
            <p className="rounded-2xl border-[0.8px] border-dashed border-[#cbd5e1] py-16 text-center text-sm text-[#62748e]">
              No projects match your filters yet.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((p) => (
                <article
                  key={p.title}
                  className="flex flex-col overflow-hidden rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-lg"
                >
                  <div className={`relative h-[200px] w-full overflow-hidden bg-linear-to-br ${p.fallback ?? "from-[#f1f5f9] to-[#e2e8f0]"}`}>
                    {p.img && (
                      <Image src={p.img} alt={p.alt ?? ""} fill sizes="(min-width:1024px) 347px, 50vw" className="object-cover" />
                    )}
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0)_55%)]"
                    />
                    <span className="absolute left-3 top-3 rounded-md border-[0.8px] border-white/30 bg-brand px-2.5 py-1 text-[10px] font-bold uppercase leading-[15px] tracking-[0.5px] text-white">
                      {p.tag}
                    </span>
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                      <span className="rounded-md bg-black/55 px-2 py-1 text-[10px] font-semibold leading-[15px] text-white backdrop-blur-[8px]">
                        {p.statA}
                      </span>
                      <span className="rounded-md bg-brand/90 px-2 py-1 text-[10px] font-semibold leading-[15px] text-white">
                        {p.statB}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-medium leading-4 text-[#62748e]">
                      {p.client} · {p.year}
                    </p>
                    <h3 className="pt-1 font-outfit text-lg font-bold leading-7 text-[#0f172b]">{p.title}</h3>
                    <p className="pt-1.5 text-xs leading-5 text-[#45556c]">{p.desc}</p>
                    <ul className="flex flex-wrap gap-1.5 pb-4 pt-3">
                      {p.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded border-[0.8px] border-[#e2e8f0] bg-[#f8fafc] px-2 py-0.5 font-mono text-[10px] leading-4 text-[#314158]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="mt-auto flex items-center gap-1.5 border-t-[0.8px] border-[#f1f5f9] pt-3 text-xs font-bold leading-4 text-brand"
                    >
                      View Case Study
                      <Icon src="cases/arrow.svg" size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="flex justify-center pt-10">
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 text-sm font-bold leading-5 text-white shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#0052cc]"
            >
              See more projects
              <Icon src="cases/arrow-white.svg" size={14} />
            </Link>
          </div>
        </div>
      </section>

      <ConsultCTA label={ctaLabel} />
    </>
  );
}
