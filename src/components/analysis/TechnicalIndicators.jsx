import { useCrypto } from '../../context/CryptoContext';
import { Card } from '../ui/Card';

function IndicatorRow({ label, value, sub, color }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
      <span className="text-text-secondary text-xs">{label}</span>
      <div className="text-right">
        <span className={`text-sm font-semibold ${color || 'text-text-primary'}`}>{value}</span>
        {sub && <span className="text-text-secondary text-xs ml-1">{sub}</span>}
      </div>
    </div>
  );
}

function getRsiColor(rsi) {
  if (rsi === null) return 'text-text-primary';
  if (rsi > 70) return 'text-sell';
  if (rsi < 30) return 'text-buy';
  return 'text-text-primary';
}

export function TechnicalIndicators() {
  const { state } = useCrypto();
  const { signal } = state;

  if (!signal?.indicators) return (
    <Card>
      <h3 className="text-text-secondary text-xs font-semibold uppercase tracking-wider mb-3">Chỉ số kỹ thuật</h3>
      <div className="text-text-secondary text-xs text-center py-4">Đang tính toán...</div>
    </Card>
  );

  const { rsi, macd, bb, ema, volume } = signal.indicators;

  return (
    <Card>
      <h3 className="text-text-secondary text-xs font-semibold uppercase tracking-wider mb-2">Chỉ số kỹ thuật</h3>
      <IndicatorRow
        label="RSI (14)"
        value={rsi !== null ? rsi.toFixed(1) : '--'}
        sub={rsi > 70 ? 'Quá mua' : rsi < 30 ? 'Quá bán' : 'Bình thường'}
        color={getRsiColor(rsi)}
      />
      <IndicatorRow
        label="MACD"
        value={macd ? macd.macd.toFixed(4) : '--'}
        sub={macd ? (macd.trend === 'bullish' ? '▲ Tăng' : '▼ Giảm') : ''}
        color={macd ? (macd.trend === 'bullish' ? 'text-buy' : 'text-sell') : 'text-text-primary'}
      />
      <IndicatorRow
        label="MACD Signal"
        value={macd ? macd.signal.toFixed(4) : '--'}
      />
      <IndicatorRow
        label="BB %B"
        value={bb ? `${(bb.percentB * 100).toFixed(1)}%` : '--'}
        sub={bb ? (bb.percentB > 0.9 ? 'Gần Upper' : bb.percentB < 0.1 ? 'Gần Lower' : '') : ''}
      />
      <IndicatorRow
        label="BB Bandwidth"
        value={bb ? `${(bb.bandwidth * 100).toFixed(2)}%` : '--'}
      />
      <IndicatorRow
        label="EMA 20"
        value={ema?.ema20 ? ema.ema20.toFixed(2) : '--'}
        color={ema?.ema20 && ema?.ema50 ? (ema.ema20 > ema.ema50 ? 'text-buy' : 'text-sell') : 'text-text-primary'}
      />
      <IndicatorRow
        label="EMA 50"
        value={ema?.ema50 ? ema.ema50.toFixed(2) : '--'}
      />
      <IndicatorRow
        label="Volume"
        value={volume ? `${(volume.volumeRatio * 100).toFixed(0)}%` : '--'}
        sub={volume ? (volume.isHighVolume ? '▲ Cao' : 'Bình thường') : ''}
        color={volume?.isHighVolume ? 'text-accent' : 'text-text-primary'}
      />
    </Card>
  );
}
