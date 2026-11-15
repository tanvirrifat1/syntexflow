"use client";

import { useActionState } from "react";
import { login } from "../actions";
import { Field, Notice, SubmitButton, inputCls } from "../_components/ui";

export default function LoginForm({ configured }: { configured: boolean }) {
  const [state, action] = useActionState(login, undefined);
  return (
    <form action={action} className="flex flex-col gap-4 pt-6">
      {!configured && (
        <Notice>Login is not configured yet. Set ADMIN_EMAIL, ADMIN_PASSWORD and SESSION_SECRET in .env.local, then restart.</Notice>
      )}
      <Field label="Email">
        <input name="email" type="email" required autoComplete="username" autoFocus defaultValue={state?.email} className={inputCls} />
      </Field>
      <Field label="Password">
        <input name="password" type="password" required autoComplete="current-password" className={inputCls} />
      </Field>
      {state?.error && <Notice>{state.error}</Notice>}
      <SubmitButton pending="Signing in...">Sign in</SubmitButton>
    </form>
  );
}
