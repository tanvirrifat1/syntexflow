"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { submitInquiry } from "../actions/public";
import type { Settings } from "../data/settings";
import { Blue, Icon } from "./ui";

const services = [
  "Web Development",
  "App Development",
  "DevOps & Cloud",
  "UI/UX Design",
  "LMS & Integrations",
  "QA & Automation",
  "AI & Machine Learning",
];

function buildChannels(s: Settings) {
  return [
    { icon: "footer/mail.svg", title: "Email Us Directly", value: s.email, href: `mailto:${s.email}` },
    { icon: "footer/phone.svg", title: "WhatsApp / Telegram", value: s.phone, href: `tel:${s.phone.replace(/\s/g, "")}` },
    { icon: "footer/pin.svg", title: "Engineering Headquarters", value: s.address, href: s.mapsUrl },
  ].filter((c) => c.value && c.href);
}

const nearby = ["Co-working spaces", "Nearby tech hubs", "Client meeting cafés", "Tech meetups & hubs"];

// FAQ answers are placeholder copy; replace with the approved wording.
const faqs = [
  {
    q: "How does SyntexFlow's engineering engagement work?",
    a: "We start with a 30-minute discovery call, send a technical proposal with architecture, timeline and pricing within 48 hours, then build in weekly sprints with a working demo at the end of each one.",
  },
  {
    q: "What are the minimum project size and cost?",
    a: "Engagements typically start at a two-week MVP sprint. Pricing is fixed-scope or sprint-based and always agreed in writing before any work begins.",
  },
  {
    q: "Do you sign NDAs and agreements with clients?",
    a: "Yes. We are happy to sign your NDA before the first technical conversation, and all IP created during the engagement is fully assigned to you.",
  },
  {
    q: "What's included in the 90-day support warranty?",
    a: "Bug fixes, monitoring, performance tuning and a quarterly security review for 90 days after launch, at no additional cost.",
  },
];

const input =
  "h-11 w-full rounded-lg border-[0.8px] border-[#cbd5e1] bg-[#f8fafc] px-3.5 text-sm text-[#0f172b] placeholder:text-[#90a1b9] focus:border-brand focus:bg-white focus:outline-none";
const label = "text-[11px] font-bold uppercase leading-4 tracking-[0.5px] text-[#62748e]";

export function ContactWithParams({ settings }: { settings: Settings }) {
  const service = useSearchParams().get("service") ?? undefined;
  return <ContactView settings={settings} initialService={service} />;
}

