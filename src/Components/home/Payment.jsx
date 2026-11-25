import React, { useState } from "react";
import {
  Copy, CheckCircle2, Lock, ShieldCheck, 
  Building2, QrCode, Smartphone, ArrowRight,
  Check, AlertCircle, Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PaymentSection = () => {
  const [copied, setCopied] = useState(null);

  const bankDetails = {
    accountName: "RESEARCH INVESTMENT",
    accountNumber: "50200116853029",
    ifsc: "HDFC0006155",
    bankName: "HDFC Bank, Nipaniya Branch",
    upiId: "researchinvestment.ra@validhdfc",
  };

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(field);
      setTimeout(() => setCopied(null), 2200);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  return (
    <section id="payment" className="py-24 bg-[#060a17] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 cyber-grid-dense opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Lock size={14} />
            <span>Authorized Corporate Payment Gateway</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Secure Activation For <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Institutional Research Desks.
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            All subscription payments are strictly routed through verified SEBI-compliant corporate bank accounts. We do not accept cash or personal account transfers under any circumstance.
          </p>
        </div>

        {/* Copy Notification Toast */}
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-24 right-6 z-50 px-5 py-3 rounded-2xl bg-emerald-500 text-slate-950 font-mono text-xs font-black shadow-2xl flex items-center gap-2"
            >
              <CheckCircle2 size={16} />
              <span>Copied {copied} to clipboard!</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Method 1: UPI QR Scanner Terminal */}
          <div className="lg:col-span-5 rounded-[2.5rem] bg-[#0b1224]/90 border border-white/10 p-8 backdrop-blur-2xl flex flex-col justify-between shadow-2xl relative group">
            <div className="absolute top-0 right-0 w-44 h-44 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Smartphone size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Instant UPI Scanner</h3>
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Zero Transaction Fee</p>
                </div>
              </div>

              {/* QR Container with Cyber Scanner Corners */}
              <div className="relative mx-auto max-w-[280px] aspect-square rounded-3xl bg-white p-5 shadow-2xl overflow-hidden mb-6">
                {/* Laser scanline */}
                <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 opacity-70 animate-laser pointer-events-none"></div>
                
                <img
                  src="/img/upi-qr.png"
                  alt="Research Investment Official UPI QR Code"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    // Fallback visual if image path is different
                    e.target.style.display = 'none';
                  }}
                />

                {/* Corner crosshairs */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-blue-600 pointer-events-none"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-blue-600 pointer-events-none"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-blue-600 pointer-events-none"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-blue-600 pointer-events-none"></div>
              </div>

              {/* UPI ID Copy Bar */}
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-between gap-2">
                <div className="overflow-hidden">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Verified Corporate VPA</span>
                  <span className="text-xs font-mono font-bold text-cyan-400 truncate block">
                    {bankDetails.upiId}
                  </span>
                </div>
                <button
                  onClick={() => handleCopy(bankDetails.upiId, "UPI ID")}
                  className="p-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500 hover:text-black border border-cyan-500/20 text-cyan-400 transition-all shrink-0 cursor-pointer"
                  title="Copy UPI ID"
                >
                  <Copy size={16} />
                </button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-center gap-2 text-xs text-slate-400 font-mono">
              <ShieldCheck size={14} className="text-emerald-400" />
              <span>GPay • PhonePe • Paytm • BHIM Verified</span>
            </div>
          </div>

          {/* Method 2: Verified Corporate Bank Details */}
          <div className="lg:col-span-7 rounded-[2.5rem] bg-[#0b1224]/90 border border-white/10 p-8 sm:p-10 backdrop-blur-2xl flex flex-col justify-between shadow-2xl relative">
            <div className="absolute top-0 right-0 w-44 h-44 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="space-y-6">
              <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Building2 size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Direct NEFT / RTGS / IMPS</h3>
                    <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">HDFC Corporate Banking</p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
                  <Check size={14} />
                  <span>SEBI Designated Account</span>
                </div>
              </div>

              {/* Detail Rows */}
              <div className="space-y-3">
                {[
                  { label: "Account Beneficiary Name", val: bankDetails.accountName, key: "Account Name" },
                  { label: "Account Number", val: bankDetails.accountNumber, key: "Account Number", mono: true },
                  { label: "IFSC Code", val: bankDetails.ifsc, key: "IFSC Code", mono: true },
                  { label: "Bank & Branch", val: bankDetails.bankName, key: "Bank Name" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/10 transition-colors flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider block mb-0.5">
                        {item.label}
                      </span>
                      <span className={`text-sm sm:text-base font-bold text-white ${item.mono ? 'font-mono text-cyan-300' : ''}`}>
                        {item.val}
                      </span>
                    </div>

                    <button
                      onClick={() => handleCopy(item.val, item.key)}
                      className="p-2 rounded-xl bg-white/[0.04] hover:bg-cyan-500 hover:text-black border border-white/[0.08] text-slate-400 transition-all shrink-0 cursor-pointer"
                      title={`Copy ${item.key}`}
                    >
                      <Copy size={15} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Compliance Notice */}
              <div className="p-4 rounded-2xl bg-amber-500/[0.06] border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-amber-400 uppercase font-mono tracking-wider">
                  <AlertCircle size={14} />
                  <span>Mandatory Statutory Compliance:</span>
                </div>
                <p>
                  After completing the transfer, please share the transaction reference / UTR via WhatsApp or Email along with your PAN card details to instantly trigger KYC verification and advisory desk activation.
                </p>
              </div>

            </div>

            <div className="mt-6 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <a
                href="https://wa.me/919098693674?text=Hi%20Research Investment%20Research,%20I%20have%20completed%20the%20payment%20transfer."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30"
              >
                <span>SHARE PAYMENT PROOF ON WHATSAPP</span>
                <ArrowRight size={14} />
              </a>

              <span className="text-[11px] font-mono text-slate-400">
                Support Helpline: +91 90986 93674
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PaymentSection;
