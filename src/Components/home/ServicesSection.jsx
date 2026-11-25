import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../../Firebase';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, Target, Zap, BarChart3, 
  Coins, Activity, ShieldCheck, Layers, 
  ChevronRight, Sparkles, Sliders, TrendingUp
} from 'lucide-react';

// Default fallback services if Firestore has not seeded yet or is offline
const DEFAULT_SERVICES = [
  {
    id: "index-options",
    title: "Index Options Precision",
    shortDesc: "High-probability intraday signals on NIFTY & BANK NIFTY based on institutional order flow, volume profiles, and Greek shifts.",
    risk: "High Alpha (Defined Risk)",
    horizon: "Intraday (Exit by 3:15 PM)",
    rr: "1:2.4 R:R",
    category: "options"
  },
  {
    id: "equity-cash",
    title: "Equity Cash & Delivery",
    shortDesc: "Calculated swing and positional research for fundamental wealth growth. No leverage risk, pure multi-day upside setups.",
    risk: "Controlled / Low-Moderate",
    horizon: "2 - 15 Trading Days",
    rr: "1:2.8 R:R",
    category: "cash"
  },
  {
    id: "stock-options",
    title: "Stock Options Momentum",
    shortDesc: "Directional breakouts in high-beta F&O stocks with strict stop-losses and targeted multi-target profit booking strategies.",
    risk: "Dynamic Alpha",
    horizon: "1 - 3 Days (Expiry Aligned)",
    rr: "1:2.5 R:R",
    category: "options"
  },
  {
    id: "index-futures",
    title: "Index & Stock Futures",
    shortDesc: "Momentum tracking for directional derivative traders looking to capitalize on aggressive trend days and institutional block sweeps.",
    risk: "High Conviction",
    horizon: "Intraday & Positional",
    rr: "1:2.2 R:R",
    category: "futures"
  }
];

const getIcon = (title = '') => {
  const t = title.toLowerCase();
  if (t.includes('option')) return <Zap size={24} className="text-cyan-400" />;
  if (t.includes('cash') || t.includes('equity')) return <Coins size={24} className="text-emerald-400" />;
  if (t.includes('future')) return <TrendingUp size={24} className="text-blue-400" />;
  return <BarChart3 size={24} className="text-cyan-400" />;
};

const ServicesSection = () => {
  const [services, setServices] = useState([]);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const q = query(collection(db, "services"), orderBy("indexNumber", "asc"));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (data.length > 0) {
          setServices(data);
        } else {
          setServices(DEFAULT_SERVICES);
        }
      } catch (err) {
        console.error("Error loading services", err);
        setServices(DEFAULT_SERVICES);
      }
    };
    fetchServices();
  }, []);

  const filteredServices = services.filter(s => {
    if (filter === 'all') return true;
    const t = (s.title + ' ' + (s.category || '')).toLowerCase();
    if (filter === 'options') return t.includes('option');
    if (filter === 'cash') return t.includes('cash') || t.includes('equity');
    if (filter === 'futures') return t.includes('future');
    return true;
  });

  return (
    <section id="services" className="py-24 bg-[#060a17] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 cyber-grid-dense opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Layers size={14} />
              <span>Research Desks & Advisory Modules</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Institutional Research For <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Every Market Horizon.
              </span>
            </h2>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Transparent, data-backed setups formatted specifically for Indian retail traders seeking institutional risk management.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-white/[0.03] border border-white/[0.08] rounded-2xl backdrop-blur-xl">
            {[
              { id: 'all', label: 'All Desks' },
              { id: 'options', label: 'Derivatives & Options' },
              { id: 'cash', label: 'Equity Cash & Swing' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => (
            <motion.div
              key={service.id || idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              onClick={() => navigate(`/services/${service.id}`)}
              className="group relative rounded-[2rem] bg-[#0b1224]/90 border border-white/[0.08] hover:border-cyan-500/40 p-8 backdrop-blur-2xl transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(6,182,212,0.15)] hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer"
            >
              {/* Subtle top gradient */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-[2rem]"></div>

              <div>
                {/* Header Icon & Tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-500/30 transition-all duration-300">
                    {getIcon(service.title)}
                  </div>
                  <div className="p-2 rounded-full border border-white/[0.08] group-hover:border-cyan-400 text-slate-500 group-hover:text-cyan-400 transition-colors">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                {/* Title & Desc */}
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-3">
                  {service.title}
                </h3>
                
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                  {service.shortDesc || "Disciplined research setups with predefined entry, stop-loss, and multi-target guidance."}
                </p>

                {/* Telemetry Matrix */}
                <div className="space-y-2.5 py-4 border-t border-b border-white/[0.06] text-xs font-mono">
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Risk Profile:</span>
                    <span className="text-emerald-400 font-bold">{service.risk || "Calculated"}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Holding Time:</span>
                    <span className="text-slate-200">{service.horizon || "Intraday"}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Target Metric:</span>
                    <span className="text-cyan-400 font-bold">{service.rr || "1:2.4 R:R"}</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="mt-6 flex items-center justify-between text-xs font-mono font-bold text-cyan-400 group-hover:text-white transition-colors">
                <span>VIEW STRATEGY SPECS</span>
                <ChevronRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-900/20 via-[#0d1630] to-cyan-900/20 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 backdrop-blur-xl">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 hidden sm:flex">
              <Sparkles size={24} />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Need a customized institutional research desk?</h4>
              <p className="text-xs text-slate-400">Speak directly with our senior research analysts regarding your portfolio scope.</p>
            </div>
          </div>

          <Link
            to="/contact"
            className="px-6 py-3 rounded-xl bg-white/[0.08] hover:bg-cyan-500 hover:text-black border border-white/10 text-white font-mono text-xs font-bold transition-all shrink-0 cursor-pointer"
          >
            SCHEDULE DESK CONSULTATION
          </Link>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
