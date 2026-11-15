import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConsultCTA from "../../components/ConsultCTA";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { Icon } from "../../components/ui";
import { getProject, getProjects } from "../../lib/public-data";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = await getProject(slug);
  return p ? { title: `${p.title} — SyntexFlow`, description: p.desc } : {};
}

export default async function ProjectDetailPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const p = await getProject(slug);
  if (!p) notFound();

  const related = (await getProjects()).filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <Navbar current="Projects" />
      <main>
        <article>
          {/* header */}
          <header className="relative overflow-hidden pb-8 pt-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-40 -top-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(0,102,255,0.10),rgba(0,102,255,0))]"
            />
            <div className="relative mx-auto max-w-[1088px] px-5">
              <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-bold text-brand">
                <span aria-hidden>←</span> Back to all projects
              </Link>
              <div className="flex flex-wrap items-center gap-3 pt-6">
                <span className="rounded-md bg-brand px-2.5 py-1 text-[10px] font-bold uppercase leading-[15px] tracking-[0.5px] text-white">
                  {p.tag}
                </span>
                <span className="text-xs text-[#62748e]">
                  {p.client} · {p.year}
                </span>
              </div>
              <h1 className="max-w-[900px] pt-4 font-playfair text-[34px] font-extrabold leading-[1.15] tracking-[-1px] text-[#0f172b] md:text-[48px]">
                {p.title}
              </h1>
              <p className="max-w-[720px] pt-4 text-lg leading-[29.25px] text-[#45556c]">{p.desc}</p>
            </div>
          </header>

          {/* hero image */}
          <div className="mx-auto max-w-[1088px] px-5">
            <div
              className={`relative h-[260px] overflow-hidden rounded-3xl bg-linear-to-br shadow-[0_20px_40px_rgba(15,23,43,0.15)] md:h-[420px] ${p.fallback ?? "from-[#f1f5f9] to-[#e2e8f0]"}`}
            >
              {p.img && (
                <Image src={p.img} alt={p.alt ?? ""} fill priority sizes="(min-width:1088px) 1088px, 100vw" className="object-cover" />
              )}
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0)_50%)]" />
            </div>
          </div>

          {/* facts */}
          <div className="mx-auto max-w-[1088px] px-5 pt-8">
            <dl className="grid gap-px overflow-hidden rounded-2xl border-[0.8px] border-[#e2e8f0] bg-[#e2e8f0] sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Client", p.client],
                ["Industry", p.industry],
                ["Duration", p.duration],
                ["Team", p.team],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col bg-white px-5 py-4">
                  <dt className="text-[11px] font-bold uppercase leading-4 tracking-[0.5px] text-[#62748e]">{k}</dt>
                  <dd className="pt-1 font-outfit text-base font-bold leading-6 text-[#0f172b]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* body */}
          <div className="mx-auto grid max-w-[1088px] gap-10 px-5 py-14 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="flex flex-col gap-10">
              <section>
                <h2 className="font-outfit text-2xl font-bold leading-8 text-[#0f172b]">Overview</h2>
                <p className="pt-3 text-base leading-7 text-[#45556c]">{p.overview}</p>
              </section>
              <section>
                <h2 className="font-outfit text-2xl font-bold leading-8 text-[#0f172b]">The challenge</h2>
                <p className="pt-3 text-base leading-7 text-[#45556c]">{p.challenge}</p>
              </section>
              <section>
                <h2 className="font-outfit text-2xl font-bold leading-8 text-[#0f172b]">Our solution</h2>
                <ul className="flex flex-col gap-3 pt-4">
                  {p.solution.map((s) => (
                    <li key={s} className="flex items-start gap-3">
                      <span className="pt-1">
                        <Icon src="stack/check-circle.svg" size={16} />
                      </span>
                      <span className="text-base leading-7 text-[#314158]">{s}</span>
                    </li>
                  ))}
                </ul>
              </section>
              {p.quote && (
                <blockquote className="rounded-2xl border-[0.8px] border-[#bedbff] bg-[#eff6ff] p-6">
                  <p className="font-playfair text-xl font-extrabold leading-8 text-[#0f172b]">&ldquo;{p.quote.text}&rdquo;</p>
                  <footer className="pt-4 text-sm text-[#45556c]">
                    <strong className="text-[#0f172b]">{p.quote.name}</strong> · {p.quote.role}
                  </footer>
                </blockquote>
              )}
            </div>

            <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                <h2 className="text-[11px] font-bold uppercase leading-4 tracking-[0.5px] text-[#62748e]">Results</h2>
                <dl className="grid grid-cols-2 gap-4 pt-4">
                  {p.results.map((r) => (
                    <div key={r.label}>
                      <dd className="font-outfit text-2xl font-extrabold leading-8 text-brand">{r.value}</dd>
                      <dt className="text-xs leading-4 text-[#62748e]">{r.label}</dt>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                <h2 className="text-[11px] font-bold uppercase leading-4 tracking-[0.5px] text-[#62748e]">Tech stack</h2>
                <ul className="flex flex-wrap gap-2 pt-4">
                  {p.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border-[0.8px] border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 font-mono text-xs leading-4 text-[#314158]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(p.cats[0])}`}
                className="flex h-11 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white shadow-[0_4px_3px_rgba(0,0,0,0.1),0_2px_2px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#0052cc]"
              >
                Start a similar project
                <Icon src="hero/arrow.svg" size={16} />
              </Link>
            </aside>
          </div>
        </article>

        {/* related */}
        <section className="border-t-[0.8px] border-[#f1f5f9] bg-[#f8fafc]/60 px-5 py-14">
          <div className="mx-auto max-w-[1088px]">
            <h2 className="font-outfit text-2xl font-bold leading-8 text-[#0f172b]">More case studies</h2>
            <ul className="grid gap-5 pt-6 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/projects/${r.slug}`}
                    className="flex h-full flex-col rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-lg"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-[0.5px] text-brand">{r.tag}</span>
                    <span className="pt-2 font-outfit text-lg font-bold leading-6 text-[#0f172b]">{r.title}</span>
                    <span className="pt-2 text-xs leading-5 text-[#45556c]">{r.desc}</span>
                    <span className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-bold text-brand">
                      View Case Study <Icon src="cases/arrow.svg" size={14} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="pt-16">
          <ConsultCTA label={p.cats[0]} />
        </div>
      </main>
      <Footer />
    </>
  );
}
