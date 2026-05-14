import { useEffect, useRef, useMemo } from 'react';
import { createChart, CandlestickSeries, LineSeries } from 'lightweight-charts';
import { useCrypto } from '../../context/CryptoContext';
import { calculateEMA, calculateBollingerBands } from '../../utils/indicators';
import { ChartSkeleton } from '../ui/LoadingSpinner';

export function PriceChart() {
  const { state } = useCrypto();
  const { candleData, isLoading, selectedTimeframe } = state;
  const containerRef = useRef(null);
  const chartRef = useRef(null);
  const seriesRef = useRef({});

  const closes = useMemo(() => candleData.map(c => c.close), [candleData]);
  const ema20Data = useMemo(() => {
    const vals = calculateEMA(closes, 20);
    return candleData.map((c, i) => vals[i] != null ? { time: c.time, value: vals[i] } : null).filter(Boolean);
  }, [closes, candleData]);

  const ema50Data = useMemo(() => {
    const vals = calculateEMA(closes, 50);
    return candleData.map((c, i) => vals[i] != null ? { time: c.time, value: vals[i] } : null).filter(Boolean);
  }, [closes, candleData]);

  const ema200Data = useMemo(() => {
    if (!['1d', '1w'].includes(selectedTimeframe.binanceInterval)) return [];
    const vals = calculateEMA(closes, 200);
    return candleData.map((c, i) => vals[i] != null ? { time: c.time, value: vals[i] } : null).filter(Boolean);
  }, [closes, candleData, selectedTimeframe.binanceInterval]);

  const bbData = useMemo(() => {
    if (closes.length < 20) return { upper: [], lower: [], middle: [] };
    const period = 20;
    const upper = [], lower = [], middle = [];
    for (let i = period - 1; i < closes.length; i++) {
      const slice = closes.slice(i - period + 1, i + 1);
      const avg = slice.reduce((a, b) => a + b, 0) / period;
      const std = Math.sqrt(slice.reduce((a, b) => a + (b - avg) ** 2, 0) / period);
      const t = candleData[i].time;
      upper.push({ time: t, value: avg + 2 * std });
      lower.push({ time: t, value: avg - 2 * std });
      middle.push({ time: t, value: avg });
    }
    return { upper, lower, middle };
  }, [closes, candleData]);

  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      layout: { background: { color: '#0D1117' }, textColor: '#8B949E' },
      grid: { vertLines: { color: '#21262D' }, horzLines: { color: '#21262D' } },
      crosshair: { mode: 1 },
      rightPriceScale: { borderColor: '#30363D' },
      timeScale: { borderColor: '#30363D', timeVisible: true },
      width: containerRef.current.clientWidth,
      height: containerRef.current.clientHeight,
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#26A641',
      downColor: '#E33B3B',
      borderUpColor: '#26A641',
      borderDownColor: '#E33B3B',
      wickUpColor: '#26A641',
      wickDownColor: '#E33B3B',
    });

    const ema20Series = chart.addSeries(LineSeries, { color: '#F97316', lineWidth: 1, title: 'EMA20' });
    const ema50Series = chart.addSeries(LineSeries, { color: '#3B82F6', lineWidth: 1, title: 'EMA50' });
    const ema200Series = chart.addSeries(LineSeries, { color: '#A855F7', lineWidth: 1, title: 'EMA200' });
    const bbUpperSeries = chart.addSeries(LineSeries, { color: '#6B7280', lineWidth: 1, lineStyle: 2 });
    const bbLowerSeries = chart.addSeries(LineSeries, { color: '#6B7280', lineWidth: 1, lineStyle: 2 });
    const bbMidSeries = chart.addSeries(LineSeries, { color: '#4B5563', lineWidth: 1, lineStyle: 2 });

    seriesRef.current = { candleSeries, ema20Series, ema50Series, ema200Series, bbUpperSeries, bbLowerSeries, bbMidSeries };
    chartRef.current = chart;

    const ro = new ResizeObserver(() => {
      if (containerRef.current) {
        chart.resize(containerRef.current.clientWidth, containerRef.current.clientHeight);
      }
    });
    ro.observe(containerRef.current);

    return () => {
      ro.disconnect();
      chart.remove();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!seriesRef.current.candleSeries || !candleData.length) return;
    seriesRef.current.candleSeries.setData(candleData);
    seriesRef.current.ema20Series.setData(ema20Data);
    seriesRef.current.ema50Series.setData(ema50Data);
    seriesRef.current.ema200Series.setData(ema200Data);
    seriesRef.current.bbUpperSeries.setData(bbData.upper);
    seriesRef.current.bbLowerSeries.setData(bbData.lower);
    seriesRef.current.bbMidSeries.setData(bbData.middle);
    chartRef.current?.timeScale().fitContent();
  }, [candleData, ema20Data, ema50Data, ema200Data, bbData]);

  return (
    <div className="relative w-full h-full">
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-bg/80">
          <ChartSkeleton />
        </div>
      )}
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
