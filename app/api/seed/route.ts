import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/app/lib/prisma";

export async function GET() {
  try {
    const hashed = await bcrypt.hash("password123", 10);
    await prisma.user.upsert({
      where: { email: "admin@example.com" },
      update: {},
      create: { email: "admin@example.com", name: "Admin", password: hashed, points: 2000 },
    });

    const prompts = [
      { title: "未来城市夜景生成器", description: "用冷色调描述未来城市光影", cost: 200, content: "Describe a futuristic city at night with cool tones..." },
      { title: "营销邮件模板", description: "高转化率的产品推送邮件文案", cost: 120, content: "Write a high conversion marketing email for product X..." },
      { title: "面试问题生成器", description: "针对前端工程师的行为面试题", cost: 80, content: "Generate behavioral interview questions for frontend engineers..." },
    ];

    for (const p of prompts) {
      await prisma.prompt.upsert({ where: { title: p.title }, update: {}, create: p });
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
