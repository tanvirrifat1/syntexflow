"use server";

import { applicationsStore, inquiriesStore, jobsStore, subscribersStore } from "../lib/store";

type Result = { ok: true } | { ok: false; error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

// Public form handlers. They only append to the dashboard inbox; they never read it back.
// `website` is a honeypot field: real visitors leave it empty, bots fill it in.

export async function submitInquiry(input: {
  name: string;
  email: string;
  company: string;
  budget: string;
  services: string[];
  message: string;
  website?: string;
}): Promise<Result> {
  if (input.website) return { ok: true };
  const name = clean(input.name, 120);
  const email = clean(input.email, 160);
  const message = clean(input.message, 5000);
  if (!name || !EMAIL.test(email) || !message) return { ok: false, error: "Please fill in your name, a valid email and a message." };
  await inquiriesStore.add({
    name,
    email,
    company: clean(input.company, 160),
    budget: clean(input.budget, 40),
    services: (input.services ?? []).slice(0, 10).map((s) => clean(s, 60)),
    message,
  });
  return { ok: true };
}

export async function submitApplication(input: {
  jobSlug: string;
  name: string;
  email: string;
  url: string;
  message: string;
  website?: string;
}): Promise<Result> {
  if (input.website) return { ok: true };
  const job = await jobsStore.get(clean(input.jobSlug, 120));
  const name = clean(input.name, 120);
  const email = clean(input.email, 160);
  const url = clean(input.url, 300);
  if (!job || job.published === false) return { ok: false, error: "This position is no longer open." };
  if (!name || !EMAIL.test(email) || !/^https?:\/\//i.test(url))
    return { ok: false, error: "Please enter your name, a valid email and a link starting with http(s)://" };
  await applicationsStore.add({
    jobSlug: job.slug,
    jobTitle: job.title,
    name,
    email,
    url,
    message: clean(input.message, 5000),
  });
  return { ok: true };
}

export async function subscribe(input: { email: string; website?: string }): Promise<Result> {
  if (input.website) return { ok: true };
  const email = clean(input.email, 160);
  if (!EMAIL.test(email)) return { ok: false, error: "Enter a valid email address." };
  await subscribersStore.add(email);
  return { ok: true };
}