export default function ContactView({ settings, initialService }: { settings: Settings; initialService?: string }) {
  const channels = buildChannels(settings);
  const [picked, setPicked] = useState<string[]>([
    initialService && services.includes(initialService) ? initialService : "Web Development",
  ]);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [place, setPlace] = useState("");

  function toggle(s: string) {
    setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const field = (k: string) => String(fd.get(k) ?? "");
    setBusy(true);
    setError("");
    const res = await submitInquiry({
      name: field("name"),
      email: field("email"),
      company: field("company"),
      budget: field("budget"),
      services: picked,
      message: field("message"),
      website: field("website"),
    });
    setBusy(false);
    if (res.ok) setSent(true);
    else setError(res.error);
  }

  function search(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = `${place.trim() || "tech hubs"} near Dhaka, Bangladesh`;
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`, "_blank", "noopener,noreferrer");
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
            <span className="text-xs font-semibold uppercase leading-4 tracking-[0.6px] text-brand">Get in touch</span>
          </span>
          <h1 className="font-playfair text-[36px] font-extrabold leading-[1.2] tracking-[-1.2px] text-[#0f172b] md:text-[52px]">
            Let&apos;s Build Something <Blue>Exceptional</Blue>
          </h1>
          <p className="max-w-[620px] text-lg leading-[29.25px] text-[#45556c]">
            Tell us about your technical goals and project requirements. We&apos;ll respond directly with a roadmap
            within 24 hours.
          </p>
        </div>
      </section>

      {/* form + side */}
      <section className="px-5 pb-14">
        <div className="mx-auto grid max-w-[1088px] items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div id="inquiry" className="scroll-mt-24 rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] md:p-8">
            {sent ? (
              <div role="status" className="rounded-xl border-[0.8px] border-[#bedbff] bg-[#eff6ff] px-5 py-8 text-center">
                <p className="font-outfit text-xl font-bold text-[#0f172b]">Inquiry received</p>
                <p className="pt-2 text-sm leading-6 text-[#45556c]">
                  Thanks - our engineering leads will reply with a roadmap within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-5">
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                <fieldset>
                  <legend className={label}>Select service category</legend>
                  <div className="flex flex-wrap gap-2 pt-3">
                    {services.map((s) => {
                      const on = picked.includes(s);
                      return (
                        <button
                          key={s}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggle(s)}
                          className={`flex items-center gap-1.5 rounded-lg border-[0.8px] px-3 py-1.5 text-xs font-semibold leading-4 transition-colors ${
                            on
                              ? "border-brand bg-[#eff6ff] text-brand"
                              : "border-[#cbd5e1] bg-white text-[#475569] hover:border-brand/60"
                          }`}
                        >
                          <span
                            aria-hidden
                            className={`flex size-3.5 items-center justify-center rounded-sm border-[0.8px] text-[9px] leading-none ${
                              on ? "border-brand bg-brand text-white" : "border-[#cbd5e1] text-transparent"
                            }`}
                          >
                            ✓
                          </span>
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className={label}>Your name *</span>
                    <input name="name" required autoComplete="name" placeholder="Jane Doe" className={input} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className={label}>Work email *</span>
                    <input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={input} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className={label}>Company / organization</span>
                    <input name="company" autoComplete="organization" placeholder="Acme Inc." className={input} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className={label}>Project budget</span>
                    <select name="budget" defaultValue="" className={input}>
                      <option value="" disabled>
                        Select a range
                      </option>
                      <option>Under $10K</option>
                      <option>$10K - $50K</option>
                      <option>$50K - $150K</option>
                      <option>$150K+</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className={label}>Project description and requirements *</span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Describe your goals, timeline and any technical constraints..."
                    className={`${input} h-auto resize-y py-3`}
                  />
                </label>

                {error && (
                  <p role="alert" className="rounded-lg border-[0.8px] border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={busy}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white shadow-[0_4px_3px_rgba(0,0,0,0.1),0_2px_2px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#0052cc] disabled:cursor-wait disabled:opacity-70"
                >
                  {busy ? "Sending..." : "Submit Technical Inquiry"}
                  <Icon src="hero/arrow.svg" size={16} />
                </button>
                <p className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-[11px] leading-4 text-[#62748e]">
                  <span>🔒 Confidential &amp; NDA-ready</span>
                  <span>⚡ Reply within 24 hours</span>
                </p>
              </form>
            )}
          </div>

          <div className="flex flex-col gap-6">
            <div className="theme-fixed relative overflow-hidden rounded-2xl bg-[#050b18] p-6 shadow-[0_20px_40px_rgba(15,23,43,0.2)]">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-16 size-48 rounded-full bg-[rgba(0,102,255,0.3)] blur-[70px]"
              />
              <h2 className="relative font-outfit text-xl font-bold leading-7 text-white">Prefer a live video call?</h2>
              <p className="relative pt-2 text-xs leading-5 text-[#90a1b9]">
                Book a free 30-minute session with a senior architect to scope your idea and get honest technical advice.
              </p>
              <Link
                href="#inquiry"
                className="relative mt-5 flex h-11 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white transition-colors hover:bg-[#0052cc]"
              >
                Schedule 30-Min Call
                <Icon src="hero/arrow.svg" size={16} />
              </Link>
            </div>

            <div className="rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <h2 className={label}>Direct contact channels</h2>
              <ul className="flex flex-col gap-3 pt-4">
                {channels.map((c) => (
                  <li key={c.title}>
                    <a
                      href={c.href}
                      {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-center gap-3 rounded-xl border-[0.8px] border-[#e2e8f0] bg-[#f8fafc] p-3 transition-colors hover:border-brand/50"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border-[0.8px] border-[rgba(0,102,255,0.25)] bg-[rgba(0,102,255,0.12)]">
                        <Icon src={c.icon} size={16} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold leading-4 text-[#0f172b]">{c.title}</span>
                        <span className="block truncate text-[11px] leading-4 text-[#62748e]">{c.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* office */}
      <section className="border-y-[0.8px] border-[#f1f5f9] bg-[#f8fafc]/60 px-5 py-14">
        <div className="mx-auto max-w-[1088px] rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] md:p-8">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_280px]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border-[0.8px] border-[#bedbff] bg-[#eff6ff] px-3 py-1 text-[11px] font-semibold uppercase leading-4 tracking-[0.5px] text-brand">
                Visit us in person
              </span>
              <h2 className="pt-3 font-playfair text-[28px] font-extrabold leading-[1.2] tracking-[-0.6px] text-[#0f172b] md:text-[34px]">
                Visit Our Office &amp; Explore Nearby Hubs
              </h2>
              <p className="pt-3 text-sm leading-[22.75px] text-[#45556c]">
                Meeting in person? Our Dhaka headquarters is close to co-working spaces, tech hubs and quiet places to
                talk through your project over coffee.
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Dhaka%2C+Bangladesh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-xl border-[0.8px] border-[#e2e8f0] bg-linear-to-br from-[#eff6ff] to-white p-4 transition-colors hover:border-brand/50"
            >
              <span className="flex items-center gap-2">
                <Icon src="footer/pin.svg" size={16} />
                <span className="text-xs font-bold leading-4 text-[#0f172b]">SyntexFlow Headquarters</span>
              </span>
              <span className="pt-6 text-[11px] leading-4 text-[#62748e]">Dhaka, Bangladesh</span>
              <span className="flex items-center gap-1.5 pt-2 text-xs font-bold text-brand">
                Open in Google Maps <Icon src="cases/arrow.svg" size={14} />
              </span>
            </a>
          </div>

          <div className="pt-6">
            <p className={label}>Quick search nearby</p>
            <ul className="flex flex-wrap gap-2 pt-3">
              {nearby.map((n) => (
                <li key={n}>
                  <button
                    type="button"
                    onClick={() => setPlace(n)}
                    className="rounded-lg border-[0.8px] border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs font-semibold leading-4 text-[#314158] transition-colors hover:border-brand/50"
                  >
                    {n}
                  </button>
                </li>
              ))}
            </ul>
            <form onSubmit={search} className="flex flex-col gap-2.5 pt-4 sm:flex-row">
              <label htmlFor="nearby-q" className="sr-only">
                Search nearby places
              </label>
              <input
                id="nearby-q"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder="Search nearby cafés, hubs or hotels..."
                className={`${input} flex-1`}
              />
              <button
                type="submit"
                className="h-11 rounded-lg bg-brand px-6 text-xs font-bold uppercase tracking-[0.6px] text-white transition-colors hover:bg-[#0052cc]"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-[800px]">
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="text-xs font-bold uppercase leading-4 tracking-[0.6px] text-brand">Common questions</span>
            <h2 className="font-playfair text-[30px] font-extrabold leading-[1.2] tracking-[-0.8px] text-[#0f172b] md:text-[38px]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="flex flex-col gap-3 pt-8">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border-[0.8px] border-[#e2e8f0] bg-white shadow-[0_1px_1px_rgba(0,0,0,0.05)] open:border-brand/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-bold leading-5 text-[#0f172b] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-lg leading-none text-brand transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-sm leading-[22.75px] text-[#45556c]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-16">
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
              href="#inquiry"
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
