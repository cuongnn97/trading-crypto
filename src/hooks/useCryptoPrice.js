import { useEffect, useRef, useCallback } from 'react';
import { useCrypto } from '../context/CryptoContext';
import { BinanceWebSocket } from '../services/binanceWs';

export function useCryptoPrice() {
  const { state, dispatch } = useCrypto();
  const wsRef = useRef(null);
  const throttleRef = useRef(null);
  const pendingPrice = useRef(null);

  const handleTrade = useCallback((data) => {
    const price = parseFloat(data.p);
    pendingPrice.current = price;
    if (throttleRef.current) return;
    throttleRef.current = setTimeout(() => {
      if (pendingPrice.current !== null) {
        dispatch({ type: 'SET_LIVE_PRICE', payload: pendingPrice.current });
      }
      throttleRef.current = null;
    }, 500);
  }, [dispatch]);

  useEffect(() => {
    const ws = new BinanceWebSocket();
    wsRef.current = ws;
    ws.connect(state.selectedCoin.binanceSymbol, 'trade');
    const unsub = ws.subscribe(handleTrade);
    return () => {
      unsub();
      ws.disconnect();
      if (throttleRef.current) clearTimeout(throttleRef.current);
    };
  }, [state.selectedCoin.binanceSymbol, handleTrade]);
}
