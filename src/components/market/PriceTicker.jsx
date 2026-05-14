import { useEffect, useRef, useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useCrypto } from '../../context/CryptoContext';
import { formatPrice, formatPercent } from '../../utils/formatters';

export function PriceTicker() {
  const { state } = useCrypto();
  const { livePrice, priceChange24h } = state;
  const prevPrice = useRef(null);
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    if (livePrice && prevPrice.current && livePrice !== prevPrice.current) {
      setFlash(livePrice > prevPrice.current ? 'up' : 'down');
      const t = setTimeout(() => setFlash(null), 600);
      return () => clearTimeout(t);
    }
    prevPrice.current = livePrice;
  }, [livePrice]);

  const isPositive = priceChange24h >= 0;

  return (
    <div className="flex items-center gap-3">
      <div className={`text-2xl font-bold transition-colors duration-300 ${flash === 'up' ? 'text-buy' : flash === 'down' ? 'text-sell' : 'text-text-primary'}`}>
        ${formatPrice(livePrice)}
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-buy' : 'text-sell'}`}>
        {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
        {formatPercent(priceChange24h)}
        <span className="text-text-secondary font-normal">24h</span>
      </div>
    </div>
  );
}
