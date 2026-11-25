import React from 'react';
import { TrendingUp, TrendingDown, ShieldCheck, Activity } from 'lucide-react';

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
    <div className="w-full bg-[#030611] border-b border-white/[0.08] text-xs font-mono py-2 overflow-hidden select-none relative z-30">
      <div className="flex items-center">
        {/* Live Badge Fixed on Left */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border-r border-white/10 shrink-0 z-10">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-bold tracking-wider text-emerald-400 uppercase">NSE/BSE TELEMETRY</span>
        </div>

        {/* Marquee Ticker */}
        <div className="flex-1 overflow-hidden relative">
          <div className="animate-ticker flex items-center gap-8 text-slate-300">
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 shrink-0">
                <span className="font-semibold text-slate-200">{item.symbol}</span>
                <span className="text-slate-400">{item.value}</span>
                <span
                  className={`inline-flex items-center gap-0.5 font-bold ${
                    item.up ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {item.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {item.pct}
                </span>
                <span className="text-slate-700 ml-4">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* SEBI Compliance Tag Fixed on Right */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-blue-500/10 border-l border-white/10 shrink-0 z-10 text-[10px] text-blue-400 font-sans font-semibold">
          <ShieldCheck size={13} className="text-blue-400" />
          <span>SEBI RA: INH000009427</span>
        </div>
      </div>
    </div>
  );
};

export default MarketTicker;

