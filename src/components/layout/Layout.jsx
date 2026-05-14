import { useState, useEffect } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { ChartContainer } from '../chart/ChartContainer';
import { SignalCard } from '../analysis/SignalCard';
import { RiskMeter } from '../analysis/RiskMeter';
import { TechnicalIndicators } from '../analysis/TechnicalIndicators';
import { AnalysisSummary } from '../analysis/AnalysisSummary';
import { TopCoinsBar } from '../market/TopCoinsBar';
import { useCandleData } from '../../hooks/useCandleData';
import { useCryptoPrice } from '../../hooks/useCryptoPrice';

function DisclaimerModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-surface border border-border rounded-xl max-w-lg w-full p-6 shadow-2xl">
        <h2 className="text-text-primary text-xl font-bold mb-3">⚠️ Tuyên bố miễn trách nhiệm</h2>
        <div className="text-text-secondary text-sm space-y-3 mb-6">
          <p>Website này là <strong className="text-text-primary">công cụ phân tích kỹ thuật tự động</strong>, không phải dịch vụ tư vấn tài chính chuyên nghiệp.</p>
          <p>Các tín hiệu BUY/SELL/HOLD được tạo ra dựa trên thuật toán phân tích kỹ thuật và <strong className="text-text-primary">không đảm bảo lợi nhuận</strong> trong bất kỳ trường hợp nào.</p>
          <p>Thị trường crypto có độ rủi ro cao và biến động mạnh. Bạn có thể mất toàn bộ số tiền đầu tư.</p>
          <p className="text-hold font-medium">Hãy tự nghiên cứu (DYOR) và chỉ đầu tư số tiền bạn có thể chấp nhận mất.</p>
        </div>
        <button
          onClick={onClose}
          className="w-full bg-accent text-white rounded-lg py-3 font-semibold hover:bg-accent/80 transition-colors"
        >
          Tôi hiểu và đồng ý
        </button>
      </div>
    </div>
  );
}

function DataLoader() {
  useCandleData();
  useCryptoPrice();
  return null;
}

export function Layout() {
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('disclaimer-accepted')) {
      setShowDisclaimer(true);
    }
  }, []);

  const handleCloseDisclaimer = () => {
    localStorage.setItem('disclaimer-accepted', '1');
    setShowDisclaimer(false);
  };

  return (
    <div className="min-h-screen bg-bg text-text-primary flex flex-col">
      <DataLoader />
      {showDisclaimer && <DisclaimerModal onClose={handleCloseDisclaimer} />}

      <Header />
      <TopCoinsBar />

      {/* Main layout */}
      <div className="flex flex-1 gap-3 p-3 overflow-hidden" style={{ minHeight: 0 }}>
        {/* Left sidebar */}
        <div className="hidden lg:flex flex-col gap-3 w-[280px] shrink-0 overflow-y-auto">
          <Sidebar />
        </div>

        {/* Chart area */}
        <div className="flex-1 min-w-0" style={{ minHeight: '500px' }}>
          <ChartContainer />
        </div>

        {/* Right panel */}
        <div className="hidden md:flex flex-col gap-3 w-[320px] shrink-0 overflow-y-auto">
          <SignalCard />
          <RiskMeter />
          <TechnicalIndicators />
          <AnalysisSummary />
        </div>
      </div>

      {/* Mobile panels */}
      <div className="md:hidden flex flex-col gap-3 p-3">
        <SignalCard />
        <RiskMeter />
        <TechnicalIndicators />
        <AnalysisSummary />
      </div>

      {/* Footer disclaimer */}
      <footer className="bg-surface border-t border-border px-4 py-3 text-center">
        <p className="text-text-secondary text-xs">
          ⚠️ Đây là công cụ phân tích kỹ thuật, <strong>không phải tư vấn tài chính</strong>. Dữ liệu từ Binance & CoinGecko. Tự chịu trách nhiệm với mọi quyết định đầu tư.
        </p>
      </footer>
    </div>
  );
}
