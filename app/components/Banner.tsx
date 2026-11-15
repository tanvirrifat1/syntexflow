import Link from "next/link";
import { Icon } from "./ui";

/** Dark "Let's build your next platform" strip that sits above the footer. */
export default function Banner() {
  return (
    <section className="theme-fixed bg-[#050b18] shadow-[0_12px_24px_rgba(15,23,43,0.12)]">
      <div className="mx-auto flex max-w-[1088px] flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-[560px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border-[0.8px] border-[rgba(56,189,248,0.25)] bg-[rgba(56,189,248,0.08)] px-3 py-1">
            <Icon src="cta/sparkle-sky.svg" size={14} />
            <span className="text-xs font-semibold leading-4 text-[#38bdf8]">Have a product vision in mind?</span>
          </span>
          <h2 className="pt-3 text-[26px] font-extrabold leading-8 tracking-[-0.3px] text-white">
            Let&apos;s build your next high-growth software platform.
          </h2>
          <p className="pt-2 text-base leading-6 text-[#90a1b9]">
            Get an end-to-end technical scope, timeline, and architectural roadmap within 24 hours.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="flex h-11 items-center gap-2 rounded-xl bg-brand px-6 transition-colors hover:bg-[#0052cc]"
          >
            <span className="text-sm font-bold text-white">Start New Project</span>
            <Icon src="hero/arrow.svg" size={16} />
          </Link>
          <Link
            href="/projects"
            className="flex h-11 items-center rounded-xl border-[0.8px] border-[#314158] bg-[#1d293d] px-5 text-sm font-semibold text-[#cad5e2] transition-colors hover:border-[#45556c]"
          >
            Explore Work
          </Link>
        </div>
      </div>
    </section>
  );
}
