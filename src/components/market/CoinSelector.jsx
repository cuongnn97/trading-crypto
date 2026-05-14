import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { useCrypto } from '../../context/CryptoContext';
import { useMarketData } from '../../hooks/useMarketData';
import { COINS } from '../../utils/constants';
import { formatPrice, formatPercent } from '../../utils/formatters';

export function CoinSelector() {
  const { state, dispatch } = useCrypto();
  const { topCoins } = useMarketData();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = COINS.filter(
    c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.symbol.toLowerCase().includes(search.toLowerCase())
  );

  const getMarketCoin = (coinId) => topCoins.find(tc => tc.id === coinId);

  const select = (coin) => {
    dispatch({ type: 'SET_COIN', payload: coin });
    setOpen(false);
    setSearch('');
  };

  const marketCoin = getMarketCoin(state.selectedCoin.id);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 bg-surface border border-border rounded-lg px-3 py-2 hover:border-accent/50 transition-colors"
      >
        {marketCoin && (
          <img src={marketCoin.image} alt={state.selectedCoin.symbol} className="w-5 h-5 rounded-full" />
        )}
        <span className="text-text-primary font-medium">{state.selectedCoin.symbol}/USDT</span>
        <ChevronDown className="w-4 h-4 text-text-secondary" />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-72 bg-surface border border-border rounded-lg shadow-2xl z-50">
          <div className="p-3 border-b border-border">
            <div className="flex items-center gap-2 bg-bg rounded-md px-3 py-2">
              <Search className="w-4 h-4 text-text-secondary" />
              <input
                autoFocus
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Tìm kiếm coin..."
                className="bg-transparent text-text-primary text-sm outline-none w-full placeholder:text-text-secondary"
              />
            </div>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {filtered.map(coin => {
              const mc = getMarketCoin(coin.id);
              const isPositive = mc ? mc.price_change_percentage_24h >= 0 : true;
              return (
                <button
                  key={coin.id}
                  onClick={() => select(coin)}
                  className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-border/30 transition-colors ${state.selectedCoin.id === coin.id ? 'bg-accent/10' : ''}`}
                >
                  {mc && <img src={mc.image} alt={coin.symbol} className="w-6 h-6 rounded-full" />}
                  {!mc && <div className="w-6 h-6 rounded-full bg-border flex items-center justify-center text-xs">{coin.symbol[0]}</div>}
                  <div className="flex-1 text-left">
                    <div className="text-text-primary text-sm font-medium">{coin.symbol}/USDT</div>
                    <div className="text-text-secondary text-xs">{coin.name}</div>
                  </div>
                  {mc && (
                    <div className="text-right">
                      <div className="text-text-primary text-xs">${formatPrice(mc.current_price)}</div>
                      <div className={`text-xs ${isPositive ? 'text-buy' : 'text-sell'}`}>
                        {formatPercent(mc.price_change_percentage_24h)}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
