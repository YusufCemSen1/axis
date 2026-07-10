import { NextResponse } from "next/server";
import { rawDb } from "@/lib/raw-db";

export async function GET() {
  const rows = rawDb
    .prepare(`SELECT * FROM "News" WHERE "published" = 1 ORDER BY "order" ASC`)
    .all() as Record<string, unknown>[];
  const news = rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    content: r.content,
    image: r.image,
    published: Boolean(r.published),
    order: Number(r.order),
    createdAt: r.createdAt,
  }));
  return NextResponse.json(news);
}
