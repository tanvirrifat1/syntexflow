import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { Icon } from "../../components/ui";
import { getPost, getPosts } from "../../lib/public-data";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = await getPost(slug);
  return p ? { title: `${p.title} — SyntexFlow`, description: p.excerpt } : {};
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = (await getPosts()).filter((p) => p.slug !== post.slug).slice(0, 2);
  const initials = post.author
    .replace(/\./g, "")
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join("");

  return (
    <>
      <Navbar current="Blog" />
      <main>
        <article>
          <header className="relative overflow-hidden pb-8 pt-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-40 -top-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(0,102,255,0.10),rgba(0,102,255,0))]"
            />
            <div className="relative mx-auto max-w-[800px] px-5">
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs font-bold text-brand">
                <span aria-hidden>←</span> Back to Engineering Blog
              </Link>
              <div className="flex flex-wrap items-center gap-3 pt-6 text-xs text-[#62748e]">
                <span className="rounded-md bg-brand px-2.5 py-1 text-[10px] font-bold uppercase leading-[15px] tracking-[0.5px] text-white">
                  {post.tag}
                </span>
                <span>{post.date}</span>
                <span aria-hidden>•</span>
                <span>{post.read}</span>
              </div>
              <h1 className="pt-4 font-playfair text-[32px] font-extrabold leading-[1.2] tracking-[-0.8px] text-[#0f172b] md:text-[44px]">
                {post.title}
              </h1>
              <p className="pt-4 text-lg leading-[29.25px] text-[#45556c]">{post.excerpt}</p>
              <div className="flex items-center gap-3 pt-6">
                <span
                  aria-hidden
                  className="flex size-10 items-center justify-center rounded-full bg-linear-to-br from-brand to-[#00c2ff] font-outfit text-sm font-extrabold text-white"
                >
                  {initials}
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-bold text-[#0f172b]">{post.author}</span>
                  <span className="block text-xs text-[#62748e]">{post.authorRole}</span>
                </span>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1000px] px-5">
            <div
              className={`relative h-[240px] overflow-hidden rounded-3xl bg-linear-to-br shadow-[0_20px_40px_rgba(15,23,43,0.15)] md:h-[400px] ${post.fallback ?? "from-[#f1f5f9] to-[#e2e8f0]"}`}
            >
              {post.img && (
                <Image src={post.img} alt={post.alt ?? ""} fill priority sizes="(min-width:1000px) 1000px, 100vw" className="object-cover" />
              )}
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.4)_0%,rgba(0,0,0,0)_50%)]" />
            </div>
          </div>

          <div className="mx-auto flex max-w-[720px] flex-col gap-5 px-5 py-12">
            {post.body.map((b, i) => {
              switch (b.type) {
                case "h2":
                  return (
                    <h2 key={i} className="pt-4 font-outfit text-2xl font-bold leading-8 text-[#0f172b]">
                      {b.text}
                    </h2>
                  );
                case "p":
                  return (
                    <p key={i} className="text-base leading-7 text-[#314158]">
                      {b.text}
                    </p>
                  );
                case "ul":
                  return (
                    <ul key={i} className="flex flex-col gap-2.5">
                      {b.items.map((it) => (
                        <li key={it} className="flex items-start gap-3">
                          <span className="pt-1">
                            <Icon src="stack/check-circle.svg" size={16} />
                          </span>
                          <span className="text-base leading-7 text-[#314158]">{it}</span>
                        </li>
                      ))}
                    </ul>
                  );
                case "quote":
                  return (
                    <blockquote
                      key={i}
                      className="rounded-2xl border-l-4 border-brand bg-[#eff6ff] px-6 py-5 font-playfair text-xl font-extrabold leading-8 text-[#0f172b]"
                    >
                      {b.text}
                    </blockquote>
                  );
                case "code":
                  return (
                    <pre
                      key={i}
                      className="theme-fixed overflow-x-auto rounded-2xl bg-[#050b18] p-5 font-mono text-xs leading-6 text-[#cad5e2]"
                    >
                      <code>{b.text}</code>
                    </pre>
                  );
              }
            })}
          </div>
        </article>

        <section className="border-t-[0.8px] border-[#f1f5f9] bg-[#f8fafc]/60 px-5 py-14">
          <div className="mx-auto max-w-[1088px]">
            <h2 className="font-outfit text-2xl font-bold leading-8 text-[#0f172b]">Keep reading</h2>
            <ul className="grid gap-5 pt-6 md:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/blog/${r.slug}`}
                    className="flex h-full flex-col rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-lg"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-[0.5px] text-brand">{r.tag}</span>
                    <span className="pt-2 font-outfit text-lg font-bold leading-6 text-[#0f172b]">{r.title}</span>
                    <span className="pt-2 text-xs leading-5 text-[#45556c]">{r.excerpt}</span>
                    <span className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-bold text-brand">
                      Read Article <Icon src="cases/arrow.svg" size={14} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-5 py-16">
          <div className="theme-fixed relative mx-auto max-w-[1088px] overflow-hidden rounded-3xl bg-[#050b18] px-6 py-12 text-center shadow-[0_20px_40px_rgba(15,23,43,0.2)]">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[rgba(0,102,255,0.25)] blur-[90px]"
            />
            <h2 className="relative font-outfit text-[26px] font-extrabold leading-9 text-white md:text-[30px]">
              Enjoyed this? Get the next one in your inbox.
            </h2>
            <div className="relative flex justify-center pt-6">
              <Link
                href="/blog#dispatch"
                className="flex h-11 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-white transition-colors hover:bg-[#0052cc]"
              >
                Subscribe to Engineering Dispatch
                <Icon src="hero/arrow.svg" size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
