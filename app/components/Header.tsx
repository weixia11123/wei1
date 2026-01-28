import React from "react";

export default function Header() {
  return (
    <header className="w-full border-b border-white/6 bg-transparent px-6 py-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-md bg-gradient-to-br from-accent to-neon flex items-center justify-center text-black font-bold">AI</div>
          <div>
            <div className="text-lg font-semibold">AI Prompts Market</div>
            <div className="text-xs muted">积分兑换 · 黑色科技风</div>
          </div>
        </div>
        <nav className="flex items-center gap-4">
          <a className="px-3 py-1 rounded-md text-sm hover:underline" href="#">商店</a>
          <a className="px-3 py-1 rounded-md text-sm hover:underline" href="#">我的兑换</a>
          <button className="ml-2 rounded-md bg-gradient-to-r from-neon to-accent px-3 py-1 text-sm font-medium text-black">登录</button>
        </nav>
      </div>
    </header>
  );
}
