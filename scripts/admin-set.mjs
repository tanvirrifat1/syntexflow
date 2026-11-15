// Create or reset an admin account directly in MongoDB.
//   npm run admin:set                      -> uses ADMIN_EMAIL / ADMIN_PASSWORD from .env.local
//   npm run admin:set -- me@x.com secret   -> explicit email and password
import { randomBytes, scryptSync } from "node:crypto";
import { MongoClient } from "mongodb";

const [argEmail, argPass] = process.argv.slice(2);
const email = (argEmail ?? process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
const password = argPass ?? process.env.ADMIN_PASSWORD ?? "";
if (!process.env.DATABASE_URL || !email || password.length < 8) {
  console.error("Need DATABASE_URL plus an email and a password of 8+ characters.");
  process.exit(1);
}

const salt = randomBytes(16);
const passwordHash = `scrypt$${salt.toString("hex")}$${scryptSync(password, salt, 64).toString("hex")}`;

const client = await new MongoClient(process.env.DATABASE_URL).connect();
try {
  const res = await client
    .db()
    .collection("sf_admins")
    .updateOne({ email }, { $set: { passwordHash, role: "admin" }, $setOnInsert: { email, createdAt: new Date() } }, { upsert: true });
  console.log(res.upsertedCount ? `Created admin ${email}` : `Updated password for ${email}`);
} finally {
  await client.close();
}
