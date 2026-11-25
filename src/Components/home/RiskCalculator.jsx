import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calculator, ShieldCheck, ArrowRight, Zap, Target, 
  Coins, Sparkles, AlertCircle, CheckCircle2 
} from 'lucide-react';
import { motion } from 'framer-motion';

const RiskCalculator = () => {
  const [capital, setCapital] = useState(150000);
  const [riskPercent, setRiskPercent] = useState(2); // 1%, 2%, or 3%

  const maxRiskPerTrade = Math.round(capital * (riskPercent / 100));
  const targetProfit = Math.round(maxRiskPerTrade * 2.4); // 1:2.4 R:R

  // Recommendation engine
  const getRecommendation = () => {
    if (capital < 100000) {
      return {
        title: "Index Options Precision",
        desc: "Designed for lean capital deployment with predefined stop-loss and high intraday liquidity.",
        frequency: "1-2 calls / day",
        holding: "Intraday (Exit before 3:15 PM)",
        idealFor: "Retail Derivative Traders"
      };
    } else if (capital <= 350000) {
      return {
        title: "Dual Alpha: Index + Stock Derivatives",
        desc: "Balanced derivative allocation capturing breakout momentum in Nifty/BankNifty and large-cap stock options.",
        frequency: "2-3 calls / day",
        holding: "Intraday & Overnight Momentum",
        idealFor: "Active Derivative Traders"
      };
    } else {
      return {
        title: "Institutional Wealth & Equity Cash",
        desc: "Comprehensive delivery, positional swing setups and derivative hedging for maximum portfolio compounding.",
        frequency: "4-6 high-alpha calls / week",
        holding: "3 Days to 3 Weeks",
        idealFor: "High Net-Worth Investors (HNI)"
      };
    }
  };

  const recommendation = getRecommendation();

  return (
    <section className="py-24 bg-[#070b18] relative overflow-hidden border-t border-b border-white/[0.08]">
      {/* Background Grid & Glow */}
      <div className="absolute inset-0 cyber-grid-dense opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-cyan-600/10 via-blue-600/10 to-indigo-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Calculator size={14} />
            <span>Interactive Risk Management Engine</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Calculate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Position Sizing</span> & Expected R:R
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Professional trading is not about predicting the market; it is strictly about controlling downside risk. Simulate your optimal capital allocation according to institutional risk models.
          </p>
        </div>

        {/* Interactive Terminal Card */}
        <div className="max-w-5xl mx-auto rounded-[2.5rem] bg-[#0b1226]/90 border border-white/10 p-6 sm:p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8),0_0_30px_rgba(6,182,212,0.1)] backdrop-blur-2xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Controls Column */}
            <div className="lg:col-span-6 space-y-8">
              
              {/* Capital Slider */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label htmlFor="capital-slider" className="text-xs font-mono text-slate-300 uppercase tracking-wider font-bold">
                    Deployable Trading Capital
                  </label>
                  <span className="text-2xl font-black font-mono text-cyan-400">
                    ₹{capital.toLocaleString('en-IN')}
                  </span>
                </div>

                <input
                  id="capital-slider"
                  type="range"
                  min="25000"
                  max="1000000"
                  step="25000"
                  value={capital}
                  onChange={(e) => setCapital(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
                />

                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>₹25,000 (Min)</span>
                  <span>₹5,00,000</span>
                  <span>₹10,00,000+ (HNI)</span>
                </div>
              </div>

              {/* Risk Tolerance Buttons */}
              <div className="space-y-3">
                <label className="text-xs font-mono text-slate-300 uppercase tracking-wider font-bold block">
                  Risk Appetite Per Setup
                </label>

                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { pct: 1, label: "Conservative", tag: "1% Risk" },
                    { pct: 2, label: "Disciplined", tag: "2% Risk" },
                    { pct: 3, label: "Aggressive", tag: "3% Risk" }
                  ].map((item) => (
                    <button
                      key={item.pct}
                      type="button"
                      onClick={() => setRiskPercent(item.pct)}
                      className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                        riskPercent === item.pct
                          ? 'bg-blue-600/20 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                          : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="text-xs font-bold">{item.label}</div>
                      <div className="text-[10px] font-mono text-cyan-400 mt-0.5">{item.tag}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Principle Warning */}
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-start gap-3 text-xs text-slate-400">
                <ShieldCheck size={18} className="text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Research Investment strictly enforces a maximum risk boundary of 2-3% per trade to guarantee capital resilience during drawdown periods.
                </span>
              </div>

            </div>

            {/* Right Output Column: Recommended Telemetry */}
            <div className="lg:col-span-6 rounded-3xl bg-[#080d1e] border border-white/10 p-6 sm:p-8 space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div className="text-xs font-mono uppercase text-slate-400 tracking-wider">
                  Risk Model Output
                </div>
                <div className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">
                  1:2.4 TARGET RATIO
                </div>
              </div>

              {/* Metric Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-rose-500/[0.06] border border-rose-500/20">
                  <div className="text-[10px] font-mono text-rose-400 uppercase tracking-wider mb-1">
                    Max Capital Risk
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-rose-300">
                    ₹{maxRiskPerTrade.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Strict Stop-Loss Cap</div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-500/[0.06] border border-emerald-500/20">
                  <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider mb-1">
                    Target Gain / Trade
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-emerald-300">
                    +₹{targetProfit.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">At 1:2.4 Confluence Level</div>
                </div>
              </div>

              {/* Recommended Research Module */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
                    Optimal Research Module Match
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {recommendation.idealFor}
                  </span>
                </div>
                <h4 className="text-lg font-black text-white">{recommendation.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{recommendation.desc}</p>
                <div className="pt-2 flex items-center gap-4 text-[11px] font-mono text-slate-300">
                  <span>Frequency: {recommendation.frequency}</span>
                  <span>•</span>
                  <span>Horizon: {recommendation.holding}</span>
                </div>
              </div>

              {/* Direct CTA */}
              <Link
                to="/services"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-600/30 hover:shadow-cyan-500/30 transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>ACTIVATE {recommendation.title.toUpperCase()}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default RiskCalculator;
