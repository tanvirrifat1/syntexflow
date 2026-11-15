import "server-only";
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { ObjectId, type Document } from "mongodb";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db";

const COOKIE = "sf_admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours

const secret = () => process.env.SESSION_SECRET ?? "";
export const authConfigured = () => Boolean(process.env.DATABASE_URL && secret().length >= 32);

const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("hex");
const safeEqual = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

// --- admin accounts live in the `admins` collection; passwords are stored as salted scrypt hashes -------------
export function hashPassword(password: string) {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString("hex")}$${scryptSync(password, salt, 64).toString("hex")}`;
}
function verifyPassword(password: string, stored: string) {
  const [alg, salt, hash] = stored.split("$");
  if (alg !== "scrypt" || !salt || !hash) return false;
  return safeEqual(scryptSync(password, Buffer.from(salt, "hex"), 64), Buffer.from(hash, "hex"));
}
const admins = async () => (await db()).collection<Document>("sf_admins");

/**
 * First run: if no admin exists yet, create one from ADMIN_EMAIL / ADMIN_PASSWORD (.env.local). After that the
 * database is the source of truth - changing the env values later does not touch the stored account
 * (use `npm run admin:set` to reset an admin's password).
 */
let ensured: Promise<void> | undefined;
function ensureAdmin() {
  ensured ??= (async () => {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    if (!email || !password) return;
    const col = await admins();
    if ((await col.estimatedDocumentCount()) > 0) return;
    await col.updateOne(
      { email },
      { $setOnInsert: { email, passwordHash: hashPassword(password), role: "admin", createdAt: new Date() } },
      { upsert: true },
    );
  })().catch((e) => {
    ensured = undefined;
    throw e;
  });
  return ensured;
}

// --- login throttling (per IP, in memory): 5 failures => 15 minute lockout -------------------------------------
const attempts = new Map<string, { n: number; until: number }>();
async function clientKey() {
  const h = await headers();
  return (h.get("x-forwarded-for") ?? h.get("x-real-ip") ?? "local").split(",")[0].trim();
}

export async function checkCredentials(email: string, password: string) {
  if (!authConfigured()) return { ok: false as const, error: "Admin login is not configured. Set DATABASE_URL and SESSION_SECRET (32+ chars) in .env.local." };

  const key = await clientKey();
  const rec = attempts.get(key);
  if (rec && rec.until > Date.now()) return { ok: false as const, error: "Too many attempts. Try again in a few minutes." };

  await ensureAdmin();
  const admin = await (await admins()).findOne({ email: email.trim().toLowerCase() });
  // always run a hash comparison so response time doesn't reveal whether the email exists
  const ok = verifyPassword(password, admin?.passwordHash ?? hashPassword("x"));
  if (admin && ok) {
    attempts.delete(key);
    return { ok: true as const, id: String(admin._id) };
  }
  const n = (rec?.n ?? 0) + 1;
  attempts.set(key, { n, until: n >= 5 ? Date.now() + 15 * 60_000 : 0 });
  return { ok: false as const, error: "Invalid email or password." };
}

export async function createSession(adminId: string) {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const payload = `v2.${adminId}.${exp}`;
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  if (!authConfigured()) return false;
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return false;
  const [v, id, exp, sig] = raw.split(".");
  if (v !== "v2" || !id || !exp || !sig) return false;
  if (!safeEqual(Buffer.from(sig), Buffer.from(sign(`${v}.${id}.${exp}`)))) return false;
  if (!(Number(exp) > Date.now() / 1000)) return false;
  // the account must still exist, so deleting an admin in the database ends their session
  if (!ObjectId.isValid(id)) return false;
  return (await (await admins()).countDocuments({ _id: new ObjectId(id) }, { limit: 1 })) === 1;
}

/** Call at the top of every admin page AND every admin Server Action: layouts do not re-run on navigation. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
