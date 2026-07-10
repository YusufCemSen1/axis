import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const posts = await prisma.instagramPost.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });
  return NextResponse.json(posts);
}
