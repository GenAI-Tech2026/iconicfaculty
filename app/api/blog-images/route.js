import { NextResponse } from "next/server";
import { getProfile, isLinkManager } from "../../../lib/auth";
import { uploadBlogImage } from "../../../lib/image-storage";

export async function POST(req) {
  const profile = await getProfile();
  if (!isLinkManager(profile)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const url = await uploadBlogImage(file);
    if (!url) {
      return NextResponse.json({ ok: false, error: "Image file is required." }, { status: 400 });
    }
    return NextResponse.json({ ok: true, url }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Upload failed" },
      { status: 400 }
    );
  }
}
