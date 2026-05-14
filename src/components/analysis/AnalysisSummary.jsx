import { useState } from 'react';
import { Globe, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useCrypto } from '../../context/CryptoContext';
import { Card } from '../ui/Card';
import { formatTime } from '../../utils/formatters';

function generateTextVi(signal, coinSymbol) {
  if (!signal) return 'Đang phân tích dữ liệu thị trường...';
  const { indicators, signal: sig, confidence, riskLevel, reasons, timestamp } = signal;
  const { rsi, macd, bb, volume } = indicators || {};

  const rsiText = rsi != null ? `RSI đang ở mức ${rsi.toFixed(1)}${rsi > 70 ? ' (vùng quá mua)' : rsi < 30 ? ' (vùng quá bán)' : ''}` : '';
  const macdText = macd ? `MACD ${macd.trend === 'bullish' ? 'đang tăng' : 'đang giảm'} với histogram = ${macd.histogram.toFixed(4)}` : '';
  const bbText = bb ? `Giá đang ở ${(bb.percentB * 100).toFixed(1)}%B của Bollinger Bands` : '';
  const volText = volume ? `Volume ${volume.isHighVolume ? 'đang tăng mạnh' : 'bình thường'} ở mức ${(volume.volumeRatio * 100).toFixed(0)}% so với trung bình` : '';

  const parts = [rsiText, macdText, bbText, volText].filter(Boolean);
  const summary = parts.join('. ');

  const recommendation = sig === 'BUY'
    ? `Khuyến nghị: CÂN NHẮC MUA với mức độ tin cậy ${confidence === 'HIGH' ? 'CAO' : confidence === 'MEDIUM' ? 'TRUNG BÌNH' : 'THẤP'}. Rủi ro: ${riskLevel === 'HIGH' ? 'CAO' : riskLevel === 'MEDIUM' ? 'TRUNG BÌNH' : 'THẤP'}. Đặt stop-loss phía dưới vùng hỗ trợ gần nhất.`
    : sig === 'SELL'
    ? `Khuyến nghị: CÂN NHẮC BÁN với mức độ tin cậy ${confidence === 'HIGH' ? 'CAO' : confidence === 'MEDIUM' ? 'TRUNG BÌNH' : 'THẤP'}. Rủi ro: ${riskLevel === 'HIGH' ? 'CAO' : riskLevel === 'MEDIUM' ? 'TRUNG BÌNH' : 'THẤP'}. Cân nhắc chốt lời hoặc đặt trailing stop.`
    : 'Khuyến nghị: THEO DÕI — chưa có tín hiệu rõ ràng, thị trường đang tích lũy. Chờ breakout hoặc pullback về vùng hỗ trợ/kháng cự.';

  return `${coinSymbol} — ${summary}. ${recommendation}`;
}

function generateTextEn(signal, coinSymbol) {
  if (!signal) return 'Analyzing market data...';
  const { indicators, signal: sig, confidence, riskLevel } = signal;
  const { rsi, macd, bb, volume } = indicators || {};

  const rsiText = rsi != null ? `RSI at ${rsi.toFixed(1)}${rsi > 70 ? ' (overbought)' : rsi < 30 ? ' (oversold)' : ''}` : '';
  const macdText = macd ? `MACD is ${macd.trend === 'bullish' ? 'bullish' : 'bearish'} (histogram: ${macd.histogram.toFixed(4)})` : '';
  const bbText = bb ? `Price at ${(bb.percentB * 100).toFixed(1)}%B of Bollinger Bands` : '';
  const volText = volume ? `Volume is ${volume.isHighVolume ? 'significantly elevated' : 'normal'} at ${(volume.volumeRatio * 100).toFixed(0)}% of average` : '';
  const parts = [rsiText, macdText, bbText, volText].filter(Boolean);

  const recommendation = sig === 'BUY'
    ? `Recommendation: CONSIDER BUYING — confidence ${confidence}, risk ${riskLevel}. Set stop-loss below nearest support.`
    : sig === 'SELL'
    ? `Recommendation: CONSIDER SELLING — confidence ${confidence}, risk ${riskLevel}. Consider taking profit or trailing stop.`
    : 'Recommendation: WAIT & WATCH — no clear signal, market is consolidating.';

  return `${coinSymbol} — ${parts.join('. ')}. ${recommendation}`;
}

export function AnalysisSummary() {
  const { state } = useCrypto();
  const { signal, selectedCoin } = state;
  const [lang, setLang] = useState('vi');
  const [expanded, setExpanded] = useState(false);

  const text = lang === 'vi'
    ? generateTextVi(signal, selectedCoin.symbol)
    : generateTextEn(signal, selectedCoin.symbol);

  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-text-secondary text-xs font-semibold uppercase tracking-wider">Nhận định thị trường</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(l => l === 'vi' ? 'en' : 'vi')}
            className="flex items-center gap-1 text-xs text-text-secondary hover:text-accent transition-colors"
          >
            <Globe className="w-3 h-3" />
            {lang === 'vi' ? 'EN' : 'VI'}
          </button>
        </div>
      </div>

      <p className={`text-text-primary text-xs leading-relaxed ${!expanded ? 'line-clamp-4' : ''}`}>
        {text}
      </p>

      {text.length > 200 && (
        <button onClick={() => setExpanded(e => !e)} className="mt-2 text-accent text-xs flex items-center gap-1 hover:underline">
          {expanded ? <><ChevronUp className="w-3 h-3" />Thu gọn</> : <><ChevronDown className="w-3 h-3" />Xem thêm</>}
        </button>
      )}

      {signal?.reasons?.length > 0 && (
        <div className="mt-3 space-y-1">
          <div className="text-text-secondary text-xs font-semibold mb-1">Lý do:</div>
          {signal.reasons.map((r, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-text-secondary">
              <span className="text-accent mt-0.5">•</span>
              <span>{r}</span>
            </div>
          ))}
        </div>
      )}

      {signal?.timestamp && (
        <div className="mt-3 flex items-center gap-1 text-text-secondary text-xs">
          <Clock className="w-3 h-3" />
          Cập nhật: {formatTime(signal.timestamp)}
        </div>
      )}
    </Card>
  );
}
