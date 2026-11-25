import React, { useState } from 'react';
import { 
  Mail, Phone, MapPin, Send, MessageSquare, 
  Clock, ShieldCheck, Loader2, CheckCircle2, AlertCircle,
  Headphones, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '../../Firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    if (!formData.fullName || !formData.email || !formData.phone || !formData.message) {
      setErrorMessage("Please complete all required fields before submitting.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "contacts"), {
        ...formData,
        timestamp: serverTimestamp(),
      });

      const whatsappMessage = `Hello Research Investment Desk, I have an inquiry:\n\n*Name:* ${formData.fullName}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Inquiry:* ${formData.message}`;
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/919098693674?text=${encodedMessage}`;

      setSuccess(true);
      setFormData({ fullName: '', email: '', phone: '', message: '' });

      setTimeout(() => {
        window.location.href = whatsappUrl;
        setSuccess(false);
      }, 1000);
    } catch (error) {
      console.error("Error submitting contact form: ", error);
      setErrorMessage("Something went wrong while connecting. Please contact our support team directly via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#050814] relative overflow-hidden border-t border-white/[0.08]">
      {/* Background Ambience */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Desk Connect */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
                <Headphones size={14} />
                <span>Client Advisory Desk</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
                Connect With Our <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  Research Strategists.
                </span>
              </h2>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Have questions regarding advisory scope, risk allocation, or registration compliance? Reach out directly to our dedicated research analysts.
              </p>
            </div>

            {/* Live Operational Status */}
            <div className="p-4 rounded-2xl bg-[#090f22] border border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <div>
                  <div className="text-xs font-mono font-bold text-white uppercase">Advisory Desk Active</div>
                  <div className="text-[11px] text-slate-400">Mon - Fri: 9:00 AM – 6:00 PM IST</div>
                </div>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">
                Avg Response &lt; 15m
              </span>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3">
              <a
                href="tel:+919098693674"
                className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-cyan-500/30 flex items-center gap-4 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">Direct Hotline</div>
                  <div className="text-base font-bold text-white font-mono group-hover:text-cyan-400 transition-colors">
                    +91 90986 93674
                  </div>
                </div>
              </a>

              <a
                href="mailto:support@researchinvestment.com"
                className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-blue-500/30 flex items-center gap-4 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">Official Email</div>
                  <div className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-400 transition-colors">
                    support@researchinvestment.com
                  </div>
                </div>
              </a>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">Principal Office</div>
                  <div className="text-xs text-slate-300 leading-relaxed font-medium">
                    A-172 Kanak Avenue Colony, Lasudiya Mori, Indore, Madhya Pradesh 452010
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Terminal Form */}
          <div className="lg:col-span-7 rounded-[2.5rem] bg-[#0b1226]/90 border border-white/10 p-8 sm:p-10 backdrop-blur-2xl shadow-2xl relative">
            <div className="absolute top-0 right-0 w-44 h-44 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="mb-6 pb-6 border-b border-white/[0.08]">
              <h3 className="text-xl font-bold text-white mb-1">Send Formal Advisory Inquiry</h3>
              <p className="text-xs text-slate-400">Directly routed to SEBI-registered analysts with priority SLA.</p>
            </div>

            {errorMessage && (
              <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {success && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>Inquiry saved! Redirecting to WhatsApp desk...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-slate-300 font-bold block">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Vikram Sharma"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 focus:bg-white/[0.06] text-white text-sm outline-none transition-all placeholder:text-slate-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-slate-300 font-bold block">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 focus:bg-white/[0.06] text-white text-sm outline-none transition-all placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-slate-300 font-bold block">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="name@domain.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 focus:bg-white/[0.06] text-white text-sm outline-none transition-all placeholder:text-slate-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-slate-300 font-bold block">
                  Message / Trading Requirements *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Specify your capital size, trading instruments (Options / Cash / Futures), and goals..."
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 focus:bg-white/[0.06] text-white text-sm outline-none transition-all placeholder:text-slate-600 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-mono text-xs font-bold uppercase tracking-wider shadow-lg shadow-blue-600/30 hover:shadow-cyan-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>TRANSMITTING INQUIRY...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>DISPATCH TO RESEARCH DESK</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={13} className="text-emerald-400" /> 256-Bit Encrypted
              </span>
              <span>Zero Spam Guarantee</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
