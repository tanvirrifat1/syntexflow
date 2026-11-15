import { notFound } from "next/navigation";
import { requireAdmin } from "../../../../../lib/auth";
import { projectsStore } from "../../../../../lib/store";
import { PageHeader } from "../../../../_components/ui";
import ProjectForm from "../../../../_components/ProjectForm";

export const instant = false;

export default async function EditProject(props: PageProps<"/admin/projects/[slug]/edit">) {
  await requireAdmin();
  const { slug } = await props.params;
  const project = await projectsStore.get(slug);
  if (!project) notFound();
  return (
    <>
      <PageHeader title="Edit project" sub={project.title} />
      <ProjectForm project={project} />
    </>
  );
}
