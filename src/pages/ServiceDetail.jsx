import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../Firebase';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, CreditCard, ChevronRight, Zap, Target, 
  ShieldCheck, ChevronLeft, ArrowRight, Lock, Sparkles, Layers 
} from 'lucide-react';
import PageHero from '../Components/PageHero';

const ServiceDetail = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Fetch current service
        const docRef = doc(db, 'services', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setService(docSnap.data());
        } else {
          // Fallback if accessed via direct URL with default id
          setService({
            title: id.replace('-', ' ').toUpperCase(),
            shortDesc: "High conviction research with strict risk management parameters.",
            fullDesc: "This research service is designed to provide high-conviction market opportunities with clearly specified entry zones, stop losses, and multi-tier profit targets.\n\nOur analytical approach incorporates institutional volume profiles, order flow analysis, and momentum confirmation to deliver consistent risk-to-reward ratios.",
            features: [
              "Real-time SMS broadcast directly to your registered mobile number",
              "Defined entry price range with strict stop-loss",
              "Multi-target profit booking guidance (Target 1 & Target 2)",
              "Live market updates and exit notifications during active sessions",
              "Complete compliance with SEBI Research Analyst guidelines"
            ],
            pricing: [
              { plan: "Monthly Advisory", price: "₹9,999", duration: "30 Days", desc: "Best for active traders looking for monthly flexibility." },
              { plan: "Quarterly Alpha", price: "₹24,999", duration: "90 Days", desc: "Recommended for consistent capital compounding.", popular: true },
              { plan: "Annual Institutional", price: "₹74,999", duration: "365 Days", desc: "Maximum savings with priority senior analyst support." }
            ]
          });
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050814] flex items-center justify-center text-cyan-400 font-mono text-sm">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
          <span>SYNCING RESEARCH DOSSIER...</span>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-[#050814] flex flex-col items-center justify-center text-white px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Advisory Desk Not Found</h2>
        <Link to="/services" className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-mono text-xs">
          Return to Research Catalog
        </Link>
      </div>
    );
  }

  const pricingTiers = service.pricing || [
    { plan: "Monthly Access", price: "₹9,999", duration: "30 Days", desc: "Ideal for testing strategy confluence and risk parameters." },
    { plan: "Quarterly Desk", price: "₹24,999", duration: "90 Days", desc: "Most popular choice for active swing and derivative traders.", popular: true },
    { plan: "Annual Enterprise", price: "₹74,999", duration: "365 Days", desc: "Full calendar year access with dedicated onboarding." }
  ];

  return (
    <main id="main-content" className="bg-[#050814] min-h-screen text-slate-100 pb-24">
      <PageHero
        title={service.title}
        subtitle={service.shortDesc}
        backgroundImage={service.imageUrl || "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop"}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* Main Dossier Card */}
        <div className="rounded-[2.5rem] bg-[#0b1224]/90 border border-white/10 p-8 sm:p-12 backdrop-blur-2xl shadow-2xl space-y-12">
          
          {/* Header Stats */}
          <div className="flex flex-wrap items-center justify-between pb-8 border-b border-white/[0.08] gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              <span className="uppercase font-bold">SEBI RA Module: INH000009427</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
                Target R:R 1:2.4+
              </span>
              <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold">
                Official SMS Dispatch
              </span>
            </div>
          </div>

          {/* Strategy Overview */}
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-white">Strategy Architecture</h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-line font-normal">
              {service.fullDesc || service.shortDesc}
            </p>
          </div>

          {/* Key Execution Principles / Features */}
          <div className="space-y-6 pt-6 border-t border-white/[0.08]">
            <h3 className="text-xl font-bold text-white">Key Risk & Execution Safeguards</h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {(service.features || [
                "Defined entry range with predetermined hard stop-loss",
                "Two-tier profit targets (T1 and T2) with partial booking guidance",
                "Strict adherence to 1-2% max risk per position",
                "Real-time SMS broadcast direct to registered mobile"
              ]).map((feat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-start gap-3 text-sm text-slate-300"
                >
                  <CheckCircle2 size={18} className="text-cyan-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing & Activation Plans */}
          <div className="space-y-6 pt-6 border-t border-white/[0.08]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-black text-white">Advisory Subscriptions</h3>
                <p className="text-xs text-slate-400">Select your duration. Payments are 100% SEBI-compliant.</p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                <ShieldCheck size={14} />
                <span>Zero Hidden Fees</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {pricingTiers.map((tier, i) => (
                <div
                  key={i}
                  className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                    tier.popular
                      ? 'bg-gradient-to-b from-blue-900/40 via-[#0e1730] to-[#0a0f22] border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.2)]'
                      : 'bg-white/[0.02] border border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-cyan-400 text-slate-950 font-mono text-[10px] font-black uppercase tracking-widest shadow-md">
                      Most Popular
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-bold text-white">{tier.plan}</h4>
                      <p className="text-xs text-slate-400 mt-1">{tier.desc}</p>
                    </div>

                    <div className="pt-2">
                      <span className="text-3xl font-black font-mono text-cyan-300">{tier.price}</span>
                      <span className="text-xs font-mono text-slate-400 ml-1.5">/ {tier.duration}</span>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/[0.06]">
                    <Link
                      to="/payment"
                      className={`w-full py-3 rounded-xl font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        tier.popular
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/30 hover:shadow-cyan-500/40'
                          : 'bg-white/[0.06] hover:bg-white/10 text-slate-200'
                      }`}
                    >
                      <CreditCard size={14} />
                      <span>ACTIVATE VIA UPI / NEFT</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </main>
  );
};

export default ServiceDetail;
