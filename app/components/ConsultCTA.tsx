import Link from "next/link";
import { Icon } from "./ui";

/** Dark "Ready to Start Your … Project?" box used above the footer on inner pages. */
export default function ConsultCTA({ label = "Web Development" }: { label?: string }) {
  return (
    <section id="contact" className="px-5 pb-16">
      <div className="theme-fixed relative mx-auto max-w-[1088px] overflow-hidden rounded-3xl bg-[#050b18] px-6 py-14 text-center shadow-[0_20px_40px_rgba(15,23,43,0.2)] md:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[rgba(0,102,255,0.25)] blur-[90px]"
        />
        <h2 className="relative font-outfit text-[28px] font-extrabold leading-9 tracking-[-0.5px] text-white md:text-[34px] md:leading-[44px]">
          Ready to Start Your <span className="text-[#38bdf8]">{label}</span> Project?
        </h2>
        <p className="relative mx-auto max-w-[560px] pt-3 text-sm leading-[22.75px] text-[#90a1b9]">
          Schedule a confidential 30-minute discovery session with our senior engineering architects to review your
          technical goals.
        </p>
        <div className="relative flex flex-wrap items-center justify-center gap-3 pt-7">
          <Link
            href="/contact"
            className="flex h-11 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-white transition-colors hover:bg-[#0052cc]"
          >
            Book a Consultation
            <Icon src="hero/arrow.svg" size={16} />
          </Link>
          <Link
            href="/projects"
            className="flex h-11 items-center rounded-xl border-[0.8px] border-[#314158] bg-[#1d293d] px-5 text-sm font-semibold text-[#cad5e2] transition-colors hover:border-[#45556c]"
          >
            View Case Studies
          </Link>
        </div>
      </div>
    </section>
  );
}
