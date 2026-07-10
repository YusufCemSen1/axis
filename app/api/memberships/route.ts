import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const plans = await prisma.membershipPlan.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });
  return NextResponse.json(plans);
}
