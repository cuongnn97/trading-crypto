import { useCrypto } from '../../context/CryptoContext';
import { TIMEFRAMES } from '../../utils/constants';
import { PriceChart } from './PriceChart';
import { VolumeChart } from './VolumeChart';

export function ChartContainer() {
  const { state, dispatch } = useCrypto();

  return (
    <div className="flex flex-col h-full bg-bg border border-border rounded-lg overflow-hidden">
      {/* Timeframe selector */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-border">
        {TIMEFRAMES.map(tf => (
          <button
            key={tf.value}
            onClick={() => dispatch({ type: 'SET_TIMEFRAME', payload: tf })}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
              state.selectedTimeframe.value === tf.value
                ? 'bg-accent text-white'
                : 'text-text-secondary hover:text-text-primary hover:bg-border/50'
            }`}
          >
            {tf.label}
          </button>
        ))}
        <div className="ml-4 flex items-center gap-3 text-xs text-text-secondary">
          <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-orange-400 inline-block" />EMA 20</span>
          <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-blue-400 inline-block" />EMA 50</span>
          <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-gray-400 inline-block border-dashed" />BB</span>
        </div>
      </div>

      {/* Main chart */}
      <div className="flex-1 min-h-0" style={{ height: '70%' }}>
        <PriceChart />
      </div>

      {/* Volume chart */}
      <div className="border-t border-border" style={{ height: '120px' }}>
        <VolumeChart />
      </div>
    </div>
  );
}
