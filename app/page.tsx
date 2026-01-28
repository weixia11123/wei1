import PromptCard from "./components/PromptCard";

const samplePrompts = [
  { id: 1, title: "未来城市夜景生成器", description: "用冷色调描述未来城市光影", cost: 200 },
  { id: 2, title: "营销邮件模板", description: "高转化率的产品推送邮件文案", cost: 120 },
  { id: 3, title: "面试问题生成器", description: "针对前端工程师的行为面试题", cost: 80 },
];

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="panel rounded-xl p-6">
        <h2 className="text-2xl font-bold">兑换中心</h2>
        <p className="muted mt-1">使用积分兑换高质量 AI 提示词，提升生成效果</p>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {samplePrompts.map((p) => (
          <PromptCard key={p.id} title={p.title} description={p.description} cost={p.cost} />
        ))}
      </section>
    </div>
  );
}
