import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const vlogs = await prisma.vlog.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });
  return NextResponse.json(vlogs);
}
