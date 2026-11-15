import { requireAdmin } from "../../../lib/auth";
import { subscribersStore } from "../../../lib/store";
import { deleteInbox } from "../../actions";
import { Card, DeleteButton, PageHeader } from "../../_components/ui";
import { fmt } from "../../_components/MessageParts";

export const instant = false;

export default async function SubscribersPage() {
  await requireAdmin();
  const subs = await subscribersStore.list();
  return (
    <>
      <PageHeader title="Subscribers" sub={`${subs.length} newsletter sign-ups from the website footer and blog.`} />
      <Card className="!p-0">
        <ul className="divide-y-[0.8px] divide-[#f1f5f9]">
          {subs.map((s) => (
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
          {!subs.length && <li className="px-5 py-8 text-center text-sm text-[#62748e]">No subscribers yet.</li>}
        </ul>
      </Card>
    </>
  );
}
