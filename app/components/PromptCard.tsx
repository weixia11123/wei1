import React from "react";

export default function PromptCard({ title, description, cost }: { title: string; description?: string; cost: number; }) {
  return (
    <div className="glass neon-border flex flex-col gap-3 p-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          {description && <p className="text-sm muted mt-1">{description}</p>}
        </div>
        <div className="text-right">
          <div className="text-sm muted">成本</div>
          <div className="mt-1 text-xl font-bold">{cost}</div>
        </div>
      </div>
      <div className="pt-2">
        <div className="text-xs muted">示例提示词片段：</div>
        <pre className="mt-2 rounded-md bg-black/20 p-3 text-sm overflow-x-auto">示例: 使用冷色调描述未来城市光影，包含设备布局与交互提示。</pre>
      </div>
      <div className="flex justify-end">
        <button className="rounded-md bg-gradient-to-r from-neon to-accent px-3 py-1 text-black font-semibold">兑换</button>
      </div>
    </div>
  );
}
