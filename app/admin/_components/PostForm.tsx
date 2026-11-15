"use client";

import Link from "next/link";
import { useActionState } from "react";
import { blogFilters, type Post } from "../../data/posts";
import { stringifyBody } from "../../lib/blocks";
import { savePost } from "../actions";
import { Card, Checkbox, Field, ImageField, Notice, SubmitButton, inputCls } from "./ui";

export default function PostForm({ post }: { post?: Post }) {
  const [state, action] = useActionState(savePost, undefined);
  const p = post;
  return (
    <form action={action} className="flex flex-col gap-6">
      {p && <input type="hidden" name="slug" value={p.slug} />}

      <Card className="flex flex-col gap-5">
        <h2 className="font-outfit text-base font-bold text-[#0f172b]">Article</h2>
        <Field label="Title *">
          <input name="title" required defaultValue={p?.title} className={inputCls} />
        </Field>
        <Field label="Summary *" hint="Shown on the blog list and under the title.">
          <textarea name="excerpt" required rows={2} defaultValue={p?.excerpt} className={inputCls} />
        </Field>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Category *" hint="Used by the blog filter buttons.">
            <select name="cat" required defaultValue={p?.cat ?? ""} className={inputCls}>
              <option value="" disabled>
                Choose...
              </option>
              {blogFilters
                .filter((f) => f !== "All")
                .map((f) => (
                  <option key={f}>{f}</option>
                ))}
            </select>
          </Field>
          <Field label="Label on the card" hint="Defaults to the category.">
            <input name="tag" defaultValue={p?.tag} className={inputCls} />
          </Field>
          <Field label="Author">
            <input name="author" defaultValue={p?.author} className={inputCls} />
          </Field>
          <Field label="Author role">
            <input name="authorRole" defaultValue={p?.authorRole} className={inputCls} />
          </Field>
          <Field label="Date" hint="Leave empty to use today's date.">
            <input name="date" defaultValue={p?.date} placeholder="March 3, 2026" className={inputCls} />
          </Field>
          <Field label="Read time" hint="Leave empty to calculate automatically.">
            <input name="read" defaultValue={p?.read} placeholder="6 min read" className={inputCls} />
          </Field>
        </div>
        <ImageField current={p?.img} />
      </Card>

      <Card className="flex flex-col gap-3">
        <h2 className="font-outfit text-base font-bold text-[#0f172b]">Body *</h2>
        <p className="text-xs leading-5 text-[#62748e]">
          Write plain text. A blank line starts a new paragraph. Start a line with <code className="font-mono">## </code>
          for a heading, <code className="font-mono">- </code> for a bullet, <code className="font-mono">&gt; </code> for a
          pull quote, and wrap code in <code className="font-mono">```</code> fences.
        </p>
        <textarea
          name="body"
          required
          rows={22}
          defaultValue={p ? stringifyBody(p.body) : ""}
          className={`${inputCls} font-mono text-[13px] leading-6`}
        />
      </Card>

      <Card className="flex flex-col gap-4">
        <Checkbox name="published" label="Published (visible on the website)" defaultChecked={p ? p.published !== false : true} />
        {state?.error && <Notice>{state.error}</Notice>}
        <div className="flex flex-wrap items-center gap-3">
          <SubmitButton>{p ? "Save changes" : "Publish post"}</SubmitButton>
          <Link href="/admin/posts" className="text-sm font-bold text-[#62748e] hover:text-brand">
            Cancel
          </Link>
        </div>
      </Card>
    </form>
  );
}
