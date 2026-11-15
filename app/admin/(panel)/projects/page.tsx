import { requireAdmin } from "../../../lib/auth";
import { projectsStore } from "../../../lib/store";
import { deleteProject } from "../../actions";
import ContentList from "../../_components/ContentList";
import { PageHeader, PrimaryLink } from "../../_components/ui";

export const instant = false;

export default async function ProjectsAdmin() {
  await requireAdmin();
  const projects = await projectsStore.list();
  return (
    <>
      <PageHeader
        title="Projects"
        sub="Case studies shown on the Projects page."
        action={<PrimaryLink href="/admin/projects/new">+ New project</PrimaryLink>}
      />
      <ContentList
        noun="project"
        empty="No projects yet. Add your first case study."
        deleteAction={deleteProject}
        rows={projects.map((p) => ({
          slug: p.slug,
          title: p.title,
          meta: `${p.client} · ${p.year} · ${p.tag}`,
          img: p.img,
          published: p.published !== false,
          viewHref: `/projects/${p.slug}`,
          editHref: `/admin/projects/${p.slug}/edit`,
        }))}
      />
    </>
  );
}
