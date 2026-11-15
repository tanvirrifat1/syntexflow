import { requireAdmin } from "../../../lib/auth";
import { inquiriesStore } from "../../../lib/store";
import { Card, PageHeader } from "../../_components/ui";
import { MessageActions, Toolbar, fmt } from "../../_components/MessageParts";

export const instant = false;

const countRecent = (rows: { createdAt: string }[], days: number) =>
  rows.filter((r) => Date.now() - new Date(r.createdAt).getTime() < days * 864e5).length;

export default async function ContactsPage(props: PageProps<"/admin/contacts">) {
  await requireAdmin();
  const [all, sp] = await Promise.all([inquiriesStore.list(), props.searchParams]);
  const filter = sp.filter === "unread" ? "unread" : "all";
  const unread = all.filter((i) => !i.read).length;
  const week = countRecent(all, 7);
  const shown = filter === "unread" ? all.filter((i) => !i.read) : all;

  return (
    <>
      <PageHeader
        title="Contact messages"
        sub={`Everything submitted through the Contact form. ${all.length} total · ${week} in the last 7 days.`}
      />
      <Toolbar base="/admin/contacts" kind="inquiry" filter={filter} total={all.length} unread={unread} />

      <div className="flex flex-col gap-3">
        {shown.map((i) => (
          <Card key={i.id} className="!p-0">
            <details className="group" open={!i.read}>
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="flex min-w-0 flex-wrap items-center gap-2.5">
                  {!i.read && <span className="size-2 shrink-0 rounded-full bg-brand" aria-label="Unread" />}
                  <span className="font-bold text-[#0f172b]">{i.name}</span>
                  <span className="text-xs text-[#62748e]">{i.email}</span>
                  {i.company && (
                    <span className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[11px] font-semibold text-[#45556c]">{i.company}</span>
                  )}
                </span>
                <span className="text-xs text-[#62748e]">{fmt(i.createdAt)}</span>
              </summary>
              <div className="border-t-[0.8px] border-[#f1f5f9] px-5 pb-5 pt-4 text-sm">
                <dl className="grid gap-x-8 gap-y-3 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="font-bold text-[#62748e]">Email</dt>
                    <dd>
                      <a href={`mailto:${i.email}`} className="text-brand">
                        {i.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#62748e]">Company / organization</dt>
                    <dd className="text-[#314158]">{i.company || "-"}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#62748e]">Project budget</dt>
                    <dd className="text-[#314158]">{i.budget || "-"}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#62748e]">Services requested</dt>
                    <dd className="flex flex-wrap gap-1.5 pt-0.5">
                      {i.services.length ? (
                        i.services.map((s) => (
                          <span key={s} className="rounded-md bg-[#eff6ff] px-2 py-0.5 text-[11px] font-semibold text-brand">
                            {s}
                          </span>
                        ))
                      ) : (
                        <span className="text-[#314158]">-</span>
                      )}
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 whitespace-pre-wrap rounded-xl bg-[#f8fafc] p-4 leading-6 text-[#314158]">{i.message}</p>
                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <a
                    href={`mailto:${i.email}?subject=${encodeURIComponent("Re: your SyntexFlow enquiry")}`}
                    className="inline-flex h-9 items-center rounded-lg bg-brand px-4 text-xs font-bold text-white transition-colors hover:bg-[#0052cc]"
                  >
                    Reply by email
                  </a>
                </div>
                <MessageActions kind="inquiry" id={i.id} read={i.read} />
              </div>
            </details>
          </Card>
        ))}
        {!shown.length && (
          <Card>
            <p className="py-8 text-center text-sm text-[#62748e]">
              {filter === "unread" ? "No unread messages." : "No messages yet. Submissions from the Contact page will appear here."}
            </p>
          </Card>
        )}
      </div>
    </>
  );
}
