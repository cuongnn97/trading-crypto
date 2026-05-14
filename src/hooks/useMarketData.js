import { useEffect, useState } from 'react';
import { fetchTopCoins } from '../services/coinGeckoApi';
import { COINS } from '../utils/constants';

export function useMarketData() {
  const [topCoins, setTopCoins] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchTopCoins();
      // Filter to only our supported coins
      const supportedIds = COINS.map(c => c.id);
      const filtered = data.filter(c => supportedIds.includes(c.id));
      setTopCoins(filtered);
    } catch {}
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 30000);
    return () => clearInterval(interval);
  }, []);

  return { topCoins, loading };
}
