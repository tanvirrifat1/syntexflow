import { requireAdmin } from "../../../lib/auth";
import { applicationsStore } from "../../../lib/store";
import { Card, PageHeader } from "../../_components/ui";
import { MessageActions, Toolbar, fmt } from "../../_components/MessageParts";

export const instant = false;

export default async function ApplicationsPage(props: PageProps<"/admin/applications">) {
  await requireAdmin();
  const [all, sp] = await Promise.all([applicationsStore.list(), props.searchParams]);
  const filter = sp.filter === "unread" ? "unread" : "all";
  const unread = all.filter((i) => !i.read).length;
  const shown = filter === "unread" ? all.filter((i) => !i.read) : all;

  return (
    <>
      <PageHeader title="Applications" sub="Job applications submitted from the Careers page." />
      <Toolbar base="/admin/applications" kind="application" filter={filter} total={all.length} unread={unread} />
      <div className="flex flex-col gap-3">
        {shown.map((a) => (
          <Card key={a.id} className="!p-0">
            <details className="group" open={!a.read}>
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="flex flex-wrap items-center gap-2.5">
                  {!a.read && <span className="size-2 rounded-full bg-brand" aria-label="Unread" />}
                  <span className="font-bold text-[#0f172b]">{a.name}</span>
                  <span className="rounded-full bg-[#eff6ff] px-2.5 py-0.5 text-[11px] font-bold text-brand">{a.jobTitle}</span>
                </span>
                <span className="text-xs text-[#62748e]">{fmt(a.createdAt)}</span>
              </summary>
              <div className="border-t-[0.8px] border-[#f1f5f9] px-5 pb-5 pt-4 text-sm">
                <p className="text-xs text-[#62748e]">
                  {a.email} ·{" "}
                  <a href={a.url} target="_blank" rel="noopener noreferrer nofollow" className="font-bold text-brand">
                    Portfolio / LinkedIn ↗
                  </a>
                </p>
                <p className="mt-3 whitespace-pre-wrap rounded-xl bg-[#f8fafc] p-4 leading-6 text-[#314158]">{a.message || "No message."}</p>
                <a
                  href={`mailto:${a.email}?subject=${encodeURIComponent(`Your application: ${a.jobTitle}`)}`}
                  className="mt-4 inline-flex h-9 items-center rounded-lg bg-brand px-4 text-xs font-bold text-white transition-colors hover:bg-[#0052cc]"
                >
                  Reply by email
                </a>
                <MessageActions kind="application" id={a.id} read={a.read} />
              </div>
            </details>
          </Card>
        ))}
        {!shown.length && (
          <Card>
            <p className="py-8 text-center text-sm text-[#62748e]">
              {filter === "unread" ? "No unread applications." : "No applications yet."}
            </p>
          </Card>
        )}
      </div>
    </>
  );
}
