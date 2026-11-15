import { requireAdmin } from "../../../lib/auth";
import { postsStore } from "../../../lib/store";
import { deletePost } from "../../actions";
import ContentList from "../../_components/ContentList";
import { PageHeader, PrimaryLink } from "../../_components/ui";

export const instant = false;

export default async function PostsAdmin() {
  await requireAdmin();
  const posts = await postsStore.list();
  return (
    <>
      <PageHeader
        title="Blog posts"
        sub="Articles shown on the Engineering Blog."
        action={<PrimaryLink href="/admin/posts/new">+ New post</PrimaryLink>}
      />
      <ContentList
        noun="post"
        empty="No posts yet. Write your first article."
        deleteAction={deletePost}
        rows={posts.map((p) => ({
          slug: p.slug,
          title: p.title,
          meta: `${p.date} · ${p.author} · ${p.cat}`,
          img: p.img,
          published: p.published !== false,
          viewHref: `/blog/${p.slug}`,
          editHref: `/admin/posts/${p.slug}/edit`,
        }))}
      />
    </>
  );
}
