import React from 'react';
import { motion } from 'framer-motion';
import PageHero from '../Components/PageHero';
import { 
  RefreshCcw, ShieldCheck, AlertCircle, 
  ClipboardList, CreditCard, Scale, HelpCircle 
} from 'lucide-react';

const RefundPolicy = () => {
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
        title="Refund & Cancellation Policy"
        subtitle="SEBI Mandated Fair Treatment & Refund Framework"
        backgroundImage="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop"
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
            
            {/* CARD 1: Core Commitment & Philosophy */}
            <motion.div 
              className="lg:col-span-7 p-8 sm:p-10 bg-[#090f22] text-white rounded-[2.5rem] border border-white/10 relative overflow-hidden group shadow-xl"
              variants={itemVariants}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/20 blur-[60px]" />
              <HelpCircle size={32} className="text-cyan-400 mb-6" />
              <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2 font-bold">Our Philosophy</h3>
              <h4 className="text-2xl font-bold mb-4">Service Commitment & No Guaranteed Returns</h4>
              <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
                <p>
                  Research Investment is committed to providing objective, data-backed research. However, clients must recognize that <span className="text-white font-bold">we do not offer assured returns or a 100% win-rate guarantee on any research calls.</span>
                </p>
                <p>
                  If for any reason you have concerns regarding strategy delivery, you may contact our compliance officer to discuss risk alignment and execution parameters.
                </p>
              </div>
            </motion.div>

            {/* CARD 2: All Sales Final */}
            <motion.div 
              className="lg:col-span-5 p-8 bg-[#0b1224] border border-white/10 rounded-[2rem] shadow-xl flex flex-col justify-between"
              variants={itemVariants}
            >
              <div>
                <AlertCircle size={28} className="text-amber-400 mb-6" />
                <h4 className="text-lg font-bold text-white mb-2">General Subscription Conditions</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  Before subscribing to any research service, clients must ensure that the advisory frequency, risk profile, and recommended capital parameters match their investment profile.
                </p>
              </div>
              <div className="p-4 bg-white/[0.03] border border-white/[0.06] rounded-xl text-xs text-slate-400 font-mono">
                Terms mapped under SEBI (Research Analysts) Regulations, 2014.
              </div>
            </motion.div>

            {/* CARD 3: SEBI Suspension Protections */}
            <motion.div 
              className="lg:col-span-6 p-8 bg-[#0b1224] border border-white/10 rounded-[2rem] shadow-xl relative overflow-hidden"
              variants={itemVariants}
            >
              <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center text-cyan-400 mb-6">
                <ShieldCheck size={24} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Regulatory Suspension Protections</h4>
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>Research Investment maintains active SEBI registration (INH000009427).</p>
                <p className="text-emerald-400 font-bold font-mono">
                  In case of suspension or cancellation of SEBI registration for over 60 days, subscription fees shall be refunded to clients on a strict pro-rata basis for the unexpired period.
                </p>
              </div>
            </motion.div>

            {/* CARD 4: Advance Fees & Premature Termination */}
            <motion.div 
              className="lg:col-span-6 p-8 bg-[#0b1224] border border-white/10 rounded-[2rem] shadow-xl"
              variants={itemVariants}
            >
              <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 mb-6">
                <CreditCard size={24} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Advance Fees & Termination Protocols</h4>
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>Advance fees are accepted only up to statutory periods specified by SEBI circulars (capped at <span className="font-bold text-white">one quarter</span>).</p>
                <p>In case of premature termination initiated by the firm or client due to regulatory cause, proportionate unexpired fees shall be processed within 15 working days.</p>
              </div>
            </motion.div>

            {/* CARD 5: Pre-payment Checklist */}
            <motion.div 
              className="lg:col-span-12 p-8 sm:p-10 bg-[#090f22] border border-white/10 rounded-[2.5rem] relative overflow-hidden"
              variants={itemVariants}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center relative z-10">
                <div className="md:col-span-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <ClipboardList className="text-cyan-400" size={24} />
                    <h4 className="text-xl font-black text-white">Pre-Payment Checklist</h4>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Clients are requested to review all statutory disclosures prior to payment.
                  </p>
                </div>
                
                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Confirm advisory duration and instrument segment.",
                    "Review SEBI Investor Charter and Complaints redressal.",
                    "Acknowledge that market investments carry risk.",
                    "Complete mandatory KYC & Risk Profiling."
                  ].map((item, idx) => (
                    <div key={idx} className="bg-white/[0.03] p-4 rounded-xl border border-white/[0.06] flex gap-3 items-start">
                      <RefreshCcw size={14} className="text-cyan-400 mt-1 shrink-0" />
                      <p className="text-xs font-medium text-slate-200">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default RefundPolicy;
