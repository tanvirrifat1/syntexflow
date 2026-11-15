import { notFound } from "next/navigation";
import { requireAdmin } from "../../../../../lib/auth";
import { teamStore } from "../../../../../lib/store";
import { PageHeader } from "../../../../_components/ui";
import MemberForm from "../../../../_components/MemberForm";

export const instant = false;

export default async function EditMember(props: PageProps<"/admin/team/[slug]/edit">) {
  await requireAdmin();
  const { slug } = await props.params;
  const member = await teamStore.get(slug);
  if (!member) notFound();
  return (
    <>
      <PageHeader title="Edit team member" sub={member.name} />
      <MemberForm member={member} nextOrder={member.order} />
    </>
  );
}
