import { notFound } from "next/navigation";
import { requireAdmin } from "../../../../../lib/auth";
import { postsStore } from "../../../../../lib/store";
import { PageHeader } from "../../../../_components/ui";
import PostForm from "../../../../_components/PostForm";

export const instant = false;

export default async function EditPost(props: PageProps<"/admin/posts/[slug]/edit">) {
  await requireAdmin();
  const { slug } = await props.params;
  const post = await postsStore.get(slug);
  if (!post) notFound();
  return (
    <>
      <PageHeader title="Edit post" sub={post.title} />
      <PostForm post={post} />
    </>
  );
}
