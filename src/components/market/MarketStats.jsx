import { useCrypto } from '../../context/CryptoContext';
import { useMarketData } from '../../hooks/useMarketData';
import { formatVolume, formatMarketCap } from '../../utils/formatters';
import { Card } from '../ui/Card';

export function MarketStats() {
  const { state } = useCrypto();
  const { topCoins } = useMarketData();
  const coin = topCoins.find(c => c.id === state.selectedCoin.id);

  const stats = [
    { label: 'Market Cap', value: coin ? formatMarketCap(coin.market_cap) : '--' },
    { label: 'Volume 24H', value: coin ? formatVolume(coin.total_volume) : '--' },
    { label: 'Rank', value: coin ? `#${coin.market_cap_rank}` : '--' },
    { label: 'High 24H', value: coin ? `$${coin.high_24h?.toFixed(2)}` : '--' },
    { label: 'Low 24H', value: coin ? `$${coin.low_24h?.toFixed(2)}` : '--' },
    { label: 'Circulating', value: coin ? formatVolume(coin.circulating_supply) : '--' },
  ];

  return (
    <Card>
      <h3 className="text-text-secondary text-xs font-semibold uppercase tracking-wider mb-3">Thống kê thị trường</h3>
      <div className="space-y-2">
        {stats.map(s => (
          <div key={s.label} className="flex justify-between items-center">
            <span className="text-text-secondary text-xs">{s.label}</span>
            <span className="text-text-primary text-xs font-medium">{s.value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
