import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";

export async function GET() {
  const prompts = await prisma.prompt.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ prompts });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { title, description, cost, content, category } = body;
  if (!title || !cost || !content) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  const prompt = await prisma.prompt.create({ data: { title, description, cost, content, category } });
  return NextResponse.json({ prompt }, { status: 201 });
}
