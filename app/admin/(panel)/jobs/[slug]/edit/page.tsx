import { notFound } from "next/navigation";
import { requireAdmin } from "../../../../../lib/auth";
import { jobsStore } from "../../../../../lib/store";
import { PageHeader } from "../../../../_components/ui";
import JobForm from "../../../../_components/JobForm";

export const instant = false;

export default async function EditJob(props: PageProps<"/admin/jobs/[slug]/edit">) {
  await requireAdmin();
  const { slug } = await props.params;
  const job = await jobsStore.get(slug);
  if (!job) notFound();
  return (
    <>
      <PageHeader title="Edit job" sub={job.title} />
      <JobForm job={job} />
    </>
  );
}
