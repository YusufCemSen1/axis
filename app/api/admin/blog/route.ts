import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET() {
  const deny = await requireAdmin();
  if (deny) return deny;
  const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const data = await req.json();
  const post = await prisma.blogPost.create({
    data: {
      ...data,
      content: JSON.stringify(data.content ?? []),
      tags: JSON.stringify(data.tags ?? []),
    },
  });
  return NextResponse.json(post);
}

export async function PUT(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const { id, ...data } = await req.json();
  const post = await prisma.blogPost.update({
    where: { id },
    data: {
      ...data,
      content: typeof data.content === "string" ? data.content : JSON.stringify(data.content ?? []),
      tags: typeof data.tags === "string" ? data.tags : JSON.stringify(data.tags ?? []),
    },
  });
  return NextResponse.json(post);
}

export async function DELETE(req: Request) {
  const deny = await requireAdmin();
  if (deny) return deny;
  const { id } = await req.json();
  await prisma.blogPost.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
