import { createContext, useContext, useReducer } from 'react';
import { COINS, TIMEFRAMES } from '../utils/constants';

const CryptoContext = createContext(null);

const initialState = {
  selectedCoin: COINS[0],
  selectedTimeframe: TIMEFRAMES[1], // 1h default
  livePrice: null,
  priceChange24h: 0,
  candleData: [],
  marketData: null,
  signal: null,
  isLoading: false,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_COIN':
      return { ...state, selectedCoin: action.payload, livePrice: null, candleData: [], signal: null };
    case 'SET_TIMEFRAME':
      return { ...state, selectedTimeframe: action.payload, candleData: [] };
    case 'SET_LIVE_PRICE':
      return { ...state, livePrice: action.payload };
    case 'SET_PRICE_CHANGE':
      return { ...state, priceChange24h: action.payload };
    case 'SET_CANDLE_DATA':
      return { ...state, candleData: action.payload };
    case 'SET_MARKET_DATA':
      return { ...state, marketData: action.payload };
    case 'SET_SIGNAL':
      return { ...state, signal: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

export function CryptoProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <CryptoContext.Provider value={{ state, dispatch }}>
      {children}
    </CryptoContext.Provider>
  );
}

export function useCrypto() {
  const ctx = useContext(CryptoContext);
  if (!ctx) throw new Error('useCrypto must be used within CryptoProvider');
  return ctx;
}
