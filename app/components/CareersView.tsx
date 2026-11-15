"use client";

import { useState, type FormEvent } from "react";
import { submitApplication } from "../actions/public";
import type { Job } from "../data/jobs";
import ConsultCTA from "./ConsultCTA";
import { Blue, Icon } from "./ui";

const perks = [
  { icon: "why/ai-first.svg", title: "100% Remote-First", body: "Work from anywhere with flexible hours and async-first collaboration." },
  { icon: "why/quality.svg", title: "Competitive Skill Pay", body: "Compensation benchmarked to global senior engineering rates." },
  { icon: "why/outcome.svg", title: "$3,000 Learning Budget", body: "Annual budget for courses, conferences and certifications." },
  { icon: "why/senior.svg", title: "Hardware & Ergonomics", body: "Top-tier laptop and a home-office stipend from day one." },
];

const inputCls =
  "h-10 w-full rounded-lg border-[0.8px] border-[#cbd5e1] bg-[#f8fafc] px-3 text-xs text-[#0f172b] placeholder:text-[#90a1b9] focus:border-brand focus:bg-white focus:outline-none";

export default function CareersView({ jobs }: { jobs: Job[] }) {
  if (!jobs.length) {
    return (
      <>
        <section className="px-5 pb-16 pt-20 text-center">
          <h1 className="font-playfair text-[36px] font-extrabold leading-[1.2] tracking-[-1.2px] text-[#0f172b] md:text-[52px]">
            No open roles <Blue>right now</Blue>
          </h1>
          <p className="mx-auto max-w-[560px] pt-4 text-lg leading-[29.25px] text-[#45556c]">
            We are not hiring at the moment, but we are always happy to hear from exceptional engineers. Check back soon.
          </p>
        </section>
        <ConsultCTA />
      </>
    );
  }
  return <Positions jobs={jobs} />;
}

