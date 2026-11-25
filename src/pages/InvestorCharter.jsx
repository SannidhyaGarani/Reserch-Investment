import React from 'react';
import PageHero from '../Components/PageHero';
import { motion } from 'framer-motion';
import {
  Shield, Target, Eye, BookOpen, Briefcase,
  Scale, MessageSquare, Bell, CheckCircle2,
  XCircle, AlertTriangle, ArrowRight, MapPin, Phone, Mail
} from 'lucide-react';

const InvestorCharter = () => {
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
      <PageHero
        title="Investor Charter"
        subtitle="Your Rights & Our Responsibilities under SEBI Regulations"
        backgroundImage="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop"
      />

      {/* 1. Vision & Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Vision */}
            <motion.div
              variants={itemVariants}
              className="p-8 sm:p-10 rounded-[2.5rem] bg-[#090f22] border border-white/10 text-white relative overflow-hidden group shadow-xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-600/20 blur-[60px]" />
              <Eye size={32} className="text-cyan-400 mb-6" />
              <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2 font-bold">Our Vision</h3>
              <p className="text-2xl font-bold leading-relaxed text-white">
                Invest with knowledge & safety.
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div
              variants={itemVariants}
              className="p-8 sm:p-10 rounded-[2.5rem] bg-[#0b1224] border border-white/10 text-white shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 blur-[50px]" />
              <Target size={32} className="text-blue-400 mb-6" />
              <h3 className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-2 font-bold">Our Mission</h3>
              <p className="text-sm sm:text-base font-normal text-slate-300 leading-relaxed">
                Every investor should be able to invest in right investment products based on their needs, manage and monitor them to meet their goals, access reports and enjoy financial wellness.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. BUSINESS TRANSACTED & SERVICES PROVIDED */}
      <section className="py-20 bg-[#060a17] border-t border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column */}
            <motion.div
              className="lg:col-span-5 space-y-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="sticky top-28">
                <p className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase mb-2">Section B</p>
                <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Business <br />Transacted</h2>
                <p className="text-slate-400 text-sm max-w-sm mb-8 leading-relaxed">
                  Core operations and obligations of the Research Analyst with respect to retail market participants.
                </p>

                <div className="p-6 bg-[#0b1224] rounded-2xl border border-white/10 flex gap-4 items-center">
                  <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center text-cyan-400 shrink-0">
                    <Briefcase size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Strictly Independent</p>
                    <p className="text-xs text-slate-400">Unbiased, objective data views on Indian securities.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column */}
            <motion.div
              className="lg:col-span-7 space-y-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                "To publish research report based on the research activities of the RA.",
                "To provide an independent unbiased view on securities.",
                "To offer unbiased recommendations, disclosing financial interests in recommended securities.",
                "To provide research recommendations, based on analysis of publicly available information and observations.",
                "To conduct an audit annually.",
                "To ensure that all advertisements are in adherence to the Advertisement Code for Research Analysts.",
                "To maintain records of interactions with all clients including prospective clients."
              ].map((text, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="p-4 bg-[#0b1224] border border-white/[0.06] rounded-2xl flex gap-3 text-sm text-slate-300"
                >
                  <span className="text-cyan-400 font-mono font-bold text-xs shrink-0 mt-0.5">0{idx + 1}.</span>
                  <p className="text-xs sm:text-sm">{text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <hr className="my-20 border-white/[0.08]" />

          {/* Services Provided Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              className="lg:col-span-4 space-y-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase mb-2">Section C</p>
              <h2 className="text-3xl font-black text-white">Services Provided</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Outlining operational standards for seamless client onboarding and strictly fair statutory disclosures.
              </p>
            </motion.div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-[#0b1224] border border-white/10 rounded-3xl md:col-span-2 space-y-3">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-400" /> Client Onboarding Protocols
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300 font-medium">
                  <li className="flex gap-2 items-start"><CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" /> Sharing of terms and conditions of research services.</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" /> Completing mandatory KYC of fee paying clients.</li>
                </ul>
              </div>

              <div className="p-6 bg-[#0b1224] border border-white/10 rounded-3xl md:col-span-2 space-y-3">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-400" /> Disclosures & Ethics
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300 font-medium">
                  <p className="flex gap-2 items-start"><CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" /> Disclose all material information for informed decisions.</p>
                  <p className="flex gap-2 items-start"><CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" /> Disclose extent of Artificial Intelligence tools used.</p>
                  <p className="flex gap-2 items-start"><CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" /> Treat all clients with honesty, integrity & no discrimination.</p>
                  <p className="flex gap-2 items-start"><CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" /> Maintain high data privacy rights and full confidentiality.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GRIEVANCE REDRESSAL MECHANISM */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">Section D</p>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Grievance Redressal Mechanism</h2>
            <p className="text-slate-400 text-sm">
              We resolve any discrepancies promptly. If a query arises, here are the structured statutory steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 bg-[#0b1224] border border-white/10 rounded-3xl relative">
              <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full mb-4 inline-block">Level 01</span>
              <MessageSquare className="text-cyan-400 mb-4" size={26} />
              <h4 className="text-lg font-bold text-white mb-2">Reach Out to RA</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Approach the concerned Research Analyst directly. Grievances will be addressed immediately, or definitely within 21 days of receipt.
              </p>
            </div>

            <div className="p-8 bg-[#0b1224] border border-white/10 rounded-3xl relative">
              <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full mb-4 inline-block">Level 02</span>
              <Scale className="text-cyan-400 mb-4" size={26} />
              <h4 className="text-lg font-bold text-white mb-2">SCORES 2.0 or RAASB</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                If not satisfied, file a complaint on SEBI's SCORES 2.0 portal or directly email RAASB for structured regulatory intervention.
              </p>
            </div>

            <div className="p-8 bg-[#090f22] border border-cyan-500/30 rounded-3xl relative shadow-[0_0_30px_rgba(6,182,212,0.15)]">
              <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full mb-4 inline-block">Level 03</span>
              <Shield className="text-emerald-400 mb-4" size={26} />
              <h4 className="text-lg font-bold text-white mb-2">SMARTODR Platform</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Opt to file the complaint on the SMARTODR platform for resolutions driven through transparent online conciliation or arbitration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. RIGHTS & DO'S & DON'TS */}
      <section className="py-20 bg-[#060a17] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Rights */}
            <div className="space-y-6">
              <div>
                <p className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase mb-2">Section E</p>
                <h3 className="text-2xl font-black text-white">Rights of Investors</h3>
              </div>

              <div className="space-y-2.5">
                {[
                  "Right to Privacy and Confidentiality",
                  "Right to Transparent Practices and Fair Treatment",
                  "Right to Adequate Information and Continuing Disclosures",
                  "Right to Fair & True Advertisements",
                  "Right to Awareness about Service Parameters and Turnaround Times",
                  "Right to be Heard and have Satisfactory Grievance Redressal",
                  "Right to Exit from Financial products or services according to agreed terms",
                  "Right to access services in a suitable manner even if differently abled"
                ].map((right, idx) => (
                  <div key={idx} className="flex gap-3 items-center p-3.5 bg-[#0b1224] rounded-xl border border-white/[0.06] text-xs text-slate-300">
                    <CheckCircle2 size={16} className="text-cyan-400 shrink-0" />
                    <span>{right}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Do's & Don'ts */}
            <div className="space-y-6">
              <div>
                <p className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase mb-2">Section F</p>
                <h3 className="text-2xl font-black text-white">Do's & Don'ts</h3>
              </div>

              <div className="p-6 bg-[#0b1224] border border-emerald-500/20 rounded-3xl space-y-3">
                <h4 className="font-bold text-emerald-400 text-sm">The Do's</h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex gap-2 items-start"><CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Always deal with SEBI Registered Research Analysts.</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Pay Research Analysts through secure banking channels only.</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Clear all doubts before acting on recommendations.</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Inform SEBI about RAs offering assured returns.</li>
                </ul>
              </div>

              <div className="p-6 bg-[#0b1224] border border-rose-500/20 rounded-3xl space-y-3">
                <h4 className="font-bold text-rose-400 text-sm">The Don'ts</h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex gap-2 items-start"><XCircle size={14} className="text-rose-500 shrink-0 mt-0.5" /> Do not provide funds for investment to the Research Analyst.</li>
                  <li className="flex gap-2 items-start"><XCircle size={14} className="text-rose-500 shrink-0 mt-0.5" /> Don't fall prey to luring advertisements or market rumors.</li>
                  <li className="flex gap-2 items-start"><XCircle size={14} className="text-rose-500 shrink-0 mt-0.5" /> Do not get attracted to limited period discounts or gifts.</li>
                  <li className="flex gap-2 items-start"><XCircle size={14} className="text-rose-500 shrink-0 mt-0.5" /> Do not share trading/bank login credentials or passwords.</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default InvestorCharter;
