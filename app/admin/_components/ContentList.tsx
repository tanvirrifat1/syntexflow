import Image from "next/image";
import Link from "next/link";
import { Card, DeleteButton } from "./ui";

export type Row = {
  slug: string;
  title: string;
  meta: string;
  img?: string;
  published: boolean;
  viewHref: string;
  editHref: string;
};

export default function ContentList({
  rows,
  noun,
  deleteAction,
  empty,
}: {
  rows: Row[];
  noun: string;
  deleteAction: (fd: FormData) => Promise<void>;
  empty: string;
}) {
  if (!rows.length) {
    return (
      <Card>
        <p className="py-8 text-center text-sm text-[#62748e]">{empty}</p>
      </Card>
    );
  }
  return (
    <ul className="flex flex-col gap-3">
      {rows.map((r) => (
        <li key={r.slug}>
          <Card className="flex flex-wrap items-center gap-4 !p-4">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-lg border-[0.8px] border-[#e2e8f0] bg-[#f1f5f9]">
              {r.img && <Image src={r.img} alt="" fill sizes="56px" unoptimized className="object-cover" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-2 font-outfit text-base font-bold leading-6 text-[#0f172b]">
                <span className="truncate">{r.title}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase leading-4 tracking-[0.4px] ${
                    r.published ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {r.published ? "Live" : "Draft"}
                </span>
              </p>
              <p className="truncate text-xs text-[#62748e]">{r.meta}</p>
            </div>
            <div className="flex items-center gap-2">
              {r.published && (
                <Link href={r.viewHref} target="_blank" className="rounded-lg px-3 py-1.5 text-xs font-bold text-[#62748e] hover:text-brand">
                  View ↗
                </Link>
              )}
              <Link
                href={r.editHref}
                className="rounded-lg border-[0.8px] border-[#cbd5e1] px-3 py-1.5 text-xs font-bold text-[#314158] transition-colors hover:border-brand hover:text-brand"
              >
                Edit
              </Link>
              <form action={deleteAction}>
                <input type="hidden" name="slug" value={r.slug} />
                <DeleteButton confirm={`Delete this ${noun}? This cannot be undone.`} />
              </form>
            </div>
          </Card>
        </li>
      ))}
    </ul>
  );
}
