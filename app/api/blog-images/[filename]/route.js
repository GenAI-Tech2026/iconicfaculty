import { NextResponse } from "next/server";
import { readLocalBlogImage } from "../../../../lib/image-storage";

export async function GET(_req, { params }) {
  try {
    const { filename } = await params;
    const result = await readLocalBlogImage(filename);
    if (!result) {
      return new NextResponse("Not found", { status: 404 });
    }
    return new NextResponse(result.bytes, {
      status: 200,
      headers: {
        "Content-Type": result.mime,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
