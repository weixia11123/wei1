import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "@/app/lib/prisma";

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";

function genCode() {
  return Math.random().toString(36).slice(2, 10).toUpperCase();
}

export async function POST(req: Request) {
  const auth = req.headers.get("authorization") || "";
  const token = auth.replace("Bearer ", "");
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let payload: any;
  try {
    payload = jwt.verify(token, JWT_SECRET);
  } catch (e) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  const { promptId } = await req.json();
  const userId = payload.sub;
  if (!promptId) return NextResponse.json({ error: "Missing promptId" }, { status: 400 });

  const prompt = await prisma.prompt.findUnique({ where: { id: Number(promptId) } });
  const user = await prisma.user.findUnique({ where: { id: Number(userId) } });
  if (!prompt || !user) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (user.points < prompt.cost) return NextResponse.json({ error: "Insufficient points" }, { status: 402 });

  const code = genCode();
  // transaction: create redemption, decrement points
  await prisma.$transaction([
    prisma.redemption.create({ data: { userId: user.id, promptId: prompt.id, code } }),
    prisma.user.update({ where: { id: user.id }, data: { points: { decrement: prompt.cost } } }),
  ]);

  return NextResponse.json({ code });
}
