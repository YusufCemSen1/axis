import { NextResponse } from "next/server";
import { rawDb } from "@/lib/raw-db";

export async function GET() {
  const rows = rawDb
    .prepare(`SELECT * FROM "Testimonial" WHERE "active" = 1 ORDER BY "order" ASC`)
    .all() as Record<string, unknown>[];
  const testimonials = rows.map((r) => ({
    id: r.id,
    name: r.name,
    role: r.role,
    content: r.content,
    rating: Number(r.rating),
    photo: r.photo,
    active: Boolean(r.active),
    order: Number(r.order),
    createdAt: r.createdAt,
  }));
  return NextResponse.json(testimonials);
}
