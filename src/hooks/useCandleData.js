import { useEffect, useCallback } from 'react';
import axios from 'axios';
import { useCrypto } from '../context/CryptoContext';
import { BINANCE_BASE } from '../utils/constants';
import { generateSignal } from '../utils/signals';

const candleCache = new Map();

export function useCandleData() {
  const { state, dispatch } = useCrypto();

  const fetchCandles = useCallback(async () => {
    const key = `${state.selectedCoin.binanceSymbol}-${state.selectedTimeframe.binanceInterval}`;
    const cached = candleCache.get(key);
    if (cached && Date.now() - cached.ts < 60000) {
      dispatch({ type: 'SET_CANDLE_DATA', payload: cached.data });
      dispatch({ type: 'SET_SIGNAL', payload: generateSignal(cached.data) });
      return;
    }

    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const { data } = await axios.get(`${BINANCE_BASE}/klines`, {
        params: {
          symbol: state.selectedCoin.binanceSymbol,
          interval: state.selectedTimeframe.binanceInterval,
          limit: 500,
        },
      });

      const candles = data.map(k => ({
        time: Math.floor(k[0] / 1000),
        open: parseFloat(k[1]),
        high: parseFloat(k[2]),
        low: parseFloat(k[3]),
        close: parseFloat(k[4]),
        volume: parseFloat(k[5]),
      }));

      candleCache.set(key, { data: candles, ts: Date.now() });
      dispatch({ type: 'SET_CANDLE_DATA', payload: candles });
      dispatch({ type: 'SET_SIGNAL', payload: generateSignal(candles) });

      // Fetch 24h price change
      const { data: ticker } = await axios.get(`${BINANCE_BASE}/ticker/24hr`, {
        params: { symbol: state.selectedCoin.binanceSymbol },
      });
      dispatch({ type: 'SET_PRICE_CHANGE', payload: parseFloat(ticker.priceChangePercent) });
      if (!state.livePrice) {
        dispatch({ type: 'SET_LIVE_PRICE', payload: parseFloat(ticker.lastPrice) });
      }
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [state.selectedCoin.binanceSymbol, state.selectedTimeframe.binanceInterval]);

  useEffect(() => {
    fetchCandles();
    const interval = setInterval(fetchCandles, 60000);
    return () => clearInterval(interval);
  }, [fetchCandles]);
}
