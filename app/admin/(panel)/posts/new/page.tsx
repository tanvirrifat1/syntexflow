import { requireAdmin } from "../../../../lib/auth";
import { PageHeader } from "../../../_components/ui";
import PostForm from "../../../_components/PostForm";

export const instant = false;

export default async function NewPost() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="New blog post" />
      <PostForm />
    </>
  );
}
