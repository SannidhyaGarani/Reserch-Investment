import React from 'react';
import PageHero from '../Components/PageHero';
import {
  ShieldCheck, TrendingUp, Target, Zap,
  Search, PieChart, Activity, Lock, Cpu
} from 'lucide-react';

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
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title="About Research Investment"
        subtitle="SEBI Registered Financial Intelligence"
        backgroundImage="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=2000"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 space-y-20">

        {/* Core Narrative */}
        <section className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              <ShieldCheck size={14} />
              <span>Who We Are</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold font-barlow tracking-tight leading-[1.15]" style={{ color: 'var(--text-primary)' }}>
              Bridging the divide between{' '}
              <span className="text-[#2EB2B6]">complex institutional data &amp; retail execution.</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Founded with an uncompromising mission to professionalize Indian retail trading, Research Investment provides equity cash, index derivatives, and stock option research services. Our methodology is rooted in quantitative order flow, mathematical risk parameters, and disciplined execution.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl m-card-ice">
                <div className="text-2xl font-extrabold font-barlow text-[#0D9488]">10+ Years</div>
                <div className="text-xs font-medium mt-1" style={{ color: 'var(--text-muted)' }}>
                  Capital Market Research Experience
                </div>
              </div>
              <div className="p-5 rounded-2xl m-card-ice">
                <div className="text-2xl font-extrabold font-barlow text-[#00A76F]">100% Regulated</div>
                <div className="text-xs font-medium mt-1" style={{ color: 'var(--text-muted)' }}>
                  SEBI Registration INH000009427
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[28px] m-card m-top-accent p-2.5 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800"
                alt="Lead Research Analyst"
                className="w-full aspect-square object-cover rounded-[22px]"
              />
              <div
                className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl backdrop-blur-md border shadow-lg"
                style={{
                  backgroundColor: 'var(--bg-header)',
                  borderColor: 'var(--border-card)',
                }}
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#0D9488] block mb-0.5">
                  Lead Research Analyst
                </span>
                <h4 className="text-lg font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                  Research Investment
                </h4>
                <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  BASL Enrolment Member #1155
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Pillars of Philosophy */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Core Principles
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
              The Research Investment Trading Philosophy
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Our operational compass that dictates every single market recommendation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {philosophyPoints.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="p-6 rounded-[20px] m-card-soft group">
                  <div className="w-12 h-12 rounded-2xl bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 text-[#0D9488] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                    <Icon size={22} />
                  </div>
                  <h4 className="text-base font-extrabold font-barlow mb-2" style={{ color: 'var(--text-primary)' }}>
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4-Step Systematic Process */}
        <section className="p-7 sm:p-11 rounded-[28px] m-card m-top-accent space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Structured Methodology
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
              How We Generate Research Calls
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              A rigorous 4-stage filter ensures that only institutional-quality trade setups make it to your screen.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="p-5 rounded-2xl m-card-ice relative">
                  <div className="text-2xl font-mono-num font-extrabold text-[#2EB2B6]/40 mb-3">
                    {step.num}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2EB2B6] to-[#6E74E6] text-white flex items-center justify-center mb-4">
                    <Icon size={18} />
                  </div>
                  <h4 className="text-base font-bold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                    {step.title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {step.desc}
                  </p>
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
