import { NextResponse } from "next/server";
import { rawDb } from "@/lib/raw-db";
import { requireAdmin } from "@/lib/admin-guard";
import { randomUUID } from "crypto";

function mapRow(r: Record<string, unknown>) {
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    content: r.content,
    image: r.image,
    published: Boolean(r.published),
    order: Number(r.order),
    createdAt: r.createdAt,
  };
}

export async function GET() {
  const deny = await requireAdmin();
  if (deny) return deny;
  const rows = rawDb.prepare(`SELECT * FROM "News" ORDER BY "order" ASC`).all() as Record<string, unknown>[];
  return NextResponse.json(rows.map(mapRow));
}

export async function POST(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const data = await req.json();
  const id = randomUUID();
  rawDb
    .prepare(
      `INSERT INTO "News" ("id","slug","title","excerpt","content","image","published","order") VALUES (?,?,?,?,?,?,?,?)`
    )
    .run(
      id,
      data.slug,
      data.title,
      data.excerpt,
      data.content,
      data.image ?? null,
      data.published ? 1 : 0,
      Number(data.order ?? 0)
    );
  const row = rawDb.prepare(`SELECT * FROM "News" WHERE "id" = ?`).get(id) as Record<string, unknown>;
  return NextResponse.json(mapRow(row));
}

export async function PUT(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const { id, ...data } = await req.json();
  rawDb
    .prepare(
      `UPDATE "News" SET "slug"=?,"title"=?,"excerpt"=?,"content"=?,"image"=?,"published"=?,"order"=? WHERE "id"=?`
    )
    .run(
      data.slug,
      data.title,
      data.excerpt,
      data.content,
      data.image ?? null,
      data.published ? 1 : 0,
      Number(data.order ?? 0),
      id
    );
  const row = rawDb.prepare(`SELECT * FROM "News" WHERE "id" = ?`).get(id) as Record<string, unknown>;
  return NextResponse.json(mapRow(row));
}

export async function DELETE(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const { id } = await req.json();
  rawDb.prepare(`DELETE FROM "News" WHERE "id" = ?`).run(id);
  return NextResponse.json({ ok: true });
}
