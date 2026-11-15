"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { subscribe } from "../actions/public";
import { blogFilters as filters, type BlogFilter as Filter, type Post } from "../data/posts";
import { Blue, Icon } from "./ui";

export default function BlogView({ posts }: { posts: Post[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (filter === "All" || p.cat === filter) &&
        (!q || `${p.title} ${p.excerpt} ${p.author} ${p.tag}`.toLowerCase().includes(q)),
    );
  }, [posts, filter, query]);

  async function onSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const hp = String(new FormData(e.currentTarget).get("website") ?? "");
    setBusy(true);
    setError("");
    const res = await subscribe({ email, website: hp });
    setBusy(false);
    if (res.ok) {
      setSubscribed(true);
      setEmail("");
    } else setError(res.error);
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
            <span className="text-xs font-semibold uppercase leading-4 tracking-[0.6px] text-brand">
              Engineering Insights
            </span>
          </span>
          <h1 className="max-w-[820px] font-playfair text-[36px] font-extrabold leading-[1.2] tracking-[-1.2px] text-[#0f172b] md:text-[52px] md:leading-[1.2]">
            From the Trenches of <Blue>Production Engineering</Blue>
          </h1>
          <p className="max-w-[620px] text-lg leading-[29.25px] text-[#45556c]">
            In-depth architectural breakdowns, benchmarks, and real production post-mortems written by our senior
            engineering leads.
          </p>
        </div>
      </section>

      {/* filters */}
      <section className="px-5 pb-8">
        <div className="mx-auto flex max-w-[1088px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter articles" className="flex flex-wrap gap-2">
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
          <label className="relative block w-full sm:w-[220px]">
            <span className="sr-only">Search articles</span>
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
              placeholder="Search articles..."
              className="h-9 w-full rounded-full border-[0.8px] border-[#cbd5e1] bg-white pl-9 pr-3 text-xs text-[#0f172b] placeholder:text-[#90a1b9] focus:border-brand focus:outline-none"
            />
          </label>
        </div>
      </section>

      {/* posts */}
      <section className="px-5 pb-14">
        <div className="mx-auto max-w-[1088px]">
          {shown.length === 0 ? (
            <p className="rounded-2xl border-[0.8px] border-dashed border-[#cbd5e1] py-16 text-center text-sm text-[#62748e]">
              No articles match your filters yet.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {shown.map((p) => (
                <article
                  key={p.slug}
                  className="flex flex-col overflow-hidden rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-lg"
                >
                  <div
                    className={`relative h-[200px] w-full overflow-hidden bg-linear-to-br ${p.fallback ?? "from-[#f1f5f9] to-[#e2e8f0]"}`}
                  >
                    {p.img && <Image src={p.img} alt={p.alt ?? ""} fill sizes="(min-width:768px) 532px, 100vw" className="object-cover" />}
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0)_55%)]"
                    />
                    <span className="absolute left-3 top-3 rounded-md border-[0.8px] border-white/30 bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase leading-[15px] tracking-[0.5px] text-white backdrop-blur-[12px]">
                      {p.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="flex items-center gap-3 text-[11px] leading-4 text-[#62748e]">
                      <span>{p.date}</span>
                      <span aria-hidden>•</span>
                      <span>{p.read}</span>
                    </p>
                    <h2 className="pt-2 font-outfit text-lg font-bold leading-6 text-[#0f172b]">
                      <Link href={`/blog/${p.slug}`} className="hover:text-brand">
                        {p.title}
                      </Link>
                    </h2>
                    <p className="flex-1 pt-2 text-xs leading-5 text-[#45556c]">{p.excerpt}</p>
                    <div className="mt-5 flex items-center justify-between border-t-[0.8px] border-[#f1f5f9] pt-3">
                      <span className="text-[11px] font-semibold leading-4 text-[#314158]">By {p.author}</span>
                      <Link href={`/blog/${p.slug}`} className="flex items-center gap-1.5 text-xs font-bold leading-4 text-brand">
                        Read Article
                        <Icon src="cases/arrow.svg" size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* newsletter */}
      <section id="dispatch" className="scroll-mt-24 px-5 pb-16">
        <div className="theme-fixed relative mx-auto max-w-[1088px] overflow-hidden rounded-3xl bg-[#050b18] px-6 py-14 text-center shadow-[0_20px_40px_rgba(15,23,43,0.2)] md:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[rgba(0,102,255,0.25)] blur-[90px]"
          />
          <span className="relative mx-auto flex size-10 items-center justify-center rounded-xl border-[0.8px] border-[rgba(56,189,248,0.25)] bg-[rgba(56,189,248,0.08)]">
            <Icon src="cta/sparkle-sky.svg" size={18} />
          </span>
          <h2 className="relative pt-4 font-outfit text-[26px] font-extrabold leading-9 tracking-[-0.5px] text-white md:text-[32px] md:leading-10">
            Subscribe to Engineering Dispatch
          </h2>
          <p className="relative mx-auto max-w-[520px] pt-3 text-sm leading-[22.75px] text-[#90a1b9]">
            Get deep-dive engineering articles, benchmarks and architecture notes delivered to your inbox. No spam,
            unsubscribe anytime.
          </p>
          {subscribed ? (
            <p role="status" className="relative pt-6 text-sm font-semibold text-[#38bdf8]">
              You&apos;re subscribed - watch your inbox for the next dispatch.
            </p>
          ) : (
            <form onSubmit={onSubscribe} className="relative mx-auto flex max-w-[440px] flex-col gap-2.5 pt-6 sm:flex-row">
              <label htmlFor="dispatch-email" className="sr-only">
                Your email address
              </label>
              <input
                id="dispatch-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-11 min-w-0 flex-1 rounded-lg border-[0.8px] border-[rgba(49,65,88,0.8)] bg-[#0b1528] px-4 text-sm text-white placeholder:text-[#90a1b9] focus:border-brand focus:outline-none"
              />
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <button
                type="submit"
                disabled={busy}
                className="h-11 rounded-lg bg-brand px-6 text-xs font-bold uppercase tracking-[0.6px] text-white transition-colors hover:bg-[#0052cc] disabled:cursor-wait disabled:opacity-70"
              >
                {busy ? "..." : "Subscribe"}
              </button>
            </form>
          )}
          {error && (
            <p role="alert" className="relative pt-3 text-xs font-semibold text-red-400">
              {error}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
