import React from 'react';
import { motion } from 'framer-motion';
import PageHero from '../Components/PageHero';
import {
  ShieldAlert, Fingerprint, Search, FileWarning,
  Users, Activity, CreditCard, BarChart3, Globe, ExternalLink
} from 'lucide-react';

const AMLPolicy = () => {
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
        title="Anti-Money Laundering (AML) Policy"
        subtitle="Frameworks and Verification Standards Aligned with PMLA, 2002"
        backgroundImage="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
      />

      {/* 2. CORE BENTO GRID CONTENT */}
      <section className="pb-16 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >

            {/* CARD 1: PMLA 2002 Core Framework */}
            <motion.div
              className="lg:col-span-8 p-8 sm:p-10 bg-[#090f22] text-white rounded-[2.5rem] border border-white/10 relative overflow-hidden group shadow-xl"
              variants={itemVariants}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-600/20 blur-[60px]" />
              <ShieldAlert size={32} className="text-cyan-400 mb-6" />
              <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2 font-bold">Regulatory Framework</h3>
              <h4 className="text-2xl font-bold mb-4">PMLA 2002 Compliance</h4>
              <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
                <p>
                  Research Investment adheres strictly to the Prevention of Money Laundering Act, 2002 (PMLA) and the rules and regulations issued by SEBI from time to time.
                </p>
                <p>
                  Our internal policies and procedures are designed to prevent money laundering and terrorist financing, ensuring full compliance with regulatory norms.
                </p>
              </div>
            </motion.div>

            {/* CARD 2: Mandatory Client Identification */}
            <motion.div
              className="lg:col-span-4 p-8 bg-[#0b1224] border border-white/10 rounded-[2rem] shadow-xl flex flex-col justify-between"
              variants={itemVariants}
            >
              <div>
                <Fingerprint size={28} className="text-cyan-400 mb-6" />
                <h4 className="text-lg font-bold text-white mb-2">Client Identification</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  Before onboarding any client, we collect verifiable identity documents (PAN and Aadhaar) to ensure customer due diligence (CDD).
                </p>
              </div>
              <div className="p-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-xs text-slate-400 font-mono">
                Mandatory KYC Verification for all fee-paying participants.
              </div>
            </motion.div>

            {/* CARD 3: Suspicious Transaction Monitoring */}
            <motion.div
              className="lg:col-span-6 p-8 bg-[#0b1224] border border-white/10 rounded-[2rem] shadow-xl"
              variants={itemVariants}
            >
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-400 mb-6">
                <Search size={22} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Transaction Monitoring</h4>
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>All subscription payments must originate from verified bank accounts registered in the name of the client.</p>
                <p className="text-amber-400 font-bold">Third-party payments or cash deposits are strictly prohibited and immediately flagged for audit.</p>
              </div>
            </motion.div>

            {/* CARD 4: Record Retention */}
            <motion.div
              className="lg:col-span-6 p-8 bg-[#0b1224] border border-white/10 rounded-[2rem] shadow-xl"
              variants={itemVariants}
            >
              <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 mb-6">
                <FileWarning size={22} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Statutory Record Retention</h4>
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>Client onboarding records, KYC documents, and payment transaction logs are retained securely for a minimum period of 5 years as prescribed under SEBI guidelines.</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default AMLPolicy;
