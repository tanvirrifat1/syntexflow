import "server-only";
import { randomUUID } from "node:crypto";
import type { Document } from "mongodb";
import { jobs as seedJobs, type Job } from "../data/jobs";
import { posts as seedPosts, type Post } from "../data/posts";
import { projects as seedProjects, type Project } from "../data/projects";
import { team as seedTeam, type Member } from "../data/team";
import { defaultSettings, type Settings } from "../data/settings";
import { db } from "./db";

/**
 * MongoDB-backed content store. Collections (all prefixed sf_ so they never clash with other apps in the same database): projects, posts, jobs, settings, inquiries, applications,
 * subscribers, meta. The first time projects/posts/jobs are read, the built-in sample content is inserted once
 * (tracked in `meta`), so deleting everything in the dashboard never brings the samples back.
 */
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

const col = async (name: string) => (await db()).collection<Document>(`sf_${name}`);
const clean = <T>(doc: Document | null): T | undefined => {
  if (!doc) return undefined;
  const { _id, _ord, ...rest } = doc;
  void _id;
  void _ord;
  return rest as T;
};

// ---------------------------------------------------------------------------------------------------------------
// content collections keyed by slug (projects / posts / jobs)
// ---------------------------------------------------------------------------------------------------------------
const seeding = new Map<string, Promise<void>>();
function ensureSeeded<T extends { slug: string }>(name: string, seed: T[]) {
  if (!seeding.has(name)) {
    const run = (async () => {
      const meta = await col("meta");
      // upsert is atomic: exactly one process/request wins the right to insert the samples
      const res = await meta.updateOne({ _id: `seeded:${name}` as never }, { $setOnInsert: { at: new Date() } }, { upsert: true });
      if (res.upsertedCount === 1 && seed.length) {
        await (await col(name)).insertMany(seed.map((s, i) => ({ ...s, _ord: i }) as Document), { ordered: false }).catch(() => {});
      }
    })().catch((e) => {
      seeding.delete(name);
      throw e;
    });
    seeding.set(name, run);
  }
  return seeding.get(name)!;
}

function keyed<T extends { slug: string }>(name: string, seed: T[]) {
  return {
    async list(): Promise<T[]> {
      await ensureSeeded(name, seed);
      const docs = await (await col(name)).find().sort({ _ord: 1 }).toArray();
      return docs.map((d) => clean<T>(d)!);
    },
    async get(slug: string): Promise<T | undefined> {
      await ensureSeeded(name, seed);
      return clean<T>(await (await col(name)).findOne({ slug }));
    },
    /** Insert (new) or replace (existing slug). New items go to the top unless an explicit `ord` is given. */
    async save(item: T, ord?: number) {
      await ensureSeeded(name, seed);
      await (await col(name)).updateOne(
        { slug: item.slug },
        ord === undefined
          ? { $set: { ...item }, $setOnInsert: { _ord: -Date.now() } }
          : { $set: { ...item, _ord: ord } },
        { upsert: true },
      );
    },
    async remove(slug: string) {
      await ensureSeeded(name, seed);
      await (await col(name)).deleteOne({ slug });
    },
  };
}

export const projectsStore = keyed<Project>("projects", seedProjects);
export const postsStore = keyed<Post>("posts", seedPosts);
export const jobsStore = keyed<Job>("jobs", seedJobs);
const teamBase = keyed<Member>("team", seedTeam);
/** Team members are always shown by their explicit position, not by insertion time. */
export const teamStore = { ...teamBase, list: async () => (await teamBase.list()).sort((a, b) => a.order - b.order) };

// ---------------------------------------------------------------------------------------------------------------
// settings (single document)
// ---------------------------------------------------------------------------------------------------------------
export async function getSettings(): Promise<Settings> {
  const doc = await (await col("settings")).findOne({ _id: "site" as never });
  const { _id, ...rest } = doc ?? {};
  void _id;
  return { ...defaultSettings, ...(rest as Partial<Settings>) };
}
export async function saveSettings(s: Settings) {
  await (await col("settings")).updateOne({ _id: "site" as never }, { $set: { ...s } }, { upsert: true });
}

// ---------------------------------------------------------------------------------------------------------------
// inbox collections
// ---------------------------------------------------------------------------------------------------------------
function inbox<T extends { id: string; createdAt: string; read?: boolean }>(name: string) {
  const fromDoc = (d: Document) => {
    const { _id, ...rest } = d;
    return { ...rest, id: _id as unknown as string } as unknown as T;
  };
  return {
    async list(): Promise<T[]> {
      return (await (await col(name)).find().sort({ createdAt: -1 }).limit(2000).toArray()).map(fromDoc);
    },
    async add(item: Omit<T, "id" | "createdAt" | "read">) {
      await (await col(name)).insertOne({
        ...item,
        _id: randomUUID() as never,
        createdAt: new Date().toISOString(),
        read: false,
      });
    },
    async setRead(id: string, read: boolean) {
      await (await col(name)).updateOne({ _id: id as never }, { $set: { read } });
    },
    async remove(id: string) {
      await (await col(name)).deleteOne({ _id: id as never });
    },
    async markAllRead() {
      await (await col(name)).updateMany({ read: false }, { $set: { read: true } });
    },
  };
}

export const inquiriesStore = inbox<Inquiry>("inquiries");
export const applicationsStore = inbox<Application>("applications");

export const subscribersStore = {
  async list(): Promise<Subscriber[]> {
    const docs = await (await col("subscribers")).find().sort({ createdAt: -1 }).toArray();
    return docs.map((d) => ({ id: d._id as unknown as string, createdAt: d.createdAt, email: d.email }));
  },
  /** Returns false when the address is already subscribed. */
  async add(email: string): Promise<boolean> {
    const res = await (await col("subscribers")).updateOne(
      { email: email.toLowerCase() },
      { $setOnInsert: { _id: randomUUID() as never, email: email.toLowerCase(), createdAt: new Date().toISOString() } },
      { upsert: true },
    );
    return res.upsertedCount === 1;
  },
  async remove(id: string) {
    await (await col("subscribers")).deleteOne({ _id: id as never });
  },
};
