"use client";

import { useActionState } from "react";
import type { Settings } from "../../data/settings";
import { saveSettingsAction } from "../actions";
import { Card, Checkbox, Field, Notice, SubmitButton, inputCls } from "./ui";

export default function SettingsForm({ settings, saved }: { settings: Settings; saved: boolean }) {
  const [state, action] = useActionState(saveSettingsAction, undefined);
  const s = settings;
  return (
    <form action={action} className="flex flex-col gap-6">
      <Card className="flex flex-col gap-5">
        <h2 className="font-outfit text-base font-bold text-[#0f172b]">Contact details</h2>
        <p className="-mt-3 text-xs text-[#62748e]">Shown in the footer and on the Contact page.</p>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Contact email *">
            <input name="email" type="email" required defaultValue={s.email} className={inputCls} />
          </Field>
          <Field label="Phone / WhatsApp">
            <input name="phone" defaultValue={s.phone} className={inputCls} />
          </Field>
          <Field label="Address">
            <input name="address" defaultValue={s.address} className={inputCls} />
          </Field>
          <Field label="Google Maps link">
            <input name="mapsUrl" type="url" defaultValue={s.mapsUrl} placeholder="https://" className={inputCls} />
          </Field>
        </div>
      </Card>

      <Card className="flex flex-col gap-5">
        <h2 className="font-outfit text-base font-bold text-[#0f172b]">Social links</h2>
        <p className="-mt-3 text-xs text-[#62748e]">Leave a field empty to hide that icon in the footer.</p>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Facebook">
            <input name="facebook" type="url" defaultValue={s.facebook} placeholder="https://" className={inputCls} />
          </Field>
          <Field label="GitHub">
            <input name="github" type="url" defaultValue={s.github} placeholder="https://" className={inputCls} />
          </Field>
          <Field label="LinkedIn">
            <input name="linkedin" type="url" defaultValue={s.linkedin} placeholder="https://" className={inputCls} />
          </Field>
          <Field label="Twitter / X">
            <input name="twitter" type="url" defaultValue={s.twitter} placeholder="https://" className={inputCls} />
          </Field>
        </div>
      </Card>

      <Card className="flex flex-col gap-4">
        <Checkbox name="hiring" label={'Show the "Hiring" badge next to Careers in the footer'} defaultChecked={s.hiring} />
        {saved && !state?.error && <Notice tone="ok">Settings saved.</Notice>}
        {state?.error && <Notice>{state.error}</Notice>}
        <div>
          <SubmitButton>Save settings</SubmitButton>
        </div>
      </Card>
    </form>
  );
}
