import { calculateRSI, calculateMACD, calculateBollingerBands, calculateEMA, analyzeVolume, calculateATR } from './indicators';

export function generateSignal(candles) {
  if (!candles || candles.length < 50) return null;

  const closes = candles.map(c => c.close);
  const highs = candles.map(c => c.high);
  const lows = candles.map(c => c.low);
  const volumes = candles.map(c => c.volume);

  const rsi = calculateRSI(closes);
  const macd = calculateMACD(closes);
  const bb = calculateBollingerBands(closes);
  const ema20 = calculateEMA(closes, 20);
  const ema50 = calculateEMA(closes, 50);
  const volumeAnalysis = analyzeVolume(volumes, closes);
  const atr = calculateATR(highs, lows, closes);
  const currentPrice = closes[closes.length - 1];

  // Volatility: ATR/price ratio
  const volatilityRatio = atr ? (atr / currentPrice) * 100 : 0;

  let buyConditions = 0;
  let sellConditions = 0;
  const buyReasons = [];
  const sellReasons = [];

  // Condition 1: RSI
  if (rsi !== null && rsi < 40) {
    buyConditions++;
    buyReasons.push(`RSI = ${rsi.toFixed(1)} (oversold zone)`);
  }
  if (rsi !== null && rsi > 70) {
    sellConditions++;
    sellReasons.push(`RSI = ${rsi.toFixed(1)} (overbought zone)`);
  }

  // Condition 2: MACD
  if (macd && macd.histogram > 0 && macd.bullishCross) {
    buyConditions++;
    buyReasons.push('MACD vừa bullish crossover');
  }
  if (macd && macd.histogram < 0 && macd.bearishCross) {
    sellConditions++;
    sellReasons.push('MACD vừa bearish crossover');
  }

  // Condition 3: Bollinger Bands
  if (bb && bb.percentB < 0.02) {
    buyConditions++;
    buyReasons.push(`Giá gần BB lower (${(bb.percentB * 100).toFixed(1)}%B)`);
  }
  if (bb && bb.percentB > 0.98) {
    sellConditions++;
    sellReasons.push(`Giá gần BB upper (${(bb.percentB * 100).toFixed(1)}%B)`);
  }

  // Condition 4: EMA crossover (recent 5 candles)
  const lastIdx = ema20.length - 1;
  const ema20Last = ema20[lastIdx];
  const ema50Last = ema50[lastIdx];
  const ema20Prev5 = ema20[lastIdx - 5];
  const ema50Prev5 = ema50[lastIdx - 5];

  if (ema20Last && ema50Last && ema20Prev5 && ema50Prev5) {
    if (ema20Last > ema50Last && ema20Prev5 <= ema50Prev5) {
      buyConditions++;
      buyReasons.push('EMA 20 vừa cross trên EMA 50 (bullish)');
    }
    if (ema20Last < ema50Last && ema20Prev5 >= ema50Prev5) {
      sellConditions++;
      sellReasons.push('EMA 20 vừa cross dưới EMA 50 (bearish)');
    }
  }

  // Condition 5: Volume
  if (volumeAnalysis.isHighVolume && volumeAnalysis.priceDirection === 'up') {
    buyConditions++;
    buyReasons.push(`Volume tăng mạnh ${(volumeAnalysis.volumeRatio * 100).toFixed(0)}% avg khi giá tăng`);
  }
  if (volumeAnalysis.isHighVolume && volumeAnalysis.priceDirection === 'down') {
    sellConditions++;
    sellReasons.push(`Volume tăng mạnh ${(volumeAnalysis.volumeRatio * 100).toFixed(0)}% avg khi giá giảm`);
  }

  let signal = 'HOLD';
  let reasons = ['Chưa có tín hiệu rõ ràng — thị trường đang tích lũy'];
  let strength = 0;

  if (buyConditions >= 3) {
    signal = 'BUY';
    strength = buyConditions * 20;
    reasons = buyReasons;
  } else if (sellConditions >= 3) {
    signal = 'SELL';
    strength = sellConditions * 20;
    reasons = sellReasons;
  } else {
    strength = Math.max(buyConditions, sellConditions) * 20;
  }

  strength = Math.min(strength, 100);

  let confidence = 'LOW';
  if (strength >= 60) confidence = 'HIGH';
  else if (strength >= 40) confidence = 'MEDIUM';

  let riskLevel = 'LOW';
  if (volatilityRatio > 3) riskLevel = 'HIGH';
  else if (volatilityRatio > 1.5) riskLevel = 'MEDIUM';

  return {
    signal,
    strength,
    confidence,
    riskLevel,
    reasons,
    indicators: {
      rsi,
      macd,
      bb,
      ema: { ema20: ema20Last, ema50: ema50Last },
      volume: volumeAnalysis,
    },
    timestamp: new Date(),
  };
}
