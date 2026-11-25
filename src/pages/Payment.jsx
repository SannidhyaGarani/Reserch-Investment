import React from 'react';
import PaymentSection from '../Components/home/Payment';
import PageHero from '../Components/PageHero';
import { motion } from 'framer-motion';
import { ShieldCheck, MessageCircle, Mail, HelpCircle, Lock } from 'lucide-react';

const Payment = () => {
  return (
    <main id="main-content" className="min-h-screen bg-[#050814] text-slate-100">
      <PageHero 
        title="Corporate Payment Gateway" 
        subtitle="SEBI Designated Accounts" 
        backgroundImage="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=2070&auto=format&fit=crop"
      />

      <PaymentSection />

      {/* Support & Verification Guarantee */}
      <section className="py-20 bg-[#060a17] border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
            <HelpCircle size={14} />
            <span>Dedicated Payment Assistance</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-white">Need Immediate Payment Assistance?</h3>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            If you need an official tax invoice, company GST details, or help with NEFT/RTGS verification, reach out to our desk.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a 
              href="https://wa.me/919098693674?text=Hi%20Research Investment%20Research,%20I%20need%20help%20with%20payment%20activation." 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold rounded-xl transition-all shadow-lg shadow-emerald-600/20 flex items-center gap-2"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Payment Desk</span>
            </a>
            
            <a 
              href="mailto:support@researchinvestment.com"
              className="px-8 py-3.5 bg-white/[0.06] hover:bg-white/10 text-white font-mono text-xs font-bold rounded-xl border border-white/10 transition-all flex items-center gap-2"
            >
              <Mail size={16} />
              <span>Email Official Support</span>
            </a>
          </div>

          <div className="pt-6 flex items-center justify-center gap-2 text-xs font-mono text-slate-500">
            <Lock size={12} className="text-emerald-400" />
            <span>Strict SEBI compliance: All payments credited exclusively to RESEARCH INVESTMENT corporate account.</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Payment;
