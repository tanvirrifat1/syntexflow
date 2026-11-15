"use client";

import Link from "next/link";
import { useActionState } from "react";
import { filters, type Project } from "../../data/projects";
import { saveProject } from "../actions";
import { Card, Checkbox, Field, ImageField, Notice, SubmitButton, inputCls } from "./ui";

export default function ProjectForm({ project }: { project?: Project }) {
  const [state, action] = useActionState(saveProject, undefined);
  const p = project;
  return (
    <form action={action} className="flex flex-col gap-6">
      {p && <input type="hidden" name="slug" value={p.slug} />}

      <Card className="flex flex-col gap-5">
        <h2 className="font-outfit text-base font-bold text-[#0f172b]">Basics</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Title *">
            <input name="title" required defaultValue={p?.title} className={inputCls} />
          </Field>
          <Field label="Client *">
            <input name="client" required defaultValue={p?.client} className={inputCls} />
          </Field>
          <Field label="Year">
            <input name="year" defaultValue={p?.year} placeholder="2025" className={inputCls} />
          </Field>
          <Field label="Label on the card" hint="Short tag shown on the image, e.g. Healthcare.">
            <input name="tag" defaultValue={p?.tag} className={inputCls} />
          </Field>
        </div>
        <Field label="Short description *" hint="Shown on the card and as the page intro.">
          <textarea name="desc" required rows={2} defaultValue={p?.desc} className={inputCls} />
        </Field>
        <fieldset>
          <legend className="pb-2 text-xs font-bold text-[#314158]">Filter categories</legend>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {filters
              .filter((f) => f !== "All")
              .map((f) => (
                <label key={f} className="flex items-center gap-2 text-sm text-[#314158]">
                  <input
                    type="checkbox"
                    name="cats"
                    value={f}
                    defaultChecked={p ? p.cats.includes(f) : f === "Web Development"}
                    className="size-4 accent-[#0066ff]"
                  />
                  {f}
                </label>
              ))}
          </div>
        </fieldset>
        <ImageField current={p?.img} />
      </Card>

      <Card className="flex flex-col gap-5">
        <h2 className="font-outfit text-base font-bold text-[#0f172b]">Card highlights &amp; facts</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Highlight 1" hint="e.g. 42% faster triage">
            <input name="statA" defaultValue={p?.statA} className={inputCls} />
          </Field>
          <Field label="Highlight 2" hint="e.g. 99.4% accuracy">
            <input name="statB" defaultValue={p?.statB} className={inputCls} />
          </Field>
          <Field label="Industry">
            <input name="industry" defaultValue={p?.industry} className={inputCls} />
          </Field>
          <Field label="Duration">
            <input name="duration" defaultValue={p?.duration} placeholder="14 weeks" className={inputCls} />
          </Field>
          <Field label="Team">
            <input name="team" defaultValue={p?.team} placeholder="5 engineers, 1 designer" className={inputCls} />
          </Field>
          <Field label="Tech stack" hint="Comma separated.">
            <input name="tech" defaultValue={p?.tech.join(", ")} placeholder="React, Next.js, PostgreSQL" className={inputCls} />
          </Field>
        </div>
      </Card>

      <Card className="flex flex-col gap-5">
        <h2 className="font-outfit text-base font-bold text-[#0f172b]">Case study</h2>
        <Field label="Overview">
          <textarea name="overview" rows={3} defaultValue={p?.overview} className={inputCls} />
        </Field>
        <Field label="The challenge">
          <textarea name="challenge" rows={3} defaultValue={p?.challenge} className={inputCls} />
        </Field>
        <Field label="Our solution" hint="One point per line.">
          <textarea name="solution" rows={4} defaultValue={p?.solution.join("\n")} className={inputCls} />
        </Field>
        <Field label="Results" hint="One per line as: value | label  (e.g. 42% | Faster triage)">
          <textarea
            name="results"
            rows={4}
            defaultValue={p?.results.map((r) => `${r.value} | ${r.label}`).join("\n")}
            className={inputCls}
          />
        </Field>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="md:col-span-3">
            <Field label="Client quote (optional)">
              <textarea name="quoteText" rows={2} defaultValue={p?.quote?.text} className={inputCls} />
            </Field>
          </div>
          <Field label="Quote author">
            <input name="quoteName" defaultValue={p?.quote?.name} className={inputCls} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Author role / company">
              <input name="quoteRole" defaultValue={p?.quote?.role} className={inputCls} />
            </Field>
          </div>
        </div>
      </Card>

      <Card className="flex flex-col gap-4">
        <Checkbox name="published" label="Published (visible on the website)" defaultChecked={p ? p.published !== false : true} />
        {state?.error && <Notice>{state.error}</Notice>}
        <div className="flex flex-wrap items-center gap-3">
          <SubmitButton>{p ? "Save changes" : "Create project"}</SubmitButton>
          <Link href="/admin/projects" className="text-sm font-bold text-[#62748e] hover:text-brand">
            Cancel
          </Link>
        </div>
      </Card>
    </form>
  );
}
