"use client";

import { useState, type FormEvent } from "react";
import { subscribe } from "../actions/public";

export default function FooterNewsletter() {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setState("busy");
    setError("");
    const res = await subscribe({ email: String(fd.get("email") ?? ""), website: String(fd.get("website") ?? "") });
    if (res.ok) {
      setState("done");
      form.reset();
    } else {
      setState("idle");
      setError(res.error);
    }
  }

  if (state === "done") {
    return (
      <p role="status" className="pt-5 text-sm font-semibold text-[#38bdf8]">
        Thanks for subscribing!
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="pt-5">
      <div className="flex items-center gap-2.5">
        <label htmlFor="newsletter-email" className="sr-only">
          Your email
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Your email"
          className="h-11 min-w-0 flex-1 rounded-lg border-[0.8px] border-[rgba(49,65,88,0.8)] bg-[#0b1528] px-4 text-sm text-white placeholder:text-[#90a1b9] focus:border-brand focus:outline-none"
        />
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button
          type="submit"
          disabled={state === "busy"}
          className="min-h-11 rounded-lg bg-white px-6 text-xs font-bold uppercase leading-4 tracking-[0.6px] text-[#020618] shadow-[0_1px_1.5px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#e2e8f0] disabled:cursor-wait disabled:opacity-70"
        >
          {state === "busy" ? "..." : "Subscribe"}
        </button>
      </div>
      {error && (
        <p role="alert" className="pt-2 text-xs font-semibold text-red-400">
          {error}
        </p>
      )}
    </form>
  );
}
