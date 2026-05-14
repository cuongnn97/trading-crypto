import { useEffect, useRef } from 'react';
import { createChart, HistogramSeries } from 'lightweight-charts';
import { useCrypto } from '../../context/CryptoContext';

export function VolumeChart() {
  const { state } = useCrypto();
  const { candleData } = state;
  const containerRef = useRef(null);
  const chartRef = useRef(null);
  const volSeriesRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      layout: { background: { color: '#0D1117' }, textColor: '#8B949E' },
      grid: { vertLines: { color: '#21262D' }, horzLines: { color: '#21262D' } },
      rightPriceScale: { borderColor: '#30363D', scaleMargins: { top: 0.1, bottom: 0 } },
      timeScale: { borderColor: '#30363D', timeVisible: true },
      width: containerRef.current.clientWidth,
      height: containerRef.current.clientHeight,
      handleScroll: false,
      handleScale: false,
    });

    const volSeries = chart.addSeries(HistogramSeries, {
      priceFormat: { type: 'volume' },
      priceScaleId: '',
    });
    volSeriesRef.current = volSeries;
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
    if (!volSeriesRef.current || !candleData.length) return;
    const volumeData = candleData.map((c, i) => ({
      time: c.time,
      value: c.volume,
      color: c.close >= c.open ? '#26A64160' : '#E33B3B60',
    }));
    volSeriesRef.current.setData(volumeData);
    chartRef.current?.timeScale().fitContent();
  }, [candleData]);

  return <div ref={containerRef} className="w-full h-full" />;
}
