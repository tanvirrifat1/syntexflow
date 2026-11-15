"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import type { Job } from "../data/jobs";
import { blogFilters, type Post } from "../data/posts";
import { filters as projectFilters, type Filter, type Project } from "../data/projects";
import type { Settings } from "../data/settings";
import type { Member } from "../data/team";
import { checkCredentials, createSession, destroySession, requireAdmin } from "../lib/auth";
import { parseBody } from "../lib/blocks";
import {
  applicationsStore,
  inquiriesStore,
  jobsStore,
  postsStore,
  projectsStore,
  saveSettings,
  subscribersStore,
  teamStore,
} from "../lib/store";
import { deleteImage, saveImage } from "../lib/uploads";
import { lines, slugify } from "../lib/util";

export type FormState = { error?: string; email?: string } | undefined;

const str = (fd: FormData, k: string, max = 4000) => String(fd.get(k) ?? "").trim().slice(0, max);
const flag = (fd: FormData, k: string) => fd.get(k) === "on";
const DEFAULT_FALLBACK = "from-[#0b1e3f] via-[#0a1a33] to-[#050b18]";

// ---------------------------------------------------------------------------------------------------------------
// auth
// ---------------------------------------------------------------------------------------------------------------
export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = str(fd, "email", 200);
  const res = await checkCredentials(email, String(fd.get("password") ?? ""));
  if (!res.ok) return { error: res.error, email }; // keep the email so only the password has to be retyped
  await createSession(res.id);
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/");
}

// ---------------------------------------------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------------------------------------------
/** Handles the shared image field group. Returns the new image URL (or undefined to clear) or an error. */
async function resolveImage(fd: FormData, existing?: string): Promise<{ img: string | undefined } | { error: string }> {
  const file = fd.get("image");
  if (file instanceof File && file.size > 0) {
    const saved = await saveImage(file);
    if ("error" in saved) return saved;
    await deleteImage(existing);
    return { img: saved.url };
  }
  if (flag(fd, "removeImage")) {
    await deleteImage(existing);
    return { img: undefined };
  }
  return { img: existing };
}

async function uniqueSlug(base: string, exists: (s: string) => Promise<unknown>) {
  const root = slugify(base) || "item";
  let slug = root;
  for (let i = 2; await exists(slug); i++) slug = `${root}-${i}`;
  return slug;
}

// ---------------------------------------------------------------------------------------------------------------
// projects
// ---------------------------------------------------------------------------------------------------------------
export async function saveProject(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const editing = str(fd, "slug", 120);
  const existing = editing ? await projectsStore.get(editing) : undefined;
  if (editing && !existing) return { error: "That project no longer exists." };

  const title = str(fd, "title", 160);
  const client = str(fd, "client", 120);
  const desc = str(fd, "desc", 600);
  if (!title || !client || !desc) return { error: "Title, client and short description are required." };

  const image = await resolveImage(fd, existing?.img);
  if ("error" in image) return image;

  const cats = fd
    .getAll("cats")
    .map(String)
    .filter((c): c is Filter => projectFilters.includes(c as Filter) && c !== "All");

  const results = lines(str(fd, "results", 1500))
    .map((l) => {
      const [value, ...rest] = l.split("|");
      return { value: value.trim(), label: rest.join("|").trim() };
    })
    .filter((r) => r.value && r.label)
    .slice(0, 8);

  const quoteText = str(fd, "quoteText", 600);
  const project: Project = {
    slug: existing?.slug ?? (await uniqueSlug(title, (s) => projectsStore.get(s))),
    title,
    client,
    year: str(fd, "year", 12) || String(new Date().getFullYear()),
    tag: str(fd, "tag", 40) || "Project",
    cats: cats.length ? cats : ["Web Development"],
    desc,
    tech: str(fd, "tech", 400).split(",").map((t) => t.trim()).filter(Boolean).slice(0, 14),
    statA: str(fd, "statA", 60),
    statB: str(fd, "statB", 60),
    img: image.img,
    alt: title,
    fallback: existing?.fallback ?? DEFAULT_FALLBACK,
    industry: str(fd, "industry", 80),
    duration: str(fd, "duration", 60),
    team: str(fd, "team", 80),
    overview: str(fd, "overview"),
    challenge: str(fd, "challenge"),
    solution: lines(str(fd, "solution", 3000)).slice(0, 10),
    results,
    quote: quoteText
      ? { text: quoteText, name: str(fd, "quoteName", 80), role: str(fd, "quoteRole", 120) }
      : undefined,
    published: flag(fd, "published"),
  };
  await projectsStore.save(project);
  updateTag("projects");
  redirect("/admin/projects");
}

