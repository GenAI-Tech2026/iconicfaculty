import fs from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const BUCKET = "iconic-pdfs";
const LOCAL_DIR = path.join(process.cwd(), "data", "blog-images");
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function detectImageType(buf) {
  if (buf.length < 12) return null;
  // PNG: 89 50 4E 47
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { ext: "png", mime: "image/png" };
  }
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: "jpg", mime: "image/jpeg" };
  }
  // GIF: GIF87a / GIF89a
  if (buf.subarray(0, 4).toString("ascii") === "GIF8") {
    return { ext: "gif", mime: "image/gif" };
  }
  // WEBP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return { ext: "webp", mime: "image/webp" };
  }
  return null;
}

export async function uploadBlogImage(file) {
  if (!file || typeof file !== "object" || file.size === 0) return null;
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Image must be 5 MB or smaller.");
  }

  const buf = Buffer.from(await file.arrayBuffer());
  const detected = detectImageType(buf);
  if (!detected) {
    throw new Error("Only PNG, JPG, WEBP, or GIF images are supported.");
  }

  const base = path
    .basename(file.name || "image", path.extname(file.name || ""))
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50) || "image";
  const fileName = `${Date.now()}-${base}.${detected.ext}`;

  const sb = getSupabaseAdmin();
  if (sb) {
    const objectPath = `blog-images/${fileName}`;
    const { error } = await sb.storage
      .from(BUCKET)
      .upload(objectPath, buf, { contentType: detected.mime, upsert: false });
    if (!error) {
      const { data } = sb.storage.from(BUCKET).getPublicUrl(objectPath);
      if (data?.publicUrl) return data.publicUrl;
    }
  }

  await fs.mkdir(LOCAL_DIR, { recursive: true });
  await fs.writeFile(path.join(LOCAL_DIR, fileName), buf);
  return `/api/blog-images/${fileName}`;
}

export async function readLocalBlogImage(filename) {
  const safeName = path.basename(filename);
  const ext = path.extname(safeName).toLowerCase();
  const mimeMap = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
  };
  const mime = mimeMap[ext];
  if (!mime) return null;
  const fullPath = path.join(LOCAL_DIR, safeName);
  const bytes = await fs.readFile(fullPath);
  return { bytes, mime };
}
