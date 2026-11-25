import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck, ArrowRight, Activity,
  CheckCircle2, ChevronRight, Lock, TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HeroSection = () => {
  const [activeTab, setActiveTab] = useState('index');

  const strategies = {
    index: {
      label: "Index Options",
      type: "INDEX DERIVATIVES",
      instrument: "BANKNIFTY 52200 CE",
      category: "Intraday Momentum • VWAP Break",
      entry: "₹345 - ₹352",
      stopLoss: "₹295",
      target1: "₹440",
      target2: "₹530",
      riskReward: "1:2.5 R:R",
      confluence: 94,
      status: "TARGET 1 ACHIEVED (+27.5%)",
      indicators: ["VWAP Breakout", "+14.2% OI Buildup", "Block Sweep"],
      gain: "+₹4,250 / Lot",
      sparkline: "M 0 28 L 16 25 L 30 27 L 48 18 L 62 20 L 82 9 L 100 3"
    },
    equity: {
      label: "Equity Cash",
      type: "EQUITY CASH & SWING",
      instrument: "BHARTIARTL (NSE)",
      category: "Positional Swing • 3-5 Days",
      entry: "₹1,620 - ₹1,630",
      stopLoss: "₹1,580",
      target1: "₹1,710",
      target2: "₹1,780",
      riskReward: "1:2.8 R:R",
      confluence: 91,
      status: "ACCUMULATION ZONE ACTIVE",
      indicators: ["20 EMA Support", "Sector Alpha", "Volume Spike"],
      gain: "+9.2% Expected",
      sparkline: "M 0 26 L 20 22 L 38 24 L 56 15 L 74 12 L 88 7 L 100 2"
    },
    stock_opt: {
      label: "Stock Options",
      type: "STOCK DERIVATIVES",
      instrument: "RELIANCE 1300 CE",
      category: "Expiry Breakout • High Beta",
      entry: "₹28.5 - ₹29.5",
      stopLoss: "₹21.0",
      target1: "₹42.0",
      target2: "₹55.0",
      riskReward: "1:2.3 R:R",
      confluence: 88,
      status: "MOMENTUM BREAKOUT LIVE",
      indicators: ["Range Break", "Call Unwinding", "Delivery Surge"],
      gain: "+45.8% Target",
      sparkline: "M 0 29 L 18 27 L 34 21 L 52 22 L 70 11 L 86 8 L 100 2"
    }
  };

  const currentStrat = strategies[activeTab];

  return (
    <section className="relative pt-36 pb-12 sm:pt-40 sm:pb-14 md:pt-44 md:pb-16 overflow-hidden bg-[#050814]">
      {/* Masked Architectural Cyber Grid */}
      <div
        className="absolute inset-0 cyber-grid opacity-35 pointer-events-none"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 40%, black 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 40%, black 35%, transparent 100%)'
        }}
      />

      {/* Refined Ambient Spotlights */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-gradient-to-tr from-blue-600/15 via-indigo-500/10 to-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[340px] h-[340px] bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left Column: Compact Editorial Proposition */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">

            {/* SEBI Accredited Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-500/[0.08] border border-cyan-500/30 text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.12)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[11px] font-mono tracking-wider uppercase font-semibold">
                SEBI Registered Research Analyst • INH000009427
              </span>
            </motion.div>

            {/* Tighter Institutional Headline & Copy */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem] font-black text-white tracking-[-0.03em] leading-[1.06]">
                Institutional-Grade <br />
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Market Intelligence.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Replace emotional guesswork with quantitative risk parameters, structured index derivatives, and SEBI-regulated execution discipline.
              </p>
            </motion.div>

            {/* Unified Glass Telemetry Ribbon (Replaces bulky 3 cards) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="grid grid-cols-3 divide-x divide-white/[0.08] rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md max-w-xl mx-auto lg:mx-0 overflow-hidden"
            >
              <div className="px-3 py-3 sm:px-4 text-left">
                <div className="text-xs sm:text-sm font-mono text-cyan-400 font-bold tracking-tight">1:2.5+ R:R</div>
                <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">Asymmetric Payoff</div>
              </div>
              <div className="px-3 py-3 sm:px-4 text-left">
                <div className="text-xs sm:text-sm font-mono text-emerald-400 font-bold tracking-tight">94% Quant</div>
                <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">Rule-Based Confluence</div>
              </div>
              <div className="px-3 py-3 sm:px-4 text-left">
                <div className="text-xs sm:text-sm font-mono text-amber-400 font-bold tracking-tight">BASL #1155</div>
                <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">Regulated Compliance</div>
              </div>
            </motion.div>

            {/* Precision Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1"
            >
              <Link
                to="/services"
                className="relative overflow-hidden w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 border-t border-white/25 text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_10px_28px_rgba(37,99,235,0.38)] hover:shadow-[0_14px_32px_rgba(6,182,212,0.45)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>EXPLORE RESEARCH DESK</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/investor"
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 hover:text-white font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 backdrop-blur-md cursor-pointer"
              >
                <ShieldCheck size={15} className="text-cyan-400" />
                <span>Verify SEBI Filing</span>
              </Link>
            </motion.div>

            {/* Compact Regulatory Footnote */}
            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-1.5 text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" /> 10+ Yrs Track Record
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" /> Zero Profit Sharing
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" /> Official SMS Dispatch
              </span>
            </div>

          </div>

          {/* Right Column: Compact Institutional Quant Terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-5 w-full"
          >
            {/* Specular Metallic Outer Rim */}
            <div className="relative rounded-[1.75rem] p-[1px] bg-gradient-to-b from-cyan-400/40 via-blue-500/20 to-white/10 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),0_0_35px_rgba(6,182,212,0.12)]">

              {/* Inner Terminal Chassis */}
              <div className="rounded-[calc(1.75rem-1px)] bg-[#090e1f] border border-white/[0.08] p-5 backdrop-blur-2xl overflow-hidden relative">

                {/* Subtle Corner Ambience */}
                <div className="absolute -top-10 -right-10 w-36 h-36 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

                {/* Terminal Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 font-bold ml-1.5 tracking-tight">
                      RESEARCH_OS // v2.4
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>LIVE RADAR</span>
                  </div>
                </div>

                {/* Animated Sliding Tab Selector */}
                <div className="grid grid-cols-3 gap-1 p-1 bg-white/[0.03] rounded-xl my-3.5 border border-white/[0.06] relative">
                  {Object.entries(strategies).map(([key, strat]) => {
                    const isSelected = activeTab === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveTab(key)}
                        className={`relative py-1.5 text-[11px] font-mono font-bold rounded-lg transition-colors cursor-pointer z-10 ${
                          isSelected
                            ? 'text-white keep-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="heroStratTab"
                            transition={{ type: "spring", stiffness: 420, damping: 30 }}
                            className="absolute inset-0 bg-blue-600 rounded-lg shadow-md shadow-blue-600/30 -z-10"
                          />
                        )}
                        {strat.label}
                      </button>
                    );
                  })}
                </div>

                {/* Active Signal Telemetry View */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-3.5"
                  >
                    {/* Setup Title + Mini Sparkline + Confluence */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block">
                          {currentStrat.type}
                        </span>
                        <h3 className="text-lg sm:text-xl font-black text-white font-mono truncate mt-0.5">
                          {currentStrat.instrument}
                        </h3>
                        <p className="text-[11px] text-slate-400 truncate">{currentStrat.category}</p>
                      </div>

                      {/* Mini Sparkline & Confluence Score */}
                      <div className="flex items-center gap-3 shrink-0">
                        <svg viewBox="0 0 100 32" className="w-16 h-8 overflow-visible hidden sm:block" aria-hidden="true">
                          <path
                            d={currentStrat.sparkline}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-emerald-400"
                          />
                        </svg>
                        <div className="text-right px-2.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                          <span className="text-[9px] font-mono text-emerald-400 font-bold block leading-none">
                            CONFLUENCE
                          </span>
                          <span className="text-base font-black text-emerald-400 font-mono tabular-nums leading-tight">
                            {currentStrat.confluence}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Trade Levels Matrix */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-left">
                      <div className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                        <span className="text-[9px] font-mono text-slate-400 uppercase block">Entry</span>
                        <span className="text-xs font-mono font-bold text-slate-200 tabular-nums">{currentStrat.entry}</span>
                      </div>
                      <div className="p-2 rounded-xl bg-rose-500/[0.08] border border-rose-500/20">
                        <span className="text-[9px] font-mono text-rose-400 uppercase block">Stop Loss</span>
                        <span className="text-xs font-mono font-bold text-rose-300 tabular-nums">{currentStrat.stopLoss}</span>
                      </div>
                      <div className="p-2 rounded-xl bg-emerald-500/[0.08] border border-emerald-500/20">
                        <span className="text-[9px] font-mono text-emerald-400 uppercase block">Target 1</span>
                        <span className="text-xs font-mono font-bold text-emerald-300 tabular-nums">{currentStrat.target1}</span>
                      </div>
                      <div className="p-2 rounded-xl bg-cyan-500/[0.08] border border-cyan-500/20">
                        <span className="text-[9px] font-mono text-cyan-400 uppercase block">Target 2</span>
                        <span className="text-xs font-mono font-bold text-cyan-300 tabular-nums">{currentStrat.target2}</span>
                      </div>
                    </div>

                    {/* Algorithmic Triggers */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {currentStrat.indicators.map((ind, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono text-slate-300"
                        >
                          ✓ {ind}
                        </span>
                      ))}
                    </div>

                    {/* Performance / Status Strip */}
                    <div className="px-3 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-blue-500/10 border border-emerald-500/20 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Activity size={14} className="text-emerald-400 shrink-0 animate-pulse" />
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono uppercase text-emerald-400 font-bold truncate">
                            {currentStrat.status}
                          </div>
                          <div className="text-[11px] text-slate-300 font-medium">
                            Ratio: <span className="font-mono font-bold">{currentStrat.riskReward}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-right shrink-0">
                        <TrendingUp size={13} className="text-emerald-400" />
                        <span className="text-xs font-mono font-bold text-emerald-400 tabular-nums">
                          {currentStrat.gain}
                        </span>
                      </div>
                    </div>

                    {/* Compact Footer Action */}
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400">
                        <Lock size={11} className="text-cyan-400" />
                        Verified Model Output
                      </span>
                      <Link
                        to="/services"
                        className="px-3.5 py-2 rounded-lg bg-white/[0.06] hover:bg-blue-600 border border-white/10 hover:border-blue-500 text-white font-mono text-[11px] font-bold transition-all duration-200 inline-flex items-center gap-1.5 group/btn"
                      >
                        <span>FULL SPECS</span>
                        <ChevronRight size={13} className="group-hover/btn:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>

              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Subtle Bottom Hairline Glow */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroSection;
