import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { uploadImage } from "@/lib/cloudinary";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const contentType = req.headers.get("content-type") ?? "";

    let file: string | Buffer;
    let folder: string | undefined;

    if (contentType.includes("application/json")) {
      const body = await req.json();
      if (typeof body.file !== "string" || !body.file) {
        return NextResponse.json({ error: "Missing file" }, { status: 400 });
      }
      file = body.file;
      folder = typeof body.folder === "string" ? body.folder : undefined;
    } else {
      const formData = await req.formData();
      const entry = formData.get("file");
      if (!(entry instanceof File)) {
        return NextResponse.json({ error: "Missing file" }, { status: 400 });
      }
      file = Buffer.from(await entry.arrayBuffer());
      const folderEntry = formData.get("folder");
      folder = typeof folderEntry === "string" ? folderEntry : undefined;
    }

    const result = await uploadImage(file, { folder });
    return NextResponse.json(result);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to upload image" }, { status: 500 });
  }
}
