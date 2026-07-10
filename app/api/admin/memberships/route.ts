import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET() {
  const deny = await requireAdmin();
  if (deny) return deny;
  return NextResponse.json(await prisma.membershipPlan.findMany({ orderBy: { order: "asc" } }));
}

export async function POST(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const data = await req.json();
  return NextResponse.json(await prisma.membershipPlan.create({
    data: { ...data, features: JSON.stringify(data.features ?? []) }
  }));
}

export async function PUT(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const { id, ...data } = await req.json();
  return NextResponse.json(await prisma.membershipPlan.update({
    where: { id },
    data: {
      ...data,
      features: typeof data.features === "string" ? data.features : JSON.stringify(data.features ?? [])
    }
  }));
}

export async function DELETE(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const { id } = await req.json();
  await prisma.membershipPlan.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
