import axios from 'axios';
import { COINGECKO_BASE } from '../utils/constants';

const cache = new Map();
const CACHE_TTL = 30000; // 30s

function getCached(key) {
  const entry = cache.get(key);
  if (entry && Date.now() - entry.ts < CACHE_TTL) return entry.data;
  return null;
}

function setCache(key, data) {
  cache.set(key, { data, ts: Date.now() });
}

export async function fetchTopCoins() {
  const key = 'top-coins';
  const cached = getCached(key);
  if (cached) return cached;

  const { data } = await axios.get(`${COINGECKO_BASE}/coins/markets`, {
    params: {
      vs_currency: 'usd',
      order: 'market_cap_desc',
      per_page: 10,
      page: 1,
      sparkline: false,
      price_change_percentage: '24h',
    },
  });
  setCache(key, data);
  return data;
}

export async function fetchCoinDetail(id) {
  const key = `coin-${id}`;
  const cached = getCached(key);
  if (cached) return cached;

  const { data } = await axios.get(`${COINGECKO_BASE}/coins/${id}`, {
    params: { localization: false, tickers: false, community_data: false },
  });
  setCache(key, data);
  return data;
}
