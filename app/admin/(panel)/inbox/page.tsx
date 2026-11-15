import { requireAdmin } from "../../../lib/auth";
import { applicationsStore, inquiriesStore, subscribersStore } from "../../../lib/store";
import { deleteInbox, setRead } from "../../actions";
import { Card, DeleteButton, PageHeader } from "../../_components/ui";

export const instant = false;

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

function Actions({ kind, id, read }: { kind: "inquiry" | "application"; id: string; read: boolean }) {
  return (
    <div className="flex items-center gap-2 pt-3">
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

export default async function InboxPage() {
  await requireAdmin();
  const [inquiries, applications, subscribers] = await Promise.all([
    inquiriesStore.list(),
    applicationsStore.list(),
    subscribersStore.list(),
  ]);

  return (
    <>
      <PageHeader title="Inbox" sub="Messages, job applications and newsletter sign-ups from the website." />

      <section className="pb-10">
        <h2 className="pb-3 font-outfit text-lg font-bold text-[#0f172b]">Project enquiries ({inquiries.length})</h2>
        <div className="flex flex-col gap-3">
          {inquiries.map((i) => (
            <Card key={i.id} className="!p-0">
              <details className="group">
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-2.5">
                    {!i.read && <span className="size-2 rounded-full bg-brand" aria-label="Unread" />}
                    <span className="font-bold text-[#0f172b]">{i.name}</span>
                    <span className="text-xs text-[#62748e]">{i.email}</span>
                  </span>
                  <span className="text-xs text-[#62748e]">{fmt(i.createdAt)}</span>
                </summary>
                <div className="border-t-[0.8px] border-[#f1f5f9] px-5 pb-5 pt-4 text-sm">
                  <dl className="grid gap-x-8 gap-y-2 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="font-bold text-[#62748e]">Company</dt>
                      <dd className="text-[#314158]">{i.company || "-"}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#62748e]">Budget</dt>
                      <dd className="text-[#314158]">{i.budget || "-"}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-bold text-[#62748e]">Services</dt>
                      <dd className="text-[#314158]">{i.services.join(", ") || "-"}</dd>
                    </div>
                  </dl>
                  <p className="whitespace-pre-wrap pt-4 leading-6 text-[#314158]">{i.message}</p>
                  <a href={`mailto:${i.email}`} className="inline-block pt-3 text-xs font-bold text-brand">
                    Reply by email →
                  </a>
                  <Actions kind="inquiry" id={i.id} read={i.read} />
                </div>
              </details>
            </Card>
          ))}
          {!inquiries.length && (
            <Card>
              <p className="py-6 text-center text-sm text-[#62748e]">No enquiries yet.</p>
            </Card>
          )}
        </div>
      </section>

      <section className="pb-10">
        <h2 className="pb-3 font-outfit text-lg font-bold text-[#0f172b]">Job applications ({applications.length})</h2>
        <div className="flex flex-col gap-3">
          {applications.map((a) => (
            <Card key={a.id} className="!p-0">
              <details className="group">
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
                  <p className="whitespace-pre-wrap pt-3 leading-6 text-[#314158]">{a.message || "No message."}</p>
                  <a href={`mailto:${a.email}`} className="inline-block pt-3 text-xs font-bold text-brand">
                    Reply by email →
                  </a>
                  <Actions kind="application" id={a.id} read={a.read} />
                </div>
              </details>
            </Card>
          ))}
          {!applications.length && (
            <Card>
              <p className="py-6 text-center text-sm text-[#62748e]">No applications yet.</p>
            </Card>
          )}
        </div>
      </section>

      <section>
        <h2 className="pb-3 font-outfit text-lg font-bold text-[#0f172b]">Newsletter subscribers ({subscribers.length})</h2>
        <Card className="!p-0">
          <ul className="divide-y-[0.8px] divide-[#f1f5f9]">
            {subscribers.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm">
                <span className="text-[#0f172b]">{s.email}</span>
                <span className="flex items-center gap-3">
                  <span className="text-xs text-[#62748e]">{fmt(s.createdAt)}</span>
                  <form action={deleteInbox}>
                    <input type="hidden" name="kind" value="subscriber" />
                    <input type="hidden" name="id" value={s.id} />
                    <DeleteButton label="Remove" confirm="Remove this subscriber?" />
                  </form>
                </span>
              </li>
            ))}
            {!subscribers.length && <li className="px-5 py-6 text-center text-sm text-[#62748e]">No subscribers yet.</li>}
          </ul>
        </Card>
      </section>
    </>
  );
}
