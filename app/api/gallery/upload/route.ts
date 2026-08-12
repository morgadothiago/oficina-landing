import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getDb } from "@/lib/db";
import { galleryImages } from "@/lib/db/schema";

export async function POST(request: Request): Promise<NextResponse> {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const body = (await request.json()) as HandleUploadBody;

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: ["image/jpeg", "image/png", "image/webp"],
        addRandomSuffix: true,
      }),
      onUploadCompleted: async ({ blob }) => {
        const db = getDb();
        const [top] = await db
          .select({ order: galleryImages.order })
          .from(galleryImages)
          .orderBy(desc(galleryImages.order))
          .limit(1);
        await db.insert(galleryImages).values({
          url: blob.url,
          pathname: blob.pathname,
          order: (top?.order ?? -1) + 1,
        });
      },
    });

    return NextResponse.json(jsonResponse);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload falhou." },
      { status: 400 },
    );
  }
}

export async function DELETE(request: Request): Promise<NextResponse> {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const { id } = (await request.json()) as { id: number };
  const db = getDb();
  const [row] = await db.select().from(galleryImages).where(eq(galleryImages.id, id)).limit(1);
  if (!row) {
    return NextResponse.json({ error: "Não encontrado." }, { status: 404 });
  }

  const { del } = await import("@vercel/blob");
  await del(row.pathname);
  await db.delete(galleryImages).where(eq(galleryImages.id, id));

  return NextResponse.json({ ok: true });
}
