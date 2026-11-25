import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, Award, Target, Zap, CheckCircle2, 
  XCircle, TrendingUp, BarChart3, Lock, ArrowRight,
  Cpu, Activity, Users
} from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const comparisonData = [
    {
      parameter: "Decision Process",
      retail: "Tips, Telegram rumors & emotional bias",
      firm: "Institutional order flow, OI analysis & VWAP confluence"
    },
    {
      parameter: "Risk Management",
      retail: "No stop loss / averaging losing positions",
      firm: "Strict hard stop loss with 1:2 to 1:3 target risk-to-reward"
    },
    {
      parameter: "Trade Frequency",
      retail: "Overtrading 8-15 times daily out of boredom",
      firm: "1-2 selective, high-probability setups per session"
    },
    {
      parameter: "Regulatory Standing",
      retail: "Unregistered finfluencers & telegram channels",
      firm: "SEBI Registered Research Analyst (INH000009427)"
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#050814] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Cpu size={14} />
            <span>The Research Investment Methodology</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
            Bridging The Gap Between <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Raw Market Data & Structured Action.
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Research Investment was founded on one uncompromised premise: retail investors fail because they treat trading like a casino. We transform trading into a disciplined, data-backed business operation.
          </p>
        </div>

        {/* Institutional vs Retail Comparison Matrix */}
        <div className="mb-20 rounded-[2.5rem] bg-[#090f22]/90 border border-white/10 p-6 sm:p-10 backdrop-blur-2xl shadow-2xl overflow-hidden relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-white/[0.08] gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold block mb-1">
                Comparative Blueprint
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Why 90% of Retailers Bleed Capital vs How We Operate
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold shrink-0">
              <ShieldCheck size={16} />
              <span>Capital Preservation First</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 px-4 text-xs font-mono uppercase text-slate-400">Trading Dimension</th>
                  <th className="py-3 px-4 text-xs font-mono uppercase text-rose-400 bg-rose-500/[0.05] rounded-t-xl">
                    Common Retail Habit
                  </th>
                  <th className="py-3 px-4 text-xs font-mono uppercase text-emerald-400 bg-emerald-500/[0.05] rounded-t-xl">
                    Research Investment Framework
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {comparisonData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-4 font-mono font-bold text-slate-300 text-xs sm:text-sm">
                      {row.parameter}
                    </td>
                    <td className="py-4 px-4 text-slate-400 bg-rose-500/[0.02]">
                      <div className="flex items-center gap-2">
                        <XCircle size={16} className="text-rose-500 shrink-0" />
                        <span>{row.retail}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-200 font-medium bg-emerald-500/[0.02]">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                        <span>{row.firm}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lead Analyst Dossier Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Analyst Card */}
          <div className="lg:col-span-7 rounded-[2.5rem] bg-[#0b1224] border border-white/10 p-8 sm:p-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20">
                  <div className="w-full h-full bg-[#080d1e] rounded-[14px] flex items-center justify-center text-cyan-400">
                    <Award size={32} />
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block">
                    SEBI Registration INH000009427
                  </span>
                  <h4 className="text-2xl font-black text-white">Research Investment</h4>
                  <p className="text-xs text-slate-400">Head Research Analyst & Strategist</p>
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">
                Operating with 10+ years of deep institutional domain expertise in Indian equities, derivatives, and algorithmic market profile analysis. We focus exclusively on risk-adjusted alpha generation.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="text-xs font-mono text-cyan-400 font-bold">Zero Profit Share</div>
                  <div className="text-[10px] text-slate-400">Pure Fee Advisory</div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="text-xs font-mono text-emerald-400 font-bold">No Demat Access</div>
                  <div className="text-[10px] text-slate-400">You Hold 100% Control</div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] col-span-2 sm:col-span-1">
                  <div className="text-xs font-mono text-amber-400 font-bold">No Assured Return</div>
                  <div className="text-[10px] text-slate-400">100% SEBI Compliant</div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <span>READ FULL FIRM CREDENTIALS</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Core Analytical Pillars */}
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                icon: Target,
                title: "Mathematical Risk Boundaries",
                desc: "Every setup comes with an immutable Stop-Loss. If market structure invalidates the thesis, we exit instantly with minimal capital attrition."
              },
              {
                icon: Activity,
                title: "Derivatives Order Flow",
                desc: "Tracking Smart Money through Open Interest accumulation, Option Greeks shifts, and Put-Call Ratio inflection points."
              },
              {
                icon: ShieldCheck,
                title: "Unconditional Transparency",
                desc: "Publicly accessible complaints log, transparent compliance audits, and direct adherence to SEBI Research Analyst guidelines."
              }
            ].map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-[#090f22]/70 border border-white/[0.06] hover:border-cyan-500/30 transition-all backdrop-blur-xl group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-blue-600/10 border border-blue-500/20 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-colors shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white mb-1">{pillar.title}</h5>
                      <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
