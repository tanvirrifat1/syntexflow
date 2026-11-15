import "server-only";
import { randomUUID } from "node:crypto";
import { Binary, type Document } from "mongodb";
import { db } from "./db";

const MAX_BYTES = 5 * 1024 * 1024;

// Detect the real type from the file's first bytes - never trust the client-supplied name or MIME type.
function sniff(b: Buffer): "jpg" | "png" | "webp" | "gif" | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (b.subarray(0, 4).toString("ascii") === "RIFF" && b.subarray(8, 12).toString("ascii") === "WEBP") return "webp";
  if (b.subarray(0, 4).toString("ascii") === "GIF8") return "gif";
  return null;
}

export const SAFE_NAME = /^[a-f0-9-]{36}\.(jpg|png|webp|gif)$/;
const files = async () => (await db()).collection<Document>("sf_uploads");

/** Images live in the `uploads` collection (5MB max each) and are served by /uploads/[name]. */
export async function saveImage(file: File): Promise<{ url: string } | { error: string }> {
  if (file.size > MAX_BYTES) return { error: "Image is larger than 5MB." };
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = sniff(buf);
  if (!ext) return { error: "Only JPG, PNG, WebP or GIF images are allowed." };
  const name = `${randomUUID()}.${ext}`;
  await (await files()).insertOne({ _id: name as never, ext, data: new Binary(buf), createdAt: new Date() });
  return { url: `/uploads/${name}` };
}

export async function readImage(name: string): Promise<{ ext: string; data: Buffer } | null> {
  if (!SAFE_NAME.test(name)) return null;
  const doc = await (await files()).findOne({ _id: name as never });
  return doc ? { ext: doc.ext as string, data: Buffer.from((doc.data as Binary).buffer) } : null;
}

/** Delete a previously uploaded image. Ignores anything that isn't one of our own upload URLs. */
export async function deleteImage(url?: string) {
  const name = url?.startsWith("/uploads/") ? url.slice("/uploads/".length) : "";
  if (!SAFE_NAME.test(name)) return;
  await (await files()).deleteOne({ _id: name as never });
}
