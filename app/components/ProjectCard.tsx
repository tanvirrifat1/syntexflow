import Image from "next/image";
import Link from "next/link";
import type { Project } from "../data/projects";
import { Icon } from "./ui";

export default function ProjectCard({ p }: { p: Project }) {
  return (
  <article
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
  );
}
