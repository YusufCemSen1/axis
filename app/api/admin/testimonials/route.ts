import { NextResponse } from "next/server";
import { rawDb } from "@/lib/raw-db";
import { requireAdmin } from "@/lib/admin-guard";
import { randomUUID } from "crypto";

function mapRow(r: Record<string, unknown>) {
  return {
    id: r.id,
    name: r.name,
    role: r.role,
    content: r.content,
    rating: Number(r.rating),
    photo: r.photo,
    active: Boolean(r.active),
    order: Number(r.order),
    createdAt: r.createdAt,
  };
}

export async function GET() {
  const deny = await requireAdmin();
  if (deny) return deny;
  const rows = rawDb.prepare(`SELECT * FROM "Testimonial" ORDER BY "order" ASC`).all() as Record<string, unknown>[];
  return NextResponse.json(rows.map(mapRow));
}

export async function POST(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const data = await req.json();
  const id = randomUUID();
  rawDb
    .prepare(
      `INSERT INTO "Testimonial" ("id","name","role","content","rating","photo","active","order") VALUES (?,?,?,?,?,?,?,?)`
    )
    .run(
      id,
      data.name,
      data.role ?? null,
      data.content,
      Number(data.rating ?? 5),
      data.photo ?? null,
      data.active ? 1 : 0,
      Number(data.order ?? 0)
    );
  const row = rawDb.prepare(`SELECT * FROM "Testimonial" WHERE "id" = ?`).get(id) as Record<string, unknown>;
  return NextResponse.json(mapRow(row));
}

export async function PUT(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const { id, ...data } = await req.json();
  rawDb
    .prepare(
      `UPDATE "Testimonial" SET "name"=?,"role"=?,"content"=?,"rating"=?,"photo"=?,"active"=?,"order"=? WHERE "id"=?`
    )
    .run(
      data.name,
      data.role ?? null,
      data.content,
      Number(data.rating ?? 5),
      data.photo ?? null,
      data.active ? 1 : 0,
      Number(data.order ?? 0),
      id
    );
  const row = rawDb.prepare(`SELECT * FROM "Testimonial" WHERE "id" = ?`).get(id) as Record<string, unknown>;
  return NextResponse.json(mapRow(row));
}

export async function DELETE(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const { id } = await req.json();
  rawDb.prepare(`DELETE FROM "Testimonial" WHERE "id" = ?`).run(id);
  return NextResponse.json({ ok: true });
}
