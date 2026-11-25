import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../Firebase';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowUpRight, Zap, Target, Coins, BarChart3, ShieldCheck, Sparkles } from 'lucide-react';
import PageHero from '../Components/PageHero';

const DEFAULT_SERVICES = [
  {
    id: "index-options",
    title: "Index Options Precision",
    shortDesc: "High-probability intraday setups on NIFTY & BANK NIFTY based on institutional order flow, volume profiles, and Greek shifts.",
    risk: "High Alpha (Defined Risk)",
    horizon: "Intraday (Exit before 3:15 PM)",
    rr: "1:2.4 R:R"
  },
  {
    id: "equity-cash",
    title: "Equity Cash & Delivery",
    shortDesc: "Calculated swing and positional research for fundamental wealth growth. Zero leverage risk, pure multi-day upside setups.",
    risk: "Controlled / Low-Moderate",
    horizon: "2 - 15 Trading Days",
    rr: "1:2.8 R:R"
  },
  {
    id: "stock-options",
    title: "Stock Options Momentum",
    shortDesc: "Directional breakouts in high-beta F&O stocks with strict stop-losses and targeted multi-target profit booking strategies.",
    risk: "Dynamic Alpha",
    horizon: "1 - 3 Days (Expiry Aligned)",
    rr: "1:2.5 R:R"
  },
  {
    id: "index-futures",
    title: "Index & Stock Futures",
    shortDesc: "Momentum tracking for directional derivative traders looking to capitalize on aggressive trend days and institutional block sweeps.",
    risk: "High Conviction",
    horizon: "Intraday & Positional",
    rr: "1:2.2 R:R"
  }
];

const Services = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const q = query(collection(db, 'services'), orderBy('indexNumber', 'asc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (data.length > 0) {
          setServices(data);
        } else {
          setServices(DEFAULT_SERVICES);
        }
      } catch (error) {
        console.error("Error fetching services:", error);
        setServices(DEFAULT_SERVICES);
      }
    };

    fetchServices();
  }, []);

  return (
    <main id="main-content" className="bg-[#050814] min-h-screen text-slate-100">
      <PageHero
        title="Institutional Research Desks"
        subtitle="SEBI Regulated Advisory Modules"
        backgroundImage="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Intro Banner */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-[#090f22] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block mb-1">
              Advisory Architecture
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Strict Risk Parameters • Defined Stop-Loss • Official SMS Broadcast
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Every recommendation includes precise entry zone, stop loss, and multi-target targets to ensure risk discipline.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold shrink-0">
            <ShieldCheck size={16} />
            <span>INH000009427</span>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-[2rem] bg-[#0b1224]/90 border border-white/[0.08] hover:border-cyan-500/40 p-8 backdrop-blur-2xl transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(6,182,212,0.15)] hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                    <Target size={24} />
                  </div>
                  <div className="p-2 rounded-full border border-white/[0.08] group-hover:border-cyan-400 text-slate-500 group-hover:text-cyan-400 transition-colors">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-3">
                  {service.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                  {service.shortDesc}
                </p>

                <div className="space-y-2 py-4 border-t border-b border-white/[0.06] text-xs font-mono text-slate-400">
                  <div className="flex justify-between">
                    <span>Target Risk-Reward:</span>
                    <span className="text-cyan-400 font-bold">{service.rr || "1:2.4 R:R"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time Horizon:</span>
                    <span className="text-slate-200">{service.horizon || "Intraday"}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <Link
                  to={`/services/${service.id}`}
                  className="w-full py-3.5 rounded-xl bg-white/[0.04] hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 text-slate-200 hover:text-white border border-white/10 hover:border-transparent font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <span>VIEW STRATEGY & PRICING</span>
                  <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </main>
  );
};

export default Services;
