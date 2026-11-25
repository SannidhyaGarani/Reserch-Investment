import React from 'react';
import { motion } from 'framer-motion';
import PageHero from '../Components/PageHero';
import { 
  FileText, ShieldCheck, UserCheck, AlertOctagon, 
  Info, Scale, Cpu, Mail, Phone 
} from 'lucide-react';

const TermsAndConditions = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <main id="main-content" className="bg-[#050814] min-h-screen text-slate-100 pb-20">
      
      {/* 1. HERO SECTION */}
      <PageHero 
        title="Terms & Conditions"
        subtitle="Operational Framework of Research Services Provided by Research Investment"
        backgroundImage="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop"
      />

      {/* 2. DISCIPLINARY & ASSOCIATE STATUS */}
      <section className="mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Disciplinary History */}
          <motion.div variants={itemVariants} className="lg:col-span-8 p-8 bg-[#0b1224] border border-white/10 rounded-[2rem] shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400"><ShieldCheck size={24}/></div>
              <h2 className="text-2xl font-bold text-white">Disciplinary History</h2>
            </div>
            <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <p>No penalties or directions have been issued by SEBI under the SEBI Act against the Research Analyst relating to research services provided by Research Investment.</p>
              <p>There are no pending material litigations, legal proceedings, or disciplinary investigations initiated by any regulatory authority against Research Investment or its employees.</p>
            </div>
          </motion.div>

          {/* Details of Associates */}
          <motion.div variants={itemVariants} className="lg:col-span-4 p-8 bg-[#090f22] border border-white/10 text-white rounded-[2rem] shadow-xl relative overflow-hidden">
             <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <UserCheck size={24} className="text-cyan-400"/>
                <h2 className="text-2xl font-bold">Associates</h2>
              </div>
              <p className="text-slate-300 text-sm">Currently, Research Investment has <span className="text-cyan-400 font-bold text-lg block mt-2">Zero Associates.</span></p>
             </div>
             <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-cyan-600/20 blur-3xl pointer-events-none" />
          </motion.div>

          {/* 3. DISCLOSURES SECTION */}
          <motion.div variants={itemVariants} className="lg:col-span-12 p-8 sm:p-10 bg-[#0b1224] border border-white/10 rounded-[2.5rem] shadow-xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400"><Info size={24}/></div>
              <h2 className="text-2xl font-bold text-white">Regulatory Disclosures</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {[
                "Research Investment may have financial interest or beneficial ownership in recommended securities (disclosed at time of advice).",
                "No actual or potential conflicts of interest with issuers of products/securities.",
                "No compensation received from subject companies in the past 12 months.",
                "No investment banking, merchant banking, or brokerage services provided to subject companies in the past year.",
                "Research Investment analysts have not served as an officer, director, or employee of the subject company.",
                "Research Investment has not been engaged in market making activity for the subject company."
              ].map((text, i) => (
                <div key={i} className="flex gap-4 items-start border-b border-white/[0.06] pb-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 4. THE MOST IMPORTANT TERMS */}
          <motion.div variants={itemVariants} className="lg:col-span-12 space-y-6 pt-4">
            <div className="flex items-center gap-3 px-2">
              <AlertOctagon className="text-amber-400" />
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">Most Important Terms</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-rose-500/[0.08] border border-rose-500/20 rounded-3xl">
                <h4 className="text-base font-bold text-rose-300 mb-2">No Demat / Trade Execution</h4>
                <p className="text-xs text-rose-200/80 leading-relaxed">
                  Research Investment never executes trades on your behalf. Never share bank or broker credentials or OTPs with any individual.
                </p>
              </div>

              <div className="p-6 bg-amber-500/[0.08] border border-amber-500/20 rounded-3xl">
                <h4 className="text-base font-bold text-amber-300 mb-2">No Profit Sharing</h4>
                <p className="text-xs text-amber-200/80 leading-relaxed">
                  We operate strictly on fixed upfront subscription fees. We do not engage in profit-sharing, percentage cut, or PMA models.
                </p>
              </div>

              <div className="p-6 bg-emerald-500/[0.08] border border-emerald-500/20 rounded-3xl">
                <h4 className="text-base font-bold text-emerald-300 mb-2">Official SMS Broadcast</h4>
                <p className="text-xs text-emerald-200/80 leading-relaxed">
                  Research recommendations are delivered via registered SMS/app channels only. We never provide tips via Telegram or personal WhatsApp.
                </p>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </section>

    </main>
  );
};

export default TermsAndConditions;
