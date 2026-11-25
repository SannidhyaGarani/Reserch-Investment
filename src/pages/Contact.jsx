import React, { useState } from 'react';
import PageHero from '../Components/PageHero';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, MapPin, Mail, MessageSquare, Clock, 
  ShieldCheck, Building2, Loader2, CheckCircle2, 
  AlertCircle, Send, Headphones 
} from 'lucide-react';
import { db } from '../Firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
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
    if (!formData.fullName || !formData.phone || !formData.email || !formData.message) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "contacts"), {
        ...formData,
        timestamp: serverTimestamp(),
      });
      
      const whatsappMessage = `Hello, I have an inquiry for Research Investment:\n\n*Name:* ${formData.fullName}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Inquiry:* ${formData.message}`;
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/919098693674?text=${encodedMessage}`;

      setSuccess(true);
      setFormData({ fullName: '', phone: '', email: '', message: '' });
      
      setTimeout(() => {
        window.location.href = whatsappUrl;
        setSuccess(false);
      }, 1000);
    } catch (error) {
      console.error("Error submitting contact form: ", error);
      setErrorMessage("Something went wrong while submitting. Please contact us directly via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main-content" className="bg-[#050814] text-slate-100 min-h-screen pb-24">
      <PageHero
        title="Contact Research Desk"
        subtitle="Direct Access to SEBI Registered Analysts"
        backgroundImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">

          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
                <Headphones size={14} />
                <span>Advisory Support</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                Let's Discuss Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  Trading Objectives.
                </span>
              </h2>

              <p className="text-slate-400 text-sm leading-relaxed">
                Whether you need assistance choosing between derivative and cash equity advisory or require compliance documentation, our team is at your disposal.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-[#0b1224] rounded-3xl border border-white/[0.08] flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">Direct Lines</h4>
                  <p className="font-mono font-bold text-white text-base">+91 90986 93674 / +91 98272 16004</p>
                </div>
              </div>

              <div className="p-6 bg-[#0b1224] rounded-3xl border border-white/[0.08] flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">Official Email</h4>
                  <p className="font-mono font-bold text-white text-base">support@researchinvestment.com</p>
                </div>
              </div>

              <div className="p-6 bg-[#0b1224] rounded-3xl border border-white/[0.08] flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">Registered Address</h4>
                  <p className="font-medium text-slate-300 text-sm leading-relaxed">
                    A-172 Kanak Avenue Colony, Lasudiya Mori, Indore, Madhya Pradesh 452010
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center gap-3 text-xs text-slate-400 font-mono">
              <Clock size={16} className="text-cyan-400 shrink-0" />
              <span>Desk Hours: Mon - Fri 9:00 AM - 6:00 PM IST</span>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 rounded-[2.5rem] bg-[#0b1224]/90 border border-white/10 p-8 sm:p-12 backdrop-blur-2xl shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-2">Send Direct Message</h3>
            <p className="text-xs text-slate-400 mb-8">Receive priority callback from a registered research analyst.</p>

            {errorMessage && (
              <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {success && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>Inquiry saved! Opening WhatsApp chat...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase text-slate-300 font-bold block">Your Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 text-white text-sm outline-none transition-all placeholder:text-slate-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase text-slate-300 font-bold block">Mobile Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 text-white text-sm outline-none transition-all placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase text-slate-300 font-bold block">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="name@domain.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 text-white text-sm outline-none transition-all placeholder:text-slate-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase text-slate-300 font-bold block">Your Requirement / Query *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Share details on your capital allocation and preferred segment..."
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 text-white text-sm outline-none transition-all placeholder:text-slate-600 resize-none"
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
                    <span>CONNECTING...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>SEND ADVISORY INQUIRY</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </section>
    </main>
  );
};

export default Contact;