function Positions({ jobs }: { jobs: Job[] }) {
  const [activeSlug, setActiveSlug] = useState(jobs[0].slug);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const job = jobs.find((j) => j.slug === activeSlug) ?? jobs[0];

  function select(slug: string) {
    setActiveSlug(slug);
    setSent(false);
    setError("");
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const field = (k: string) => String(fd.get(k) ?? "");
    setBusy(true);
    setError("");
    const res = await submitApplication({
      jobSlug: job.slug,
      name: field("name"),
      email: field("email"),
      url: field("url"),
      message: field("message"),
      website: field("website"),
    });
    setBusy(false);
    if (res.ok) setSent(true);
    else setError(res.error);
  }

  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden pb-8 pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(0,102,255,0.10),rgba(0,102,255,0))]"
        />
        <div className="relative mx-auto flex max-w-[1088px] flex-col items-center gap-4 px-5 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-[0.8px] border-[rgba(0,102,255,0.25)] bg-[rgba(0,102,255,0.12)] px-3.5 py-1">
            <Icon src="cases/sparkle.svg" size={12} />
            <span className="text-xs font-semibold uppercase leading-4 tracking-[0.6px] text-brand">Careers</span>
          </span>
          <h1 className="font-playfair text-[36px] font-extrabold leading-[1.2] tracking-[-1.2px] text-[#0f172b] md:text-[56px] md:leading-[1.15]">
            Build the Future of <Blue>Production</Blue> Software
          </h1>
          <p className="max-w-[640px] text-lg leading-[29.25px] text-[#45556c]">
            We&apos;re a senior-only team shipping real software and AI for ambitious companies. No bureaucracy, no
            juniors learning on the job, just great engineers doing great work.
          </p>
        </div>
      </section>

      {/* perks */}
      <section className="px-5 pb-10">
        <ul className="mx-auto grid max-w-[1088px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p) => (
            <li
              key={p.title}
              className="rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-5 shadow-[0_1px_1px_rgba(0,0,0,0.05)]"
            >
              <span className="flex size-9 items-center justify-center rounded-xl border-[0.8px] border-[rgba(0,102,255,0.25)] bg-[rgba(0,102,255,0.12)]">
                <Icon src={p.icon} size={18} />
              </span>
              <h3 className="pt-3 font-outfit text-sm font-bold leading-5 text-[#0f172b]">{p.title}</h3>
              <p className="pt-1 text-xs leading-5 text-[#45556c]">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* positions */}
      <section className="px-5 pb-14">
        <div className="mx-auto grid max-w-[1088px] items-start gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          {/* list */}
          <div>
            <div className="flex items-center justify-between pb-3">
              <h2 className="font-outfit text-base font-bold leading-6 text-[#0f172b]">
                Open Positions ({jobs.length})
              </h2>
              <span className="text-[11px] font-semibold text-brand">Remote worldwide</span>
            </div>
            <ul className="flex flex-col gap-3">
              {jobs.map((j) => {
                const on = j.slug === activeSlug;
                return (
                  <li key={j.slug}>
                    <button
                      type="button"
                      onClick={() => select(j.slug)}
                      aria-pressed={on}
                      className={`w-full rounded-xl border-[0.8px] p-4 text-left transition-colors ${
                        on
                          ? "border-brand bg-[#eff6ff] shadow-[0_2px_8px_rgba(0,102,255,0.12)]"
                          : "border-[#e2e8f0] bg-white hover:border-brand/50"
                      }`}
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className="font-outfit text-sm font-bold leading-5 text-[#0f172b]">{j.title}</span>
                        <span className="shrink-0 rounded-full border-[0.8px] border-[#bedbff] bg-white px-2 py-0.5 text-[10px] font-semibold leading-[15px] text-brand">
                          {j.dept}
                        </span>
                      </span>
                      <span className="block pt-1.5 text-[11px] leading-4 text-[#62748e]">{j.summary}</span>
                      <span className="flex items-center justify-between pt-2.5 text-[11px] leading-4">
                        <span className="text-[#45556c]">
                          {j.location} · {j.type}
                        </span>
                        <span className="font-bold text-[#0f172b]">{j.salary}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* detail */}
          <div
            key={job.slug}
            className="rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] md:p-8"
          >
            <div className="flex flex-wrap gap-2">
              {[job.location, job.type, job.dept].map((t) => (
                <span
                  key={t}
                  className="rounded-full border-[0.8px] border-[#dbeafe] bg-[#eff6ff] px-3 py-1 text-[11px] font-semibold leading-4 text-brand"
                >
                  {t}
                </span>
              ))}
            </div>
            <h2 className="pt-3 font-outfit text-[26px] font-bold leading-8 text-[#0f172b]">{job.title}</h2>
            <p className="pt-1 text-sm font-semibold leading-5 text-[#314158]">
              {job.salary} <span className="font-normal text-[#62748e]">· per year · {job.location}</span>
            </p>

            <h3 className="pt-6 text-xs font-bold uppercase leading-4 tracking-[0.6px] text-[#62748e]">About the role</h3>
            <p className="pt-2 text-sm leading-[22.75px] text-[#45556c]">{job.description}</p>

            <h3 className="pt-6 text-xs font-bold uppercase leading-4 tracking-[0.6px] text-[#62748e]">Requirements</h3>
            <ul className="flex flex-col gap-2.5 pt-3">
              {job.requirements.map((r) => (
                <li key={r} className="flex items-start gap-2.5">
                  <span className="pt-0.5">
                    <Icon src="stack/check-circle.svg" size={16} />
                  </span>
                  <span className="text-sm leading-5 text-[#314158]">{r}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t-[0.8px] border-[#e2e8f0] pt-6">
              <h3 className="font-outfit text-base font-bold leading-6 text-[#0f172b]">Apply for this position</h3>
              {sent ? (
                <p
                  role="status"
                  className="mt-4 rounded-xl border-[0.8px] border-[#bedbff] bg-[#eff6ff] px-4 py-5 text-sm leading-6 text-[#1d293d]"
                >
                  Thanks - your application for <strong>{job.title}</strong> is in. We reply to every candidate within 5
                  working days.
                </p>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-4 pt-4 sm:grid-cols-2">
                  <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold leading-4 text-[#314158]">Full Name *</span>
                    <input name="name" required autoComplete="name" placeholder="Jane Doe" className={inputCls} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold leading-4 text-[#314158]">Email Address *</span>
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="jane@email.com"
                      className={inputCls}
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="text-[11px] font-semibold leading-4 text-[#314158]">Portfolio / LinkedIn URL *</span>
                    <input name="url" type="url" required placeholder="https://" className={inputCls} />
                  </label>
                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="text-[11px] font-semibold leading-4 text-[#314158]">
                      Why are you a great fit?
                    </span>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Tell us about the work you're proudest of..."
                      className={`${inputCls} h-auto resize-y py-2.5`}
                    />
                  </label>
                  {error && (
                    <p role="alert" className="rounded-lg border-[0.8px] border-red-300 bg-red-50 px-4 py-3 text-xs text-red-700 sm:col-span-2">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={busy}
                    className="flex h-11 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white shadow-[0_4px_3px_rgba(0,0,0,0.1),0_2px_2px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#0052cc] disabled:cursor-wait disabled:opacity-70 sm:col-span-2"
                  >
                    {busy ? "Sending..." : "Submit Application"}
                    <Icon src="hero/arrow.svg" size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <ConsultCTA />
    </>
  );
}
