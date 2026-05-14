import { useMarketData } from '../../hooks/useMarketData';
import { useCrypto } from '../../context/CryptoContext';
import { COINS } from '../../utils/constants';
import { formatPrice, formatPercent } from '../../utils/formatters';

export function TopCoinsBar() {
  const { topCoins } = useMarketData();
  const { dispatch } = useCrypto();

  const handleSelect = (coin) => {
    const match = COINS.find(c => c.id === coin.id);
    if (match) dispatch({ type: 'SET_COIN', payload: match });
  };

  if (!topCoins.length) return (
    <div className="flex items-center gap-4 text-text-secondary text-xs px-4 py-2">
      Đang tải dữ liệu thị trường...
    </div>
  );

  const doubled = [...topCoins, ...topCoins];

  return (
    <div className="overflow-hidden border-b border-border bg-surface">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((coin, idx) => {
          const isPositive = coin.price_change_percentage_24h >= 0;
          return (
            <button
              key={idx}
              onClick={() => handleSelect(coin)}
              className="inline-flex items-center gap-2 px-6 py-2 hover:bg-border/30 transition-colors shrink-0"
            >
              <img src={coin.image} alt={coin.symbol} className="w-4 h-4 rounded-full" />
              <span className="text-text-primary text-xs font-medium uppercase">{coin.symbol}</span>
              <span className="text-text-primary text-xs">${formatPrice(coin.current_price)}</span>
              <span className={`text-xs font-medium ${isPositive ? 'text-buy' : 'text-sell'}`}>
                {formatPercent(coin.price_change_percentage_24h)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
