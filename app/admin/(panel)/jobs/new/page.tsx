import { requireAdmin } from "../../../../lib/auth";
import { PageHeader } from "../../../_components/ui";
import JobForm from "../../../_components/JobForm";

export const instant = false;

export default async function NewJob() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="New job" />
      <JobForm />
    </>
  );
}
