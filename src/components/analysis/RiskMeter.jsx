import { Shield } from 'lucide-react';
import { useCrypto } from '../../context/CryptoContext';
import { Card } from '../ui/Card';

const riskConfig = {
  LOW: { label: 'THẤP', color: 'text-buy', barColor: 'bg-buy', width: '33%', desc: 'Biến động nhỏ, phù hợp nắm giữ' },
  MEDIUM: { label: 'TRUNG BÌNH', color: 'text-hold', barColor: 'bg-hold', width: '66%', desc: 'Biến động vừa phải, theo dõi sát' },
  HIGH: { label: 'CAO', color: 'text-sell', barColor: 'bg-sell', width: '100%', desc: 'Biến động mạnh, thận trọng' },
};

export function RiskMeter() {
  const { state } = useCrypto();
  const { signal } = state;

  if (!signal) return null;

  const cfg = riskConfig[signal.riskLevel] || riskConfig.MEDIUM;

  return (
    <Card>
      <div className="flex items-center gap-2 mb-3">
        <Shield className="w-4 h-4 text-text-secondary" />
        <h3 className="text-text-secondary text-xs font-semibold uppercase tracking-wider">Mức độ rủi ro</h3>
      </div>
      <div className={`text-xl font-bold ${cfg.color} mb-2`}>{cfg.label}</div>
      <div className="h-2 bg-border rounded-full overflow-hidden mb-2">
        <div className={`h-full rounded-full transition-all duration-700 ${cfg.barColor}`} style={{ width: cfg.width }} />
      </div>
      <p className="text-text-secondary text-xs">{cfg.desc}</p>
    </Card>
  );
}