export async function deleteProject(fd: FormData) {
  await requireAdmin();
  const slug = str(fd, "slug", 120);
  const p = await projectsStore.get(slug);
  if (p) {
    await projectsStore.remove(slug);
    await deleteImage(p.img);
    updateTag("projects");
  }
  redirect("/admin/projects");
}

// ---------------------------------------------------------------------------------------------------------------
// blog posts
// ---------------------------------------------------------------------------------------------------------------
export async function savePost(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const editing = str(fd, "slug", 120);
  const existing = editing ? await postsStore.get(editing) : undefined;
  if (editing && !existing) return { error: "That post no longer exists." };

  const title = str(fd, "title", 200);
  const excerpt = str(fd, "excerpt", 500);
  const body = parseBody(str(fd, "body", 60_000));
  if (!title || !excerpt || !body.length) return { error: "Title, summary and article body are required." };

  const image = await resolveImage(fd, existing?.img);
  if ("error" in image) return image;

  const cat = str(fd, "cat", 40);
  const category = blogFilters.find((f) => f === cat && f !== "All") as Post["cat"] | undefined;
  if (!category) return { error: "Choose a category." };

  const post: Post = {
    slug: existing?.slug ?? (await uniqueSlug(title, (s) => postsStore.get(s))),
    title,
    excerpt,
    tag: str(fd, "tag", 40) || category,
    cat: category,
    date:
      str(fd, "date", 40) ||
      new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
    read: str(fd, "read", 20) || `${Math.max(1, Math.round(body.map((b) => ("text" in b ? b.text : b.items.join(" "))).join(" ").split(/\s+/).length / 200))} min read`,
    author: str(fd, "author", 80) || "SyntexFlow Team",
    authorRole: str(fd, "authorRole", 100),
    img: image.img,
    alt: title,
    fallback: existing?.fallback ?? DEFAULT_FALLBACK,
    body,
    published: flag(fd, "published"),
  };
  await postsStore.save(post);
  updateTag("posts");
  redirect("/admin/posts");
}

export async function deletePost(fd: FormData) {
  await requireAdmin();
  const slug = str(fd, "slug", 120);
  const p = await postsStore.get(slug);
  if (p) {
    await postsStore.remove(slug);
    await deleteImage(p.img);
    updateTag("posts");
  }
  redirect("/admin/posts");
}

// ---------------------------------------------------------------------------------------------------------------
// jobs
// ---------------------------------------------------------------------------------------------------------------
export async function saveJob(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const editing = str(fd, "slug", 120);
  const existing = editing ? await jobsStore.get(editing) : undefined;
  if (editing && !existing) return { error: "That job no longer exists." };

  const title = str(fd, "title", 160);
  const description = str(fd, "description");
  if (!title || !description) return { error: "Title and description are required." };

  const job: Job = {
    slug: existing?.slug ?? (await uniqueSlug(title, (s) => jobsStore.get(s))),
    title,
    dept: str(fd, "dept", 50) || "Engineering",
    type: str(fd, "type", 30) || "Full-time",
    location: str(fd, "location", 60) || "Remote",
    salary: str(fd, "salary", 60),
    summary: str(fd, "summary", 300),
    description,
    requirements: lines(str(fd, "requirements", 3000)).slice(0, 12),
    published: flag(fd, "published"),
  };
  await jobsStore.save(job);
  updateTag("jobs");
  redirect("/admin/jobs");
}

