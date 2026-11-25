import React from "react";
import { TrendingUp, Users, ShieldCheck, BarChart3, Zap, Clock, Target } from "lucide-react";
import { motion } from "framer-motion";

const Stats = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const statsData = [
    {
      icon: BarChart3,
      value: "10+ Yrs",
      label: "Market Analysis Track Record",
      subtext: "Systematic index & equity models",
      color: "text-cyan-400",
      border: "hover:border-cyan-500/40",
      glow: "hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]"
    },
    {
      icon: ShieldCheck,
      value: "100%",
      label: "SEBI Compliance Standard",
      subtext: "Registration INH000009427",
      color: "text-emerald-400",
      border: "hover:border-emerald-500/40",
      glow: "hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]"
    },
    {
      icon: Target,
      value: "1 : 2.5+",
      label: "Target Risk-to-Reward Ratio",
      subtext: "Pre-defined entry & stop loss",
      color: "text-blue-400",
      border: "hover:border-blue-500/40",
      glow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]"
    },
    {
      icon: Zap,
      value: "< 5 Sec",
      label: "Direct Signal Broadcast",
      subtext: "Official verified SMS dispatch",
      color: "text-amber-400",
      border: "hover:border-amber-500/40",
      glow: "hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]"
    },
  ];

  return (
    <section className="py-20 bg-[#060a17] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {statsData.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className={`relative p-6 sm:p-8 rounded-3xl bg-[#0b1224]/80 border border-white/[0.08] ${stat.border} ${stat.glow} transition-all duration-300 backdrop-blur-xl flex flex-col justify-between group`}
              >
                {/* Micro corner accent */}
                <div className="absolute top-3 right-3 text-[9px] font-mono text-slate-600 font-bold">
                  0{index + 1}
                </div>

                <div>
                  <div className={`w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-6 ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={24} />
                  </div>

                  <div className="text-3xl sm:text-4xl font-black font-mono text-white tracking-tight mb-2">
                    {stat.value}
                  </div>

                  <div className="text-sm font-bold text-slate-200 mb-1">
                    {stat.label}
                  </div>

                  <p className="text-xs text-slate-400">
                    {stat.subtext}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  <span>Verified Metric</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
