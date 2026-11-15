import "server-only";
import { MongoClient, type Db } from "mongodb";

/**
 * One shared MongoDB connection per server process (cached on globalThis so dev hot-reloads don't open a new
 * connection every time). Configure with DATABASE_URL in .env.local.
 */
const g = globalThis as unknown as { __sfMongo?: Promise<MongoClient> };

export async function db(): Promise<Db> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. Add your MongoDB connection string to .env.local.");
  g.__sfMongo ??= new MongoClient(url, { serverSelectionTimeoutMS: 10_000 }).connect().catch((e) => {
    g.__sfMongo = undefined; // allow a retry on the next request
    throw e;
  });
  return (await g.__sfMongo).db(); // database name comes from the connection string
}
