"use client";

import Image from "next/image";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { useState, type ReactNode } from "react";

export const inputCls =
  "w-full rounded-lg border-[0.8px] border-[#cbd5e1] bg-white px-3 py-2.5 text-sm text-[#0f172b] placeholder:text-[#90a1b9] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15";

export function PageHeader({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 pb-6">
      <div>
        <h1 className="font-outfit text-2xl font-bold leading-8 text-[#0f172b]">{title}</h1>
        {sub && <p className="pt-1 text-sm text-[#62748e]">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] md:p-6 ${className}`}>
      {children}
    </div>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-bold text-[#314158]">{label}</span>
      {children}
      {hint && <span className="text-[11px] leading-4 text-[#62748e]">{hint}</span>}
    </label>
  );
}

export function Notice({ children, tone = "error" }: { children: ReactNode; tone?: "error" | "ok" }) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-lg border-[0.8px] px-4 py-3 text-sm ${
        tone === "error" ? "border-red-300 bg-red-50 text-red-700" : "border-[#bedbff] bg-[#eff6ff] text-[#1d293d]"
      }`}
    >
      {children}
    </p>
  );
}

export function SubmitButton({ children, pending: label = "Saving..." }: { children: ReactNode; pending?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 items-center justify-center rounded-xl bg-brand px-6 text-sm font-bold text-white shadow-[0_4px_3px_rgba(0,0,0,0.1),0_2px_2px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#0052cc] disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? label : children}
    </button>
  );
}

export function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-10 items-center rounded-xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-[#0052cc]"
    >
      {children}
    </Link>
  );
}

/** A submit button for destructive actions that asks for confirmation first. */
export function DeleteButton({ label = "Delete", confirm }: { label?: string; confirm: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => {
        if (!window.confirm(confirm)) e.preventDefault();
      }}
      className="rounded-lg border-[0.8px] border-red-300 px-3 py-1.5 text-xs font-bold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
    >
      {pending ? "Deleting..." : label}
    </button>
  );
}

export function Checkbox({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center gap-2.5 text-sm text-[#314158]">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-4 accent-[#0066ff]" />
      {label}
    </label>
  );
}

/** Image picker with live preview. Posts `image` (file), plus `removeImage` when the current image is cleared. */
export function ImageField({ current, label = "Cover image" }: { current?: string; label?: string }) {
  const [preview, setPreview] = useState<string | undefined>(current);
  const [removed, setRemoved] = useState(false);
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-bold text-[#314158]">{label}</span>
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative size-24 shrink-0 overflow-hidden rounded-xl border-[0.8px] border-[#e2e8f0] bg-[#f1f5f9]">
          {preview && !removed && (
            <Image src={preview} alt="" fill sizes="96px" unoptimized className="object-cover" />
          )}
        </div>
        <div className="flex flex-col gap-2">
          <input
            type="file"
            name="image"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                setPreview(URL.createObjectURL(f));
                setRemoved(false);
              }
            }}
            className="text-xs text-[#45556c] file:mr-3 file:rounded-lg file:border-0 file:bg-brand file:px-4 file:py-2 file:text-xs file:font-bold file:text-white"
          />
          <span className="text-[11px] text-[#62748e]">JPG, PNG, WebP or GIF, up to 5MB.</span>
          {current && (
            <label className="flex items-center gap-2 text-xs text-[#314158]">
              <input
                type="checkbox"
                name="removeImage"
                checked={removed}
                onChange={(e) => setRemoved(e.target.checked)}
                className="size-4 accent-red-500"
              />
              Remove current image
            </label>
          )}
        </div>
      </div>
    </div>
  );
}
