import React from 'react';
import { motion } from 'framer-motion';
import PageHero from '../Components/PageHero';
import {
  ShieldCheck, Lock, HardDrive, BellRing,
  Smartphone, MessageSquareHeart, UserCheck, Scale
} from 'lucide-react';

const PrivacyPolicy = () => {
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
        title="Privacy Policy"
        subtitle="Confidentiality & Information Security Standards"
        backgroundImage="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop"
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

            {/* CARD 1: Core Commitment */}
            <motion.div
              className="lg:col-span-7 p-8 sm:p-10 bg-[#090f22] text-white rounded-[2.5rem] border border-white/10 relative overflow-hidden group shadow-xl"
              variants={itemVariants}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-600/20 blur-[60px]" />
              <Lock size={32} className="text-cyan-400 mb-6" />
              <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2 font-bold">Data Privacy Guarantee</h3>
              <h4 className="text-2xl font-bold mb-4">Zero Selling or Sharing of Personal Data</h4>
              <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
                <p>
                  At Research Investment, your personal information, mobile numbers, and transaction records are held in strict confidence. We never sell, lease, or monetize your contact details with external marketers, brokerages, or call centers.
                </p>
                <p>
                  Information collected during subscription is solely utilized for regulatory KYC verification, delivery of research reports via official SMS, and compliance auditing.
                </p>
              </div>
            </motion.div>

            {/* CARD 2: Security Encryption */}
            <motion.div
              className="lg:col-span-5 p-8 bg-[#0b1224] border border-white/10 rounded-[2rem] shadow-xl flex flex-col justify-between"
              variants={itemVariants}
            >
              <div>
                <ShieldCheck size={28} className="text-emerald-400 mb-6" />
                <h4 className="text-lg font-bold text-white mb-2">256-Bit SSL Protection</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  All transactions and inquiries submitted through our platform are transmitted over high-grade SSL/TLS encrypted connections.
                </p>
              </div>
              <div className="p-3 bg-white/[0.03] border border-white/[0.06] rounded-xl text-xs text-slate-400 font-mono">
                Compliant with IT Act, 2000 and SEBI Cybersecurity Guidelines.
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default PrivacyPolicy;
