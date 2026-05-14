export function calculateEMA(closes, period) {
  if (closes.length < period) return [];
  const k = 2 / (period + 1);
  const result = [];
  let ema = closes.slice(0, period).reduce((a, b) => a + b, 0) / period;
  result.push(...new Array(period - 1).fill(null));
  result.push(ema);
  for (let i = period; i < closes.length; i++) {
    ema = closes[i] * k + ema * (1 - k);
    result.push(ema);
  }
  return result;
}

export function calculateRSI(closes, period = 14) {
  if (closes.length < period + 1) return null;
  let gains = 0, losses = 0;
  for (let i = 1; i <= period; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff > 0) gains += diff;
    else losses -= diff;
  }
  let avgGain = gains / period;
  let avgLoss = losses / period;
  const rsiValues = [];
  for (let i = period; i < closes.length; i++) {
    if (i > period) {
      const diff = closes[i] - closes[i - 1];
      avgGain = (avgGain * (period - 1) + (diff > 0 ? diff : 0)) / period;
      avgLoss = (avgLoss * (period - 1) + (diff < 0 ? -diff : 0)) / period;
    }
    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    rsiValues.push(100 - 100 / (1 + rs));
  }
  return rsiValues[rsiValues.length - 1];
}

export function calculateMACD(closes, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
  const fastEMA = calculateEMA(closes, fastPeriod);
  const slowEMA = calculateEMA(closes, slowPeriod);
  const macdLine = fastEMA.map((f, i) =>
    f !== null && slowEMA[i] !== null ? f - slowEMA[i] : null
  ).filter(v => v !== null);

  const signalLine = calculateEMA(macdLine, signalPeriod);
  const lastMACD = macdLine[macdLine.length - 1];
  const lastSignal = signalLine[signalLine.length - 1];
  const prevMACD = macdLine[macdLine.length - 2];
  const prevSignal = signalLine[signalLine.length - 2];

  const histogram = lastMACD - lastSignal;
  const prevHistogram = prevMACD - prevSignal;
  const bullishCross = histogram > 0 && prevHistogram <= 0;
  const bearishCross = histogram < 0 && prevHistogram >= 0;

  return {
    macd: lastMACD,
    signal: lastSignal,
    histogram,
    bullishCross,
    bearishCross,
    trend: lastMACD > lastSignal ? 'bullish' : 'bearish',
  };
}

export function calculateBollingerBands(closes, period = 20, stdDev = 2) {
  if (closes.length < period) return null;
  const slice = closes.slice(-period);
  const middle = slice.reduce((a, b) => a + b, 0) / period;
  const variance = slice.reduce((a, b) => a + (b - middle) ** 2, 0) / period;
  const std = Math.sqrt(variance);
  const upper = middle + stdDev * std;
  const lower = middle - stdDev * std;
  const bandwidth = (upper - lower) / middle;
  const currentPrice = closes[closes.length - 1];
  const percentB = (currentPrice - lower) / (upper - lower);
  return { upper, middle, lower, bandwidth, percentB };
}

export function calculateStochastic(highs, lows, closes, kPeriod = 14, dPeriod = 3) {
  if (closes.length < kPeriod) return null;
  const kValues = [];
  for (let i = kPeriod - 1; i < closes.length; i++) {
    const periodHighs = highs.slice(i - kPeriod + 1, i + 1);
    const periodLows = lows.slice(i - kPeriod + 1, i + 1);
    const highestHigh = Math.max(...periodHighs);
    const lowestLow = Math.min(...periodLows);
    const k = highestHigh === lowestLow ? 50 : ((closes[i] - lowestLow) / (highestHigh - lowestLow)) * 100;
    kValues.push(k);
  }
  const lastK = kValues[kValues.length - 1];
  const dSlice = kValues.slice(-dPeriod);
  const lastD = dSlice.reduce((a, b) => a + b, 0) / dSlice.length;
  let signal = 'neutral';
  if (lastK > 80 && lastD > 80) signal = 'overbought';
  else if (lastK < 20 && lastD < 20) signal = 'oversold';
  return { k: lastK, d: lastD, signal };
}

export function calculateATR(highs, lows, closes, period = 14) {
  if (closes.length < period + 1) return null;
  const trValues = [];
  for (let i = 1; i < closes.length; i++) {
    const hl = highs[i] - lows[i];
    const hc = Math.abs(highs[i] - closes[i - 1]);
    const lc = Math.abs(lows[i] - closes[i - 1]);
    trValues.push(Math.max(hl, hc, lc));
  }
  const slice = trValues.slice(-period);
  return slice.reduce((a, b) => a + b, 0) / period;
}

export function analyzeVolume(volumes, closes) {
  if (volumes.length < 20) return { isHighVolume: false, volumeTrend: 'neutral', volumeRatio: 1 };
  const avgVolume = volumes.slice(-20).reduce((a, b) => a + b, 0) / 20;
  const lastVolume = volumes[volumes.length - 1];
  const volumeRatio = lastVolume / avgVolume;
  const isHighVolume = volumeRatio > 1.5;
  const recentVolumes = volumes.slice(-5);
  const olderVolumes = volumes.slice(-10, -5);
  const recentAvg = recentVolumes.reduce((a, b) => a + b, 0) / 5;
  const olderAvg = olderVolumes.reduce((a, b) => a + b, 0) / 5;
  const volumeTrend = recentAvg > olderAvg * 1.1 ? 'increasing' : recentAvg < olderAvg * 0.9 ? 'decreasing' : 'neutral';
  const priceChange = closes[closes.length - 1] - closes[closes.length - 2];
  return { isHighVolume, volumeTrend, volumeRatio, priceDirection: priceChange >= 0 ? 'up' : 'down' };
}
