import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../Firebase';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowUpRight, Target, Sparkles } from 'lucide-react';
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
    <main id="main-content" className="m-section-default min-h-screen">
      <PageHero
        title="Institutional Research Desks"
        subtitle="SEBI Regulated Research Analyst Modules"
        backgroundImage="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">

        {/* Intro Banner */}
        <div className="mb-12 p-6 sm:p-8 rounded-[24px] m-card-ice flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#0D9488] block mb-1">
              Curated Quantitative Models
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
              Select a Desk Aligned With Your Capital &amp; Risk Horizon
            </h2>
          </div>

          <Link
            to="/contact"
            className="px-5 py-3 rounded-[14px] m-btn-teal text-xs inline-flex items-center gap-2 shrink-0"
          >
            <Sparkles size={14} />
            <span>Need Recommendation? Ask Desk</span>
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id || index}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-[24px] m-card-soft m-top-accent p-7 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2EB2B6] to-[#6E74E6] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Target size={22} />
                  </div>
                  <div
                    className="p-2 rounded-full border group-hover:border-[#2EB2B6] group-hover:text-[#0D9488] transition-colors"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                  >
                    <ArrowUpRight size={17} />
                  </div>
                </div>

                <h3
                  className="text-xl font-extrabold font-barlow group-hover:text-[#0D9488] transition-colors mb-2.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm leading-relaxed mb-5 line-clamp-3" style={{ color: 'var(--text-muted)' }}>
                  {service.shortDesc}
                </p>

                <div
                  className="space-y-2 py-3.5 border-t border-b text-xs"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--text-muted)' }}>Target Risk-Reward:</span>
                    <span className="text-[#0D9488] font-mono-num font-bold">{service.rr || "1:2.4 R:R"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--text-muted)' }}>Time Horizon:</span>
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{service.horizon || "Intraday"}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  to={`/services/${service.id}`}
                  className="w-full py-3 rounded-[14px] m-btn-ink hover:bg-[#2EB2B6] text-xs flex items-center justify-center gap-2 group/btn"
                >
                  <span>View Strategy &amp; Pricing</span>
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
