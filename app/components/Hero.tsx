import Image from "next/image";
import Link from "next/link";
import { Icon } from "./ui";

const trust = [
  { icon: "hero/shield.svg", label: "Enterprise SOC2 Ready" },
  { icon: "hero/check.svg", label: "120+ Products Shipped" },
  { icon: "hero/bolt.svg", label: "2-Week MVP Delivery" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-[54px] lg:pb-[91px]">
      {/* soft glow + decorative diamonds from the design */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(0,102,255,0.10),rgba(0,102,255,0))]"
      />
      <span aria-hidden className="diamond left-[178px] top-[30px] hidden size-[14px] bg-[#38bdf8]/60 lg:block" />
      <span aria-hidden className="diamond left-[851px] top-[30px] hidden size-[12px] bg-brand/70 lg:block" />
      <span aria-hidden className="diamond right-[140px] bottom-[60px] hidden size-4 bg-brand/80 lg:block" />

      <div className="relative mx-auto grid w-full max-w-[1218px] items-center gap-14 px-5 lg:px-0 lg:grid-cols-[minmax(0,730px)_minmax(0,488px)] lg:gap-0">
        {/* left */}
        <div className="flex flex-col gap-[49px]">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-[7px]">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border-[0.8px] border-[#bedbff] bg-white/90 px-3.5 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-[4px]">
                <Icon src="hero/dot.svg" size={8} />
                <span className="text-xs font-bold uppercase leading-4 tracking-[0.3px] text-[#1d293d]">
                  Premier Software &amp; AI Agency
                </span>
              </div>

              <div className="flex flex-col gap-[34px]">
                <h1 className="font-playfair text-[38px] font-extrabold leading-[1.12] text-[#0f172b] sm:text-[44px] lg:text-[56px] lg:leading-[62.72px]">
                  Build Scalable Software &amp;
                  <span className="relative block w-fit text-brand lg:whitespace-nowrap">
                    High-Impact Digital Products
                    <Image
                      src="/figma/hero/underline.svg"
                      alt=""
                      width={390}
                      height={13}
                      aria-hidden
                      className="pointer-events-none absolute -bottom-[14px] right-0 hidden w-[390px] max-w-[70%] sm:block"
                    />
                  </span>
                </h1>
                <p className="max-w-[644px] text-lg leading-[29.25px] text-[#314158]">
                  We engineer enterprise-grade web applications, high-performance mobile apps, and custom AI systems that
                  accelerate revenue and scale your business effortlessly.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="flex min-h-12 items-center justify-center gap-2.5 rounded-2xl bg-brand px-8 py-4 shadow-[0_10px_12.5px_rgba(0,102,255,0.45)] transition-colors hover:bg-[#0052cc]"
              >
                <span className="whitespace-nowrap text-base font-bold leading-6 text-white">Start New Project</span>
                <Icon src="hero/arrow.svg" size={16} />
              </Link>
              <Link
                href="/projects"
                className="flex h-14 items-center justify-center rounded-2xl border-[0.8px] border-[rgba(226,232,240,0.8)] bg-white/90 px-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:border-brand"
              >
                <span className="whitespace-nowrap text-sm font-bold leading-5 text-[#1d293d]">Explore Work</span>
              </Link>
            </div>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {trust.map((t) => (
              <li key={t.label} className="flex items-center gap-1.5">
                <Icon src={t.icon} size={16} />
                <span className="whitespace-nowrap text-xs font-semibold leading-4 text-[#314158]">{t.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* right */}
        <div className="flex items-center justify-center">
          <div className="relative h-[550px] w-full max-w-[440px]">
            <div className="relative h-full w-full overflow-hidden rounded-3xl border-4 border-white bg-gradient-to-b from-[#eff6ff] to-[rgba(238,242,255,0.5)] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
              <Image
                src="/figma/hero/photo.jpg"
                alt="SyntexFlow client success manager with laptop"
                fill
                priority
                sizes="440px"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(0deg,rgba(15,23,43,0.4)_0%,rgba(15,23,43,0)_50%)]"
              />
              <div className="absolute inset-x-4 bottom-[100px] flex items-center justify-between rounded-2xl border-[0.8px] border-white/60 bg-white/95 p-3 shadow-[0_10px_15px_rgba(0,0,0,0.1),0_4px_6px_rgba(0,0,0,0.1)] backdrop-blur-[12px]">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-xl bg-brand">
                    <Icon src="hero/sparkle.svg" size={16} />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs font-bold leading-4 text-[#0f172b]">SyntexFlow Delivery Engine</span>
                    <span className="text-[10px] leading-[15px] text-[#62748e]">Agile Sprints · 99.9% On-time</span>
                  </span>
                </div>
                <span className="rounded-full border-[0.8px] border-[#bedbff] bg-[#eff6ff] px-2 py-0.5 text-[10px] font-bold leading-[15px] text-brand">
                  Active
                </span>
              </div>
            </div>

            {/* floating badges */}
            <div className="floaty absolute -left-2 -top-4 flex items-center gap-3 rounded-2xl border-[0.8px] border-white/80 bg-[linear-gradient(158deg,#0052cc_0%,#0066ff_100%)] p-4 shadow-[0_12px_12.5px_rgba(0,102,255,0.45)] backdrop-blur-[12px] lg:-left-8">
              <span className="flex size-10 items-center justify-center rounded-xl bg-white/25 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]">
                <Icon src="hero/star.svg" size={20} />
              </span>
              <span className="flex flex-col">
                <span className="text-lg font-extrabold leading-7 tracking-[-0.45px] text-white">4.9 / 5.0</span>
                <span className="text-[10px] font-semibold uppercase leading-[12.5px] tracking-[0.5px] text-white/90">
                  Customer Rating
                </span>
              </span>
            </div>
            <div
              className="floaty absolute -right-3 top-[183px] flex items-center gap-3 rounded-2xl border-[0.8px] border-white/80 bg-[linear-gradient(162deg,#0066ff_0%,#00c2ff_100%)] p-3.5 shadow-[0_12px_12.5px_rgba(0,194,255,0.45)] backdrop-blur-[12px] lg:-right-[35px]"
              style={{ animationDelay: "1s" }}
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-white/25 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]">
                <Icon src="hero/check-badge.svg" size={20} />
              </span>
              <span className="flex flex-col pr-1">
                <span className="text-sm font-extrabold leading-5 tracking-[-0.35px] text-white">100% Guaranteed</span>
                <span className="text-[10px] font-semibold leading-[12.5px] text-white/90">High Quality Code</span>
              </span>
            </div>
            <div
              className="floaty absolute -left-2 top-[508px] flex items-center gap-2.5 rounded-2xl border-[0.8px] border-white/80 bg-[linear-gradient(160deg,#0b1e3f_0%,#0052cc_100%)] p-3.5 shadow-[0_12px_12.5px_rgba(11,30,63,0.4)] backdrop-blur-[12px] lg:-left-6"
              style={{ animationDelay: "2s" }}
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-white/25 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]">
                <Icon src="hero/bolt-badge.svg" size={16} />
              </span>
              <span className="flex flex-col pr-1">
                <span className="text-xs font-extrabold leading-4 text-white">Fast Turnaround</span>
                <span className="text-[9px] font-semibold leading-[11.25px] text-white/90">2x Sprint Velocity</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
