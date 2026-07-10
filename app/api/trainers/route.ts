import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const trainers = await prisma.trainer.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });
  return NextResponse.json(trainers);
}
