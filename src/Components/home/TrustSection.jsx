import React from 'react';
import { 
  ShieldCheck, Award, CheckCircle2, Lock, 
  ExternalLink, FileText, Check, AlertCircle 
} from 'lucide-react';
import { motion } from 'framer-motion';

const TrustSection = () => {
  return (
    <section className="py-24 bg-[#050814] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-amber-500/10 via-cyan-500/10 to-blue-500/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-bold uppercase tracking-wider">
            <ShieldCheck size={14} />
            <span>Statutory Regulatory Accreditation</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            SEBI Authorized & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500">Regulated Entity</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Operating under strict statutory oversight by the Securities and Exchange Board of India (SEBI) and BSE Administration & Supervision Ltd (BASL).
          </p>
        </div>

        {/* Holographic Security Certificate Card */}
        <div className="relative group mx-auto max-w-3xl">
          {/* Animated Glow Border */}
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 via-cyan-500 to-blue-600 rounded-[2.8rem] blur-xl opacity-30 group-hover:opacity-60 transition duration-700 animate-pulse"></div>

          <div className="relative bg-[#090e1f] border border-amber-500/30 rounded-[2.6rem] p-8 sm:p-12 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden">
            
            {/* Watermark Emblem */}
            <ShieldCheck className="absolute -right-10 -bottom-10 text-white/[0.02] w-80 h-80 pointer-events-none -rotate-12" />

            <div className="relative z-10 flex flex-col items-center">
              
              {/* Gold Hologram Medal */}
              <div className="w-20 h-20 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-700 rounded-3xl flex items-center justify-center text-slate-950 shadow-[0_0_35px_rgba(245,158,11,0.4)] mb-6 transform group-hover:rotate-6 transition-transform duration-500">
                <Award size={44} strokeWidth={2.2} />
              </div>

              <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-amber-400 font-bold mb-2">
                Official Certification of Registration
              </span>

              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
                RESEARCH INVESTMENT
              </h3>

              <p className="text-xs sm:text-sm text-slate-400 max-w-md mb-8">
                Registered Research Analyst under SEBI (Research Analysts) Regulations, 2014.
              </p>

              {/* Registration Number Blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex flex-col items-center">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1 font-bold">
                    SEBI Registration No.
                  </span>
                  <span className="text-xl sm:text-2xl font-mono font-black text-cyan-400 tracking-wider">
                    INH000009427
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex flex-col items-center">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1 font-bold">
                    BASL Membership Enrolment
                  </span>
                  <span className="text-xl sm:text-2xl font-mono font-black text-amber-400 tracking-wider">
                    # 1155
                  </span>
                </div>
              </div>

              {/* Four Pillars of Ethical Advisory */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mb-8 text-left">
                {[
                  { text: "No Profit Sharing", sub: "Strict Fee Structure" },
                  { text: "No Demat Control", sub: "You Retain 100% Funds" },
                  { text: "No Assured Returns", sub: "Pure Research Truth" },
                  { text: "Official Direct SMS", sub: "Zero Telegram Tips" },
                ].map((item, i) => (
                  <div key={i} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-white mb-0.5">
                      <Check size={14} className="text-emerald-400 shrink-0" />
                      <span>{item.text}</span>
                    </div>
                    <div className="text-[10px] text-slate-400">{item.sub}</div>
                  </div>
                ))}
              </div>

              {/* External Verification Link */}
              <a
                href="https://www.sebi.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold transition-all"
              >
                <span>VERIFY ON OFFICIAL SEBI PORTAL</span>
                <ExternalLink size={14} />
              </a>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TrustSection;
