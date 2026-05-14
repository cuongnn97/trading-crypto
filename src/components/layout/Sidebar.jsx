import { MarketStats } from '../market/MarketStats';

export function Sidebar() {
  return (
    <aside className="w-[280px] shrink-0 flex flex-col gap-3 overflow-y-auto">
      <MarketStats />
      <div className="bg-surface border border-border rounded-lg p-4">
        <h3 className="text-text-secondary text-xs font-semibold uppercase tracking-wider mb-3">Chú thích Chart</h3>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2"><span className="w-6 h-0.5 bg-orange-400 inline-block" /><span className="text-text-secondary">EMA 20 — Trung bình ngắn hạn</span></div>
          <div className="flex items-center gap-2"><span className="w-6 h-0.5 bg-blue-400 inline-block" /><span className="text-text-secondary">EMA 50 — Trung bình trung hạn</span></div>
          <div className="flex items-center gap-2"><span className="w-6 h-0.5 bg-purple-400 inline-block" /><span className="text-text-secondary">EMA 200 — Xu hướng dài hạn (1D/1W)</span></div>
          <div className="flex items-center gap-2"><span className="w-6 h-px bg-gray-500 inline-block border-dashed border" /><span className="text-text-secondary">Bollinger Bands (20,2)</span></div>
        </div>
      </div>
      <div className="bg-surface border border-border rounded-lg p-4">
        <h3 className="text-text-secondary text-xs font-semibold uppercase tracking-wider mb-3">Hướng dẫn tín hiệu</h3>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-buy" /><span className="text-text-secondary">MUA — ≥3/5 điều kiện bullish</span></div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-sell" /><span className="text-text-secondary">BÁN — ≥3/5 điều kiện bearish</span></div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-hold" /><span className="text-text-secondary">GIỮ — Chưa có tín hiệu rõ</span></div>
        </div>
      </div>
    </aside>
  );
}
