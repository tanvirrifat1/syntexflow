import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "sf_admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours

const secret = () => process.env.SESSION_SECRET ?? "";
export const authConfigured = () =>
  Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && secret().length >= 32);

const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("hex");
const digest = (v: string) => createHash("sha256").update(v).digest();
const safeEqual = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

// --- login throttling (per IP, in memory): 5 failures => 15 minute lockout -------------------------------------
const attempts = new Map<string, { n: number; until: number }>();
async function clientKey() {
  const h = await headers();
  return (h.get("x-forwarded-for") ?? h.get("x-real-ip") ?? "local").split(",")[0].trim();
}

export async function checkCredentials(email: string, password: string) {
  if (!authConfigured()) return { ok: false as const, error: "Admin login is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD and SESSION_SECRET (32+ chars) in .env.local." };

  const key = await clientKey();
  const rec = attempts.get(key);
  if (rec && rec.until > Date.now()) return { ok: false as const, error: "Too many attempts. Try again in a few minutes." };

  const okEmail = safeEqual(digest(email.trim().toLowerCase()), digest(process.env.ADMIN_EMAIL!.trim().toLowerCase()));
  const okPass = safeEqual(digest(password), digest(process.env.ADMIN_PASSWORD!));
  if (okEmail && okPass) {
    attempts.delete(key);
    return { ok: true as const };
  }
  const n = (rec?.n ?? 0) + 1;
  attempts.set(key, { n, until: n >= 5 ? Date.now() + 15 * 60_000 : 0 });
  return { ok: false as const, error: "Invalid email or password." };
}

export async function createSession() {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const payload = `v1.${exp}`;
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
  const [v, exp, sig] = raw.split(".");
  if (v !== "v1" || !exp || !sig) return false;
  if (!safeEqual(Buffer.from(sig), Buffer.from(sign(`${v}.${exp}`)))) return false;
  return Number(exp) > Date.now() / 1000;
}

/** Call at the top of every admin page AND every admin Server Action: layouts do not re-run on navigation. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
