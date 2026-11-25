import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Activity, ShieldCheck, Cpu } from 'lucide-react';

const StockPreloader = () => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 400);
          return 100;
        }
        return prev + 25;
      });
    }, 120);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="stock-preloader-main"
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#050814] overflow-hidden select-none"
        >
          {/* Cyber Grid */}
          <div className="absolute inset-0 cyber-grid opacity-25 pointer-events-none"></div>

          {/* Ambient Glowing Orb */}
          <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

          <div className="relative z-10 flex flex-col items-center max-w-sm px-6 text-center">
            
            {/* Animated Candlesticks */}
            <div className="flex items-end gap-1.5 h-12 mb-6">
              {[0.4, 0.75, 0.5, 0.95, 0.65].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: "20%" }}
                  animate={{ height: `${h * 100}%` }}
                  transition={{ repeat: Infinity, repeatType: 'reverse', duration: 0.5, delay: i * 0.1 }}
                  className={`w-2.5 rounded-sm ${
                    i === 2 
                      ? 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.6)]' 
                      : 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]'
                  }`}
                />
              ))}
            </div>

            {/* Brand Title */}
            <div className="space-y-1 mb-6">
              <h1 className="text-2xl font-black tracking-tight text-white font-mono">
                RESEARCH <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">INVESTMENT</span>
              </h1>
              <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-cyan-400 tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>INITIALIZING ADVISORY TELEMETRY</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>RADAR_SYNC</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden border border-white/10">
                <motion.div 
                  className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-400 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="pt-2 flex items-center justify-center gap-1.5 text-[9px] font-mono text-slate-500">
                <ShieldCheck size={11} className="text-emerald-400" />
                <span>SEBI REGISTRATION INH000009427</span>
              </div>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StockPreloader;
