import React from 'react';
import PageHero from '../Components/PageHero';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, TrendingUp, Users, Award, 
  Target, BarChart3, Zap, CheckCircle2, 
  Search, PieChart, Activity, Lock, ArrowRight,
  Sparkles, Cpu
} from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const philosophyPoints = [
    { title: 'Capital Protection First', desc: 'Preserving trading equity always precedes profit generation.', icon: Lock },
    { title: 'Selective Confluence', desc: 'Quality setups over quantity—we ruthlessly eliminate overtrading.', icon: Zap },
    { title: 'Discipline Over Bias', desc: 'Quantitative rules beat human greed and fear across market cycles.', icon: Target },
    { title: 'Calculated Consistency', desc: 'Long-term edge is engineered through process, never speculative luck.', icon: Activity },
  ];

  const processSteps = [
    { title: 'Market Regime Analysis', desc: 'Assessing macro trend, volatility index (India VIX), and market breadth.', icon: Search, num: '01' },
    { title: 'High-Confluence Filter', desc: 'Evaluating Open Interest clusters, VWAP support, and institutional block sweeps.', icon: Cpu, num: '02' },
    { title: 'Risk Boundary Definition', desc: 'Determining immutable Stop-Loss and calculating minimum 1:2.4 R:R target.', icon: PieChart, num: '03' },
    { title: 'Encrypted Broadcast', desc: 'Direct real-time SMS dispatch with precise entry parameters and updates.', icon: TrendingUp, num: '04' },
  ];

  return (
    <main id="main-content" className="bg-[#050814] text-slate-100 min-h-screen pb-24">
      <PageHero
        title="About Research Investment"
        subtitle="SEBI Registered Financial Intelligence"
        backgroundImage="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=2000"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-24">
        
        {/* Core Narrative Bento */}
        <section className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
              <ShieldCheck size={14} />
              <span>Who We Are</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              Bridging the divide between <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                complex institutional data & retail execution.
              </span>
            </h2>

            <p className="text-slate-300 text-base leading-relaxed">
              Founded with an uncompromising mission to professionalize Indian retail trading, Research Investment provides equity cash, index derivatives, and stock option research services. Our methodology is rooted in quantitative order flow, mathematical risk parameters, and disciplined execution.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#090f22] border border-white/[0.08]">
                <div className="text-2xl font-black font-mono text-cyan-400">10+ Years</div>
                <div className="text-xs text-slate-400 mt-1">Capital Market Research Experience</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#090f22] border border-white/[0.08]">
                <div className="text-2xl font-black font-mono text-emerald-400">100% Regulated</div>
                <div className="text-xs text-slate-400 mt-1">SEBI Registration INH000009427</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[2.5rem] bg-[#090f22] border border-white/10 p-2 shadow-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800"
                alt="Lead Research Analyst"
                className="w-full aspect-square object-cover rounded-[2.3rem] opacity-90"
              />
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#070b18]/90 border border-white/10 backdrop-blur-xl">
                <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block mb-0.5">
                  Lead Research Analyst
                </span>
                <h4 className="text-lg font-bold text-white">Research Investment</h4>
                <p className="text-xs text-slate-400">BASL Enrolment Member #1155</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Pillars of Philosophy */}
        <section className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
              Core Principles
            </span>
            <h3 className="text-3xl font-black text-white">The Research Investment Trading Philosophy</h3>
            <p className="text-sm text-slate-400">Our operational compass that dictates every single market recommendation.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {philosophyPoints.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-3xl bg-[#0b1224]/80 border border-white/[0.08] hover:border-cyan-500/30 transition-all backdrop-blur-xl group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon size={24} />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4-Step Systematic Process */}
        <section className="p-8 sm:p-12 rounded-[2.5rem] bg-[#090f22] border border-white/10 backdrop-blur-2xl space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
              Structured Methodology
            </span>
            <h3 className="text-3xl font-black text-white">How We Generate Research Calls</h3>
            <p className="text-sm text-slate-400">A rigorous 4-stage filter ensures that only institutional-quality trade setups make it to your screen.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] relative">
                  <div className="text-2xl font-mono font-black text-cyan-500/30 mb-3">{step.num}</div>
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] text-cyan-400 flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">{step.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </main>
  );
};

export default About;
