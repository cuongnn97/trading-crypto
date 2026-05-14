import { TrendingUp, TrendingDown, Minus, Zap } from 'lucide-react';
import { useCrypto } from '../../context/CryptoContext';
import { Card } from '../ui/Card';

const signalConfig = {
  BUY: {
    label: 'MUA',
    color: 'text-buy',
    bg: 'bg-buy/10 border-buy/30',
    barColor: 'bg-buy',
    icon: TrendingUp,
  },
  SELL: {
    label: 'BÁN',
    color: 'text-sell',
    bg: 'bg-sell/10 border-sell/30',
    barColor: 'bg-sell',
    icon: TrendingDown,
  },
  HOLD: {
    label: 'GIỮ',
    color: 'text-hold',
    bg: 'bg-hold/10 border-hold/30',
    barColor: 'bg-hold',
    icon: Minus,
  },
};

export function SignalCard() {
  const { state } = useCrypto();
  const { signal } = state;

  if (!signal) {
    return (
      <Card className="flex items-center justify-center h-32">
        <span className="text-text-secondary text-sm">Đang tính toán tín hiệu...</span>
      </Card>
    );
  }

  const cfg = signalConfig[signal.signal];
  const Icon = cfg.icon;

  return (
    <div className={`border rounded-lg p-5 ${cfg.bg}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Icon className={`w-8 h-8 ${cfg.color}`} />
          <div>
            <div className="text-text-secondary text-xs font-semibold uppercase tracking-wider">Tín hiệu</div>
            <div className={`text-3xl font-bold ${cfg.color}`}>{cfg.label}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-text-secondary text-xs">Độ tin cậy</div>
          <div className="text-text-primary text-sm font-semibold flex items-center gap-1">
            <Zap className="w-3 h-3 text-hold" />
            {signal.confidence === 'HIGH' ? 'CAO' : signal.confidence === 'MEDIUM' ? 'TRUNG BÌNH' : 'THẤP'}
          </div>
        </div>
      </div>

      {/* Strength bar */}
      <div className="mb-2">
        <div className="flex justify-between text-xs text-text-secondary mb-1">
          <span>Sức mạnh tín hiệu</span>
          <span>{signal.strength}%</span>
        </div>
        <div className="h-2 bg-border rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${cfg.barColor}`}
            style={{ width: `${signal.strength}%` }}
          />
        </div>
      </div>
    </div>
  );
}
