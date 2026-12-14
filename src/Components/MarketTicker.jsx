import React from 'react';
import { TrendingUp, TrendingDown, ShieldCheck } from 'lucide-react';

const MarketTicker = () => {
  const tickerItems = [
    { symbol: "NIFTY 50", value: "24,852.15", change: "+118.40", pct: "+0.48%", up: true },
    { symbol: "BANK NIFTY", value: "53,190.80", change: "+384.20", pct: "+0.73%", up: true },
    { symbol: "SENSEX", value: "81,560.40", change: "+320.10", pct: "+0.39%", up: true },
    { symbol: "FIN NIFTY", value: "24,120.55", change: "+142.10", pct: "+0.59%", up: true },
    { symbol: "MIDCP NIFTY", value: "13,240.90", change: "+108.30", pct: "+0.82%", up: true },
    { symbol: "INDIA VIX", value: "12.18", change: "-0.42", pct: "-3.33%", up: false },
    { symbol: "RELIANCE", value: "1,284.50", change: "+14.20", pct: "+1.12%", up: true },
    { symbol: "HDFCBANK", value: "1,745.00", change: "+18.80", pct: "+1.09%", up: true },
    { symbol: "INFY", value: "1,890.30", change: "-8.40", pct: "-0.44%", up: false },
  ];

  return (
    <div
      className="w-full border-b text-xs font-mono-num py-1.5 overflow-hidden select-none relative z-30 transition-colors"
      style={{
        backgroundColor: 'var(--bg-paper)',
        borderColor: 'var(--border-subtle)',
        color: 'var(--text-secondary)',
      }}
    >
      <div className="flex items-center">
        {/* Live Telemetry Pill on Left */}
        <div
          className="hidden md:flex items-center gap-2 px-3.5 py-0.5 border-r shrink-0 z-10"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00A76F] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00A76F]" />
          </span>
          <span className="text-[10px] font-bold tracking-wider text-[#0D9488] uppercase">
            NSE/BSE LIVE
          </span>
        </div>

        {/* Marquee Ticker */}
        <div className="flex-1 overflow-hidden relative">
          <div className="animate-ticker flex items-center gap-8">
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 shrink-0">
                <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  {item.symbol}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>{item.value}</span>
                <span
                  className={`inline-flex items-center gap-0.5 font-bold ${
                    item.up ? 'text-[#00A76F]' : 'text-[#FF5630]'
                  }`}
                >
                  {item.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {item.pct}
                </span>
                <span className="opacity-30 ml-3">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* SEBI Registration Tag Fixed on Right */}
        <div
          className="hidden lg:flex items-center gap-1.5 px-3.5 py-0.5 border-l shrink-0 z-10 text-[10px] font-semibold text-[#0D9488]"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <ShieldCheck size={13} className="text-[#2EB2B6]" />
          <span>SEBI RA: INH000009427</span>
        </div>
      </div>
    </div>
  );
};

export default MarketTicker;
