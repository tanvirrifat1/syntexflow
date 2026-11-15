"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { Member } from "../../data/team";
import { saveMember } from "../actions";
import { Card, Checkbox, Field, ImageField, Notice, SubmitButton, inputCls } from "./ui";

export default function MemberForm({ member, nextOrder }: { member?: Member; nextOrder: number }) {
  const [state, action] = useActionState(saveMember, undefined);
  const m = member;
  return (
    <form action={action} className="flex flex-col gap-6">
      {m && <input type="hidden" name="slug" value={m.slug} />}
      <Card className="flex flex-col gap-5">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Full name *">
            <input name="name" required defaultValue={m?.name} className={inputCls} />
          </Field>
          <Field label="Role / title *">
            <input name="role" required defaultValue={m?.role} placeholder="Principal Web Engineer" className={inputCls} />
          </Field>
        </div>
        <Field label="Short bio" hint="One or two sentences shown on the card.">
          <textarea name="bio" rows={3} defaultValue={m?.bio} className={inputCls} />
        </Field>
        <Field label="Skills" hint="Comma separated, e.g. Next.js, React, Node.js">
          <input name="skills" defaultValue={m?.skills.join(", ")} className={inputCls} />
        </Field>
        <Field label="Position" hint="Lower numbers appear first on the About page.">
          <input name="order" type="number" min={1} max={9999} defaultValue={m?.order ?? nextOrder} className={inputCls} />
        </Field>
      </Card>
      <Card>
        <ImageField current={m?.img} label="Photo (optional - initials are shown without one)" />
      </Card>
      <Card className="flex flex-col gap-4">
        <Checkbox name="published" label="Show on the About page" defaultChecked={m ? m.published !== false : true} />
        {state?.error && <Notice>{state.error}</Notice>}
        <div className="flex flex-wrap items-center gap-3">
          <SubmitButton>{m ? "Save changes" : "Add member"}</SubmitButton>
          <Link href="/admin/team" className="text-sm font-bold text-[#62748e] hover:text-brand">
            Cancel
          </Link>
        </div>
      </Card>
    </form>
  );
}
