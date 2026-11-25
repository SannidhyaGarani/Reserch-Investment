import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ShieldAlert, ShieldCheck, Mail, Phone, MessageSquare, AlertCircle, Info } from 'lucide-react';
import PageHero from '../Components/PageHero';

const Alerts = () => {
  const points = [
    {
      icon: <MessageSquare className="text-cyan-400" />,
      title: "Official SMS Communication Only",
      description: "Our service delivery is strictly via official SMS only. Research Investment does not use WhatsApp, Telegram, or any other social media platforms for research tips."
    },
    {
      icon: <ShieldAlert className="text-amber-400" />,
      title: "Verify SEBI Credentials",
      description: "Always verify our SEBI Registration details (INH000009427) directly on the SEBI official website before entering into any advisory transaction."
    },
    {
      icon: <AlertCircle className="text-rose-400" />,
      title: "Authorized Corporate Accounts",
      description: "We never authorize any individual to collect payments in personal UPI or bank accounts. All transactions must be made only through our official company channels."
    }
  ];

  return (
    <main id="main-content" className="bg-[#050814] min-h-screen text-slate-100 pb-24">
      <PageHero 
        title="Fraud Prevention & Impersonation Alert" 
        subtitle="Protecting Retail Investors Against Illegitimate Scammers"
        backgroundImage="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          {/* Main Warning Card */}
          <div className="bg-rose-500/[0.06] border border-rose-500/20 rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden backdrop-blur-xl">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <AlertTriangle size={200} />
            </div>
            
            <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-mono font-bold uppercase tracking-wider">
                <ShieldAlert size={14} /> Critical Security Notice
              </div>
              
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">Be Aware of Impersonation Frauds</h2>
              
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  It has been brought to our attention that some fraudulent individuals and unauthorized Telegram channels are misusing our 
                  <span className="text-cyan-400 font-mono font-bold ml-1">SEBI Registration Number (INH000009427)</span>, 
                  including our brand identity, PAN cards, and forged certificates to deceive retail traders with promises of guaranteed returns.
                </p>
                <p>
                  Please be informed that these malicious entities are <span className="text-white underline decoration-rose-500 font-bold">in no way connected to Research Investment</span>. We do not operate tip channels or promise assured returns.
                </p>
                <div className="border-l-4 border-cyan-400 pl-4 py-2 bg-white/[0.02] text-slate-200 text-xs sm:text-sm font-mono rounded-r-xl">
                  "Research Investment disclaims all liability for transactions carried out on unauthorized personal UPI accounts, crypto addresses, or third-party apps."
                </div>
              </div>
            </div>
          </div>

          {/* Protection Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {points.map((point, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#0b1224] border border-white/10 p-6 sm:p-8 rounded-3xl hover:border-cyan-500/40 transition-colors"
              >
                <div className="w-12 h-12 bg-white/[0.04] border border-white/[0.08] rounded-2xl flex items-center justify-center mb-6">
                  {point.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{point.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{point.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Report Section */}
          <div className="bg-[#0b1224] border border-white/10 rounded-[2.5rem] p-8 sm:p-12 text-center backdrop-blur-2xl">
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-cyan-400 mx-auto shadow-xl shadow-cyan-500/10">
                <ShieldCheck size={32} />
              </div>
              
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">Report Suspicious Activity</h2>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  If someone contacts you on Telegram or WhatsApp claiming to be Research Investment and asks for money in personal accounts or offers profit sharing, report it immediately:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex flex-col items-center gap-1.5">
                  <Phone size={18} className="text-cyan-400" />
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Compliance Hotline</p>
                  <p className="text-sm font-mono font-bold text-white">+91 90986 93674</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex flex-col items-center gap-1.5">
                  <Mail size={18} className="text-cyan-400" />
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Official Support</p>
                  <p className="text-sm font-mono font-bold text-white">support@researchinvestment.com</p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono">
                <Info size={16} />
                <span>Verify SEBI RA Status on: sebi.gov.in (INH000009427)</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default Alerts;
