import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET() {
  const deny = await requireAdmin();
  if (deny) return deny;
  return NextResponse.json(await prisma.instagramPost.findMany({ orderBy: { order: "asc" } }));
}

export async function POST(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const data = await req.json();
  return NextResponse.json(await prisma.instagramPost.create({ data }));
}

export async function PUT(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const { id, ...data } = await req.json();
  return NextResponse.json(await prisma.instagramPost.update({ where: { id }, data }));
}

export async function DELETE(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const { id } = await req.json();
  await prisma.instagramPost.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
