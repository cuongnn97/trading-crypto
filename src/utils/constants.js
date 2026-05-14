export const COINS = [
  { id: 'bitcoin', symbol: 'BTC', binanceSymbol: 'BTCUSDT', name: 'Bitcoin' },
  { id: 'ethereum', symbol: 'ETH', binanceSymbol: 'ETHUSDT', name: 'Ethereum' },
  { id: 'binancecoin', symbol: 'BNB', binanceSymbol: 'BNBUSDT', name: 'BNB' },
  { id: 'solana', symbol: 'SOL', binanceSymbol: 'SOLUSDT', name: 'Solana' },
  { id: 'cardano', symbol: 'ADA', binanceSymbol: 'ADAUSDT', name: 'Cardano' },
  { id: 'polkadot', symbol: 'DOT', binanceSymbol: 'DOTUSDT', name: 'Polkadot' },
  { id: 'avalanche-2', symbol: 'AVAX', binanceSymbol: 'AVAXUSDT', name: 'Avalanche' },
  { id: 'matic-network', symbol: 'MATIC', binanceSymbol: 'MATICUSDT', name: 'Polygon' },
  { id: 'chainlink', symbol: 'LINK', binanceSymbol: 'LINKUSDT', name: 'Chainlink' },
  { id: 'uniswap', symbol: 'UNI', binanceSymbol: 'UNIUSDT', name: 'Uniswap' },
];

export const TIMEFRAMES = [
  { label: '15m', value: '15m', binanceInterval: '15m' },
  { label: '1H', value: '1h', binanceInterval: '1h' },
  { label: '4H', value: '4h', binanceInterval: '4h' },
  { label: '1D', value: '1d', binanceInterval: '1d' },
  { label: '1W', value: '1w', binanceInterval: '1w' },
];

export const BINANCE_BASE = 'https://api.binance.com/api/v3';
export const COINGECKO_BASE = 'https://api.coingecko.com/api/v3';
export const BINANCE_WS = 'wss://stream.binance.com:9443/ws';
