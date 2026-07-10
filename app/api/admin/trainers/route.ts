import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET() {
  const deny = await requireAdmin();
  if (deny) return deny;
  const trainers = await prisma.trainer.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(trainers);
}

export async function POST(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const data = await req.json();
  const trainer = await prisma.trainer.create({
    data: {
      ...data,
      fullBio: JSON.stringify(data.fullBio ?? []),
      specialties: JSON.stringify(data.specialties ?? []),
      certifications: JSON.stringify(data.certifications ?? []),
    },
  });
  return NextResponse.json(trainer);
}

export async function PUT(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const { id, ...data } = await req.json();
  const trainer = await prisma.trainer.update({
    where: { id },
    data: {
      ...data,
      fullBio: typeof data.fullBio === "string" ? data.fullBio : JSON.stringify(data.fullBio ?? []),
      specialties: typeof data.specialties === "string" ? data.specialties : JSON.stringify(data.specialties ?? []),
      certifications: typeof data.certifications === "string" ? data.certifications : JSON.stringify(data.certifications ?? []),
    },
  });
  return NextResponse.json(trainer);
}

export async function DELETE(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const { id } = await req.json();
  await prisma.trainer.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
