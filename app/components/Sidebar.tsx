import React from "react";

export default function Sidebar() {
  return (
    <aside className="w-72 shrink-0 border-r border-white/6 px-4 py-6">
      <div className="space-y-6">
        <div className="glass neon-border flex items-center justify-center py-6">
          <div className="text-center">
            <div className="text-sm muted">当前积分</div>
            <div className="mt-2 text-2xl font-semibold">1200</div>
          </div>
        </div>
        <div className="space-y-2">
          <a className="block rounded-md px-3 py-2 hover:bg-white/2" href="#">兑换中心</a>
          <a className="block rounded-md px-3 py-2 hover:bg-white/2" href="#">提示词库</a>
          <a className="block rounded-md px-3 py-2 hover:bg-white/2" href="#">任务与获取积分</a>
        </div>
      </div>
    </aside>
  );
}
