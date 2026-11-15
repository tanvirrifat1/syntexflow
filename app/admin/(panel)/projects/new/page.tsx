import { requireAdmin } from "../../../../lib/auth";
import { PageHeader } from "../../../_components/ui";
import ProjectForm from "../../../_components/ProjectForm";

export const instant = false;

export default async function NewProject() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="New project" />
      <ProjectForm />
    </>
  );
}