export async function deleteJob(fd: FormData) {
  await requireAdmin();
  await jobsStore.remove(str(fd, "slug", 120));
  updateTag("jobs");
  redirect("/admin/jobs");
}

// ---------------------------------------------------------------------------------------------------------------
// team members (About page)
// ---------------------------------------------------------------------------------------------------------------
export async function saveMember(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const editing = str(fd, "slug", 120);
  const existing = editing ? await teamStore.get(editing) : undefined;
  if (editing && !existing) return { error: "That team member no longer exists." };

  const name = str(fd, "name", 80);
  const role = str(fd, "role", 100);
  if (!name || !role) return { error: "Name and role are required." };

  const image = await resolveImage(fd, existing?.img);
  if ("error" in image) return image;

  const n = Number(str(fd, "order", 6));
  const order = Number.isFinite(n) && n > 0 ? Math.min(n, 9999) : ((await teamStore.list()).length + 1);

  const member: Member = {
    slug: existing?.slug ?? (await uniqueSlug(name, (s) => teamStore.get(s))),
    name,
    role,
    bio: str(fd, "bio", 400),
    skills: str(fd, "skills", 300).split(",").map((t) => t.trim()).filter(Boolean).slice(0, 8),
    img: image.img,
    order,
    published: flag(fd, "published"),
  };
  await teamStore.save(member, order);
  updateTag("team");
  redirect("/admin/team");
}

export async function deleteMember(fd: FormData) {
  await requireAdmin();
  const slug = str(fd, "slug", 120);
  const m = await teamStore.get(slug);
  if (m) {
    await teamStore.remove(slug);
    await deleteImage(m.img);
    updateTag("team");
  }
  redirect("/admin/team");
}

// ---------------------------------------------------------------------------------------------------------------
// site settings
// ---------------------------------------------------------------------------------------------------------------
export async function saveSettingsAction(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const url = (k: string) => {
    const v = str(fd, k, 300);
    return !v || /^https?:\/\//i.test(v) ? v : null;
  };
  const email = str(fd, "email", 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Enter a valid contact email." };

  const links = { mapsUrl: url("mapsUrl"), facebook: url("facebook"), github: url("github"), linkedin: url("linkedin"), twitter: url("twitter") };
  if (Object.values(links).some((v) => v === null)) return { error: "Links must start with http:// or https://" };

  const settings: Settings = {
    email,
    phone: str(fd, "phone", 40),
    address: str(fd, "address", 200),
    hiring: flag(fd, "hiring"),
    ...(links as Record<keyof typeof links, string>),
  };
  await saveSettings(settings);
  updateTag("settings");
  redirect("/admin/settings?saved=1");
}

// ---------------------------------------------------------------------------------------------------------------
// inbox
// ---------------------------------------------------------------------------------------------------------------
type Kind = "inquiry" | "application" | "subscriber";
const SECTION: Record<Kind, string> = {
  inquiry: "/admin/contacts",
  application: "/admin/applications",
  subscriber: "/admin/subscribers",
};
const kindOf = (fd: FormData): Kind => {
  const k = str(fd, "kind", 20);
  return k === "application" || k === "subscriber" ? k : "inquiry";
};

export async function setRead(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id", 80);
  const read = str(fd, "read", 5) === "true";
  const kind = kindOf(fd);
  if (kind === "inquiry") await inquiriesStore.setRead(id, read);
  else if (kind === "application") await applicationsStore.setRead(id, read);
  redirect(SECTION[kind]);
}

export async function markAllRead(fd: FormData) {
  await requireAdmin();
  const kind = kindOf(fd);
  if (kind === "inquiry") await inquiriesStore.markAllRead();
  else if (kind === "application") await applicationsStore.markAllRead();
  redirect(SECTION[kind]);
}

export async function deleteInbox(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id", 80);
  const kind = kindOf(fd);
  if (kind === "inquiry") await inquiriesStore.remove(id);
  else if (kind === "application") await applicationsStore.remove(id);
  else await subscribersStore.remove(id);
  redirect(SECTION[kind]);
}
