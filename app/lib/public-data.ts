import "server-only";
import { cacheTag } from "next/cache";
import type { Job } from "../data/jobs";
import type { Post } from "../data/posts";
import type { Project } from "../data/projects";
import type { Settings } from "../data/settings";
import type { Member } from "../data/team";
import { getSettings as readSettings, jobsStore, postsStore, projectsStore, teamStore } from "./store";

// Cached readers used by the public site. Each is tagged so dashboard mutations can expire it with updateTag().
// Only published items are exposed here; drafts are visible solely in the dashboard.

const live = <T extends { published?: boolean }>(items: T[]) => items.filter((i) => i.published !== false);

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag("projects");
  return live(await projectsStore.list());
}

export async function getProject(slug: string): Promise<Project | undefined> {
  "use cache";
  cacheTag("projects");
  const p = await projectsStore.get(slug);
  return p && p.published !== false ? p : undefined;
}

export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheTag("posts");
  return live(await postsStore.list());
}

export async function getPost(slug: string): Promise<Post | undefined> {
  "use cache";
  cacheTag("posts");
  const p = await postsStore.get(slug);
  return p && p.published !== false ? p : undefined;
}

export async function getJobs(): Promise<Job[]> {
  "use cache";
  cacheTag("jobs");
  return live(await jobsStore.list());
}

export async function getTeam(): Promise<Member[]> {
  "use cache";
  cacheTag("team");
  return live(await teamStore.list());
}

export async function getSiteSettings(): Promise<Settings> {
  "use cache";
  cacheTag("settings");
  return readSettings();
}
