require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const hashed = await bcrypt.hash('password123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: { email: 'admin@example.com', name: 'Admin', password: hashed, points: 2000 },
  });

  const prompts = [
    { title: '未来城市夜景生成器', description: '用冷色调描述未来城市光影', cost: 200, content: 'Describe a futuristic city at night with cool tones...' },
    { title: '营销邮件模板', description: '高转化率的产品推送邮件文案', cost: 120, content: 'Write a high conversion marketing email for product X...' },
    { title: '面试问题生成器', description: '针对前端工程师的行为面试题', cost: 80, content: 'Generate behavioral interview questions for frontend engineers...' },
  ];

  for (const p of prompts) {
    await prisma.prompt.upsert({ where: { title: p.title }, update: {}, create: p });
  }

  console.log('Seed completed');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
