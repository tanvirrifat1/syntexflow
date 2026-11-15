"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { Job } from "../../data/jobs";
import { saveJob } from "../actions";
import { Card, Checkbox, Field, Notice, SubmitButton, inputCls } from "./ui";

export default function JobForm({ job }: { job?: Job }) {
  const [state, action] = useActionState(saveJob, undefined);
  const j = job;
  return (
    <form action={action} className="flex flex-col gap-6">
      {j && <input type="hidden" name="slug" value={j.slug} />}
      <Card className="flex flex-col gap-5">
        <Field label="Job title *">
          <input name="title" required defaultValue={j?.title} className={inputCls} />
        </Field>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Department">
            <input name="dept" defaultValue={j?.dept} placeholder="Engineering" className={inputCls} />
          </Field>
          <Field label="Type">
            <input name="type" defaultValue={j?.type} placeholder="Full-time" className={inputCls} />
          </Field>
          <Field label="Location">
            <input name="location" defaultValue={j?.location} placeholder="Remote" className={inputCls} />
          </Field>
          <Field label="Salary range">
            <input name="salary" defaultValue={j?.salary} placeholder="$80K - $120K" className={inputCls} />
          </Field>
        </div>
        <Field label="One-line summary" hint="Shown in the job list.">
          <textarea name="summary" rows={2} defaultValue={j?.summary} className={inputCls} />
        </Field>
        <Field label="About the role *">
          <textarea name="description" required rows={5} defaultValue={j?.description} className={inputCls} />
        </Field>
        <Field label="Requirements" hint="One per line.">
          <textarea name="requirements" rows={6} defaultValue={j?.requirements.join("\n")} className={inputCls} />
        </Field>
      </Card>
      <Card className="flex flex-col gap-4">
        <Checkbox name="published" label="Open for applications (visible on the Careers page)" defaultChecked={j ? j.published !== false : true} />
        {state?.error && <Notice>{state.error}</Notice>}
        <div className="flex flex-wrap items-center gap-3">
          <SubmitButton>{j ? "Save changes" : "Create job"}</SubmitButton>
          <Link href="/admin/jobs" className="text-sm font-bold text-[#62748e] hover:text-brand">
            Cancel
          </Link>
        </div>
      </Card>
    </form>
  );
}
