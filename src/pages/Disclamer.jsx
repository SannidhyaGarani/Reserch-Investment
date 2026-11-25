import React from 'react';
import { motion } from 'framer-motion';
import PageHero from '../Components/PageHero';
import {
  AlertTriangle, ShieldCheck, FileText,
  WifiOff, PhoneCall, Scale, Lock, Globe
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Disclaimer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <main id="main-content" className="bg-[#050814] min-h-screen text-slate-100 pb-20">

      {/* 1. HERO SECTION */}
      <PageHero
        title="Legal & Regulatory Disclaimer"
        subtitle="Mandatory Statutory Disclosures under SEBI Regulations"
        backgroundImage="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop"
      />

      {/* 2. CORE BENTO GRID CONTENT */}
      <section className="pb-24 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >

            {/* CARD 1: SEBI Registration & Core Identity */}
            <motion.div
              className="lg:col-span-8 p-8 sm:p-10 bg-[#090f22] text-white rounded-[2.5rem] border border-white/10 relative overflow-hidden group shadow-xl"
              variants={itemVariants}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-600/20 blur-[60px]" />
              <ShieldCheck size={32} className="text-cyan-400 mb-6" />
              <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2 font-bold">SEBI Registration</h3>
              <h4 className="text-2xl font-bold mb-4">Research Investment</h4>
              <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
                <p>
                  We are registered as a Research Analyst Entity under SEBI (Research Analyst) Regulations, 2014. <span className="text-cyan-400 font-mono font-bold">SEBI Registration No: INH000009427</span>.
                </p>
                <p>
                  We are also enlisted with BSE under the <span className="text-amber-400 font-mono font-bold">BSE Enlistment No: 5543</span> and BASL Membership No: <span className="text-white font-mono font-bold">1155</span>.
                </p>
                <p>
                  The entity or its associates have not been debarred/suspended by SEBI or any other regulatory authority for accessing or dealing in the securities market.
                </p>
              </div>
            </motion.div>

            {/* CARD 2: Quick Notice */}
            <motion.div
              className="lg:col-span-4 p-8 bg-[#0b1224] border border-white/10 rounded-[2rem] shadow-xl flex flex-col justify-between"
              variants={itemVariants}
            >
              <div>
                <FileText size={28} className="text-cyan-400 mb-6" />
                <h4 className="text-lg font-bold text-white mb-2">Terms & Conditions</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  Detailed conditions of research reports and recommendations are formally structured in our Terms of Service document.
                </p>
              </div>
              <Link to="/terms" className="w-full py-3 bg-white/[0.04] hover:bg-cyan-500 hover:text-black text-white text-xs font-mono font-bold rounded-xl uppercase tracking-wider transition-all border border-white/10 text-center">
                Review Terms Document
              </Link>
            </motion.div>

            {/* CARD 3: Nature of Research Information */}
            <motion.div
              className="lg:col-span-6 p-8 bg-[#0b1224] border border-white/10 rounded-[2rem] shadow-xl"
              variants={itemVariants}
            >
              <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center text-cyan-400 mb-6">
                <Globe size={20} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Research Dissemination</h4>
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>The information on this platform is derived from technical and fundamental data believed to be reliable. However, we do not warrant its complete accuracy or future outcome.</p>
                <p>Research material does not constitute an offer to buy or sell securities. It should not form the basis of any legal contract.</p>
                <p>Market movements are inherently probabilistic. Past performance or simulated backtests do not guarantee future performance.</p>
              </div>
            </motion.div>

            {/* CARD 4: Risk of Losses */}
            <motion.div
              className="lg:col-span-6 p-8 bg-[#0b1224] border border-white/10 rounded-[2rem] shadow-xl"
              variants={itemVariants}
            >
              <div className="w-12 h-12 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center justify-center text-rose-400 mb-6">
                <AlertTriangle size={20} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Market Volatility & Loss Risks</h4>
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>Trading in derivatives (Options & Futures) and equity cash involves substantial market risk, including the possibility of capital depletion.</p>
                <p>Clients are advised to execute positions strictly within their allocated risk capital and never over-leverage accounts.</p>
                <p className="text-rose-400 font-bold">Research Investment bears zero liability for individual execution delays, slippages, or broker outages.</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default Disclaimer;
