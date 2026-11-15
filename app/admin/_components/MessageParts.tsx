import Link from "next/link";
import { deleteInbox, markAllRead, setRead } from "../actions";
import { DeleteButton } from "./ui";

export const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

type Kind = "inquiry" | "application";

/** Per-message buttons: toggle read state and delete. */
export function MessageActions({ kind, id, read }: { kind: Kind; id: string; read: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2 pt-4">
      <form action={setRead}>
        <input type="hidden" name="kind" value={kind} />
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="read" value={String(!read)} />
        <button
          type="submit"
          className="rounded-lg border-[0.8px] border-[#cbd5e1] px-3 py-1.5 text-xs font-bold text-[#314158] transition-colors hover:border-brand hover:text-brand"
        >
          Mark as {read ? "unread" : "read"}
        </button>
      </form>
      <form action={deleteInbox}>
        <input type="hidden" name="kind" value={kind} />
        <input type="hidden" name="id" value={id} />
        <DeleteButton confirm="Delete this message permanently?" />
      </form>
    </div>
  );
}

/** All / Unread switch plus "Mark all as read". */
export function Toolbar({
  base,
  kind,
  filter,
  total,
  unread,
}: {
  base: string;
  kind: Kind;
  filter: "all" | "unread";
  total: number;
  unread: number;
}) {
  const tab = (on: boolean) =>
    `rounded-full border-[0.8px] px-4 py-1.5 text-xs font-semibold transition-colors ${
      on ? "border-brand bg-brand text-white" : "border-[#cbd5e1] bg-white text-[#475569] hover:border-brand/60"
    }`;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
      <div className="flex gap-2">
        <Link href={base} className={tab(filter === "all")} aria-current={filter === "all" ? "page" : undefined}>
          All ({total})
        </Link>
        <Link
          href={`${base}?filter=unread`}
          className={tab(filter === "unread")}
          aria-current={filter === "unread" ? "page" : undefined}
        >
          Unread ({unread})
        </Link>
      </div>
      {unread > 0 && (
        <form action={markAllRead}>
          <input type="hidden" name="kind" value={kind} />
          <button type="submit" className="text-xs font-bold text-brand hover:underline">
            Mark all as read
          </button>
        </form>
      )}
    </div>
  );
}
