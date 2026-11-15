import { requireAdmin } from "../../../lib/auth";
import { jobsStore } from "../../../lib/store";
import { deleteJob } from "../../actions";
import ContentList from "../../_components/ContentList";
import { PageHeader, PrimaryLink } from "../../_components/ui";

export const instant = false;

export default async function JobsAdmin() {
  await requireAdmin();
  const jobs = await jobsStore.list();
  return (
    <>
      <PageHeader
        title="Careers"
        sub="Open positions shown on the Careers page."
        action={<PrimaryLink href="/admin/jobs/new">+ New job</PrimaryLink>}
      />
      <ContentList
        noun="job"
        empty="No open roles. Add one to show it on the Careers page."
        deleteAction={deleteJob}
        rows={jobs.map((j) => ({
          slug: j.slug,
          title: j.title,
          meta: `${j.dept} · ${j.location} · ${j.type}${j.salary ? ` · ${j.salary}` : ""}`,
          published: j.published !== false,
          viewHref: "/careers",
          editHref: `/admin/jobs/${j.slug}/edit`,
        }))}
      />
    </>
  );
}
