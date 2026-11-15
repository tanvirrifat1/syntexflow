import { requireAdmin } from "../../../../lib/auth";
import { teamStore } from "../../../../lib/store";
import { PageHeader } from "../../../_components/ui";
import MemberForm from "../../../_components/MemberForm";

export const instant = false;

export default async function NewMember() {
  await requireAdmin();
  const all = await teamStore.list();
  return (
    <>
      <PageHeader title="Add team member" />
      <MemberForm nextOrder={Math.max(0, ...all.map((m) => m.order)) + 1} />
    </>
  );
}
