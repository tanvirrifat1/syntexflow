import "server-only";
import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { jobs as seedJobs, type Job } from "../data/jobs";
import { posts as seedPosts, type Post } from "../data/posts";
import { projects as seedProjects, type Project } from "../data/projects";
import { defaultSettings, type Settings } from "../data/settings";

/**
 * File-backed content store (JSON files in ./.data). Fine for a single-server deployment (VPS / Docker with a
 * volume). On serverless hosts with a read-only or ephemeral disk, swap this module for a real database -
 * everything else talks to the functions exported here.
 */
export const DATA_DIR = path.join(process.cwd(), ".data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

export type Inquiry = {
  id: string;
  createdAt: string;
  read: boolean;
  name: string;
  email: string;
  company: string;
  budget: string;
  services: string[];
  message: string;
};
export type Application = {
  id: string;
  createdAt: string;
  read: boolean;
  jobSlug: string;
  jobTitle: string;
  name: string;
  email: string;
  url: string;
  message: string;
};
export type Subscriber = { id: string; createdAt: string; email: string };

const file = (name: string) => path.join(DATA_DIR, `${name}.json`);

async function readJson<T>(name: string, seed: () => T): Promise<T> {
  try {
    return JSON.parse(await fs.readFile(file(name), "utf8")) as T;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return seed();
    throw e;
  }
}

// Serialise read-modify-write cycles so concurrent submissions can't overwrite each other.
let chain: Promise<unknown> = Promise.resolve();
function mutate<T, R>(name: string, seed: () => T, fn: (data: T) => R | Promise<R>): Promise<R> {
  const run = chain.then(async () => {
    const data = await readJson(name, seed);
    const result = await fn(data);
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmp = `${file(name)}.${randomUUID()}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
    await fs.rename(tmp, file(name));
    return result;
  });
  chain = run.catch(() => undefined);
  return run;
}

function keyed<T extends { slug: string }>(name: string, seed: () => T[]) {
  return {
    list: () => readJson<T[]>(name, seed),
    async get(slug: string) {
      return (await readJson<T[]>(name, seed)).find((x) => x.slug === slug);
    },
    /** Insert (new) or replace (existing slug). New items go to the top. */
    save: (item: T) =>
      mutate(name, seed, (all: T[]) => {
        const i = all.findIndex((x) => x.slug === item.slug);
        if (i >= 0) all[i] = item;
        else all.unshift(item);
      }),
    remove: (slug: string) =>
      mutate(name, seed, (all: T[]) => {
        const i = all.findIndex((x) => x.slug === slug);
        if (i >= 0) all.splice(i, 1);
      }),
  };
}

export const projectsStore = keyed<Project>("projects", () => seedProjects);
export const postsStore = keyed<Post>("posts", () => seedPosts);
export const jobsStore = keyed<Job>("jobs", () => seedJobs);

export async function getSettings(): Promise<Settings> {
  return { ...defaultSettings, ...(await readJson<Partial<Settings>>("settings", () => ({}))) };
}
export function saveSettings(s: Settings) {
  return mutate<Settings, void>("settings", () => ({ ...defaultSettings }), (data) => {
    Object.assign(data, s);
  });
}

function inbox<T extends { id: string; createdAt: string; read?: boolean }>(name: string) {
  return {
    list: async () =>
      (await readJson<T[]>(name, () => [])).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    add: (item: Omit<T, "id" | "createdAt" | "read">) =>
      mutate<T[], void>(name, () => [], (all) => {
        all.unshift({ ...item, id: randomUUID(), createdAt: new Date().toISOString(), read: false } as unknown as T);
        if (all.length > 2000) all.length = 2000;
      }),
    setRead: (id: string, read: boolean) =>
      mutate<T[], void>(name, () => [], (all) => {
        const x = all.find((i) => i.id === id);
        if (x) x.read = read;
      }),
    remove: (id: string) =>
      mutate<T[], void>(name, () => [], (all) => {
        const i = all.findIndex((x) => x.id === id);
        if (i >= 0) all.splice(i, 1);
      }),
  };
}

export const inquiriesStore = inbox<Inquiry>("inquiries");
export const applicationsStore = inbox<Application>("applications");

export const subscribersStore = {
  list: () => readJson<Subscriber[]>("subscribers", () => []),
  add: (email: string) =>
    mutate<Subscriber[], boolean>("subscribers", () => [], (all) => {
      if (all.some((s) => s.email.toLowerCase() === email.toLowerCase())) return false;
      all.unshift({ id: randomUUID(), createdAt: new Date().toISOString(), email });
      return true;
    }),
  remove: (id: string) =>
    mutate<Subscriber[], void>("subscribers", () => [], (all) => {
      const i = all.findIndex((x) => x.id === id);
      if (i >= 0) all.splice(i, 1);
    }),
};
