import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ShieldCheck } from 'lucide-react';

const WhatsAppButton = () => {
  const whatsappNumber = "919098693674";
  const message = "Hello Research Investment Desk! I want to inquire about advisory services.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-[9998] w-14 h-14 bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white rounded-2xl flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.4)] border border-emerald-400/40 group cursor-pointer"
      title="Direct WhatsApp Desk"
      aria-label="Direct WhatsApp Desk"
    >
      <MessageCircle size={26} className="fill-current" />
      
      {/* Sleek Tooltip */}
      <div className="absolute right-full mr-3.5 bg-[#090f24]/95 text-white px-3.5 py-2 rounded-xl border border-white/10 shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap text-xs font-mono font-bold hidden md:flex items-center gap-1.5 backdrop-blur-xl">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>WhatsApp Desk Active</span>
      </div>

      {/* Ambient Pulsing Ring */}
      <div className="absolute inset-0 rounded-2xl bg-[#25D366] animate-ping opacity-25 -z-10" />
    </motion.a>
  );
};

export default WhatsAppButton;
