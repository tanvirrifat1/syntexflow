import Link from "next/link";
import { Icon } from "./ui";

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t-[0.8px] border-[rgba(226,232,240,0.8)] bg-[rgba(239,246,255,0.4)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_50%_60%,rgba(0,102,255,0.12),rgba(56,189,248,0.08)_50%,rgba(56,189,248,0)_80%)]"
      />
      <div className="relative mx-auto flex max-w-[896px] flex-col items-center px-8 pb-24 pt-28 text-center">
        <span className="mb-6 inline-flex items-center gap-1.5 rounded-full border-[0.8px] border-[rgba(190,219,255,0.8)] bg-white px-3.5 py-1 shadow-[0_1px_0_rgba(0,0,0,0.05)]">
          <Icon src="cta/sparkle.svg" size={14} />
          <span className="text-xs font-semibold uppercase leading-4 tracking-[0.6px] text-[#1447e6]">
            Ready to build?
          </span>
        </span>
        <h2 className="pb-5 font-playfair text-[36px] font-extrabold leading-[1.25] tracking-[-1.5px] text-[#0f172b] md:text-[60px] md:leading-[75px]">
          Your Competitors Are Already Building Software. <span className="text-brand">Are You?</span>
        </h2>
        <p className="max-w-[576px] pb-10 text-lg leading-[29.25px] text-[#314158]">
          Free 30-minute consultation. We&apos;ll scope your roadmap, architecture, and deliver a transparent proposal
          within 48 hours.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="flex h-[55px] items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 shadow-[0_4px_3px_rgba(0,0,0,0.1),0_2px_2px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#0052cc]"
          >
            <Icon src="cta/calendar.svg" size={16} />
            <span className="text-sm font-extrabold leading-5 tracking-[0.35px] text-white">Book a Free Consultation</span>
          </Link>
          <Link
            href="/projects"
            className="flex items-center justify-center gap-2 rounded-full border-[0.8px] border-[#cad5e2] bg-white px-8 py-4 shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors hover:border-brand"
          >
            <span className="text-sm font-bold leading-5 tracking-[0.35px] text-[#1d293d]">View Case Studies</span>
            <Icon src="cta/arrow.svg" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
