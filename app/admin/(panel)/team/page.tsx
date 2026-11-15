import { requireAdmin } from "../../../lib/auth";
import { teamStore } from "../../../lib/store";
import { deleteMember } from "../../actions";
import ContentList from "../../_components/ContentList";
import { PageHeader, PrimaryLink } from "../../_components/ui";

export const instant = false;

export default async function TeamAdmin() {
  await requireAdmin();
  const team = await teamStore.list();
  return (
    <>
      <PageHeader
        title="Team"
        sub="People shown in the Leadership section of the About page."
        action={<PrimaryLink href="/admin/team/new">+ Add member</PrimaryLink>}
      />
      <ContentList
        noun="team member"
        empty="No team members. Add one to show it on the About page."
        deleteAction={deleteMember}
        rows={team.map((m) => ({
          slug: m.slug,
          title: m.name,
          meta: `#${m.order} · ${m.role}`,
          img: m.img,
          published: m.published !== false,
          viewHref: "/about",
          editHref: `/admin/team/${m.slug}/edit`,
        }))}
      />
    </>
  );
}
