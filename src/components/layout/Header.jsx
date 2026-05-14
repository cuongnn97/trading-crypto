import { Activity } from 'lucide-react';
import { CoinSelector } from '../market/CoinSelector';
import { PriceTicker } from '../market/PriceTicker';

export function Header() {
  return (
    <header className="bg-surface border-b border-border px-4 py-3">
      <div className="flex items-center gap-4 flex-wrap">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <Activity className="w-5 h-5 text-accent" />
          <span className="text-text-primary font-bold text-lg">CryptoAdvisor</span>
        </div>

        {/* Live price */}
        <div className="flex-1 flex items-center gap-4">
          <PriceTicker />
        </div>

        {/* Coin selector */}
        <CoinSelector />
      </div>
    </header>
  );
}
