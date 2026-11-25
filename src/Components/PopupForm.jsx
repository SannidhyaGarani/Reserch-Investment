import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, User, Mail, Send, Loader2, Sparkles, ShieldCheck } from 'lucide-react';
import { db } from '../Firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const PopupForm = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => {
            const hasSeenPopup = sessionStorage.getItem('hasSeenPopup');
            const isHomePage = location.pathname === '/';
            if (!hasSeenPopup && isHomePage) {
                setIsOpen(true);
            }
        }, 3500);

        const handleManualOpen = () => setIsOpen(true);
        window.addEventListener('open-popup', handleManualOpen);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('open-popup', handleManualOpen);
        };
    }, [location.pathname]);

    const closePopup = (e) => {
        if (e && typeof e.stopPropagation === 'function') {
            e.stopPropagation();
        }
        setIsOpen(false);
        try {
            sessionStorage.setItem('hasSeenPopup', 'true');
        } catch {
            // Ignore storage errors in restricted environments
        }
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) {
                closePopup();
            }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const { name, mobile, email } = formData;

            await addDoc(collection(db, "consultations"), {
                ...formData,
                timestamp: serverTimestamp(),
                source: window.location.pathname
            });

            const message = `Hello Research Investment Desk! I want to request advisory consultation.\n\n*Name:* ${name}\n*Mobile:* ${mobile}\n*Email:* ${email}`;
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/919098693674?text=${encodedMessage}`;

            sessionStorage.setItem('hasSeenPopup', 'true');

            setTimeout(() => {
                window.location.href = whatsappUrl;
                setIsOpen(false);
                setLoading(false);
            }, 800);
        } catch (err) {
            console.error("Error saving consultation: ", err);
            setError("Something went wrong while connecting. Please try again or message directly.");
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    key="popup-modal"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
                    role="region"
                    aria-label="Advisory Consultation Modal"
                >
                    <div className="sr-only" role="status" aria-live="polite">
                        Advisory consultation dialog opened. Press Escape to close.
                    </div>

                    {/* Dark Glass Backdrop */}
                    <div
                        onClick={closePopup}
                        className="absolute inset-0 bg-[#020510]/80 backdrop-blur-md"
                        aria-hidden="true"
                    />

                    {/* Modal Dialog */}
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        initial={{ opacity: 0, scale: 0.95, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 15 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative z-10 w-full max-w-md rounded-[2.5rem] bg-[#090f24] border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_30px_rgba(6,182,212,0.15)] overflow-hidden text-white"
                    >
                        {/* Glow ambient */}
                        <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-500/15 rounded-full blur-2xl pointer-events-none"></div>

                        {/* Close Button */}
                        <button
                            type="button"
                            onClick={closePopup}
                            aria-label="Close dialog"
                            className="absolute top-6 right-6 p-2 rounded-xl bg-white/[0.04] hover:bg-white/10 text-slate-400 hover:text-white transition-colors z-30 cursor-pointer"
                        >
                            <X size={18} />
                        </button>

                        <div className="p-8 pt-10 relative z-10">
                            <div className="mb-6 text-center">
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono uppercase tracking-wider font-bold mb-3">
                                    <Sparkles size={12} />
                                    <span>SEBI Reg. Advisory Desk</span>
                                </div>
                                <h3 className="text-2xl font-black text-white tracking-tight">
                                    Schedule Advisory Call
                                </h3>
                                <p className="text-xs text-slate-400 mt-1">
                                    Speak directly with an accredited research strategist.
                                </p>
                            </div>

                            {error && (
                                <div role="alert" className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-mono">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-1">
                                    <label htmlFor="popup-name" className="text-[10px] font-mono uppercase text-slate-300 font-bold block ml-1">Full Name</label>
                                    <div className="relative">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                                            <User size={16} />
                                        </div>
                                        <input
                                            id="popup-name"
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 text-white text-sm outline-none transition-all placeholder:text-slate-600"
                                            placeholder="Your full name"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label htmlFor="popup-mobile" className="text-[10px] font-mono uppercase text-slate-300 font-bold block ml-1">Mobile Phone</label>
                                    <div className="relative">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                                            <Phone size={16} />
                                        </div>
                                        <input
                                            id="popup-mobile"
                                            type="tel"
                                            name="mobile"
                                            value={formData.mobile}
                                            onChange={handleChange}
                                            required
                                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 text-white text-sm outline-none transition-all placeholder:text-slate-600"
                                            placeholder="10-digit mobile number"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label htmlFor="popup-email" className="text-[10px] font-mono uppercase text-slate-300 font-bold block ml-1">Email ID</label>
                                    <div className="relative">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                                            <Mail size={16} />
                                        </div>
                                        <input
                                            id="popup-email"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-400 text-white text-sm outline-none transition-all placeholder:text-slate-600"
                                            placeholder="name@email.com"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-4 mt-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:opacity-95 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                                >
                                    {loading ? (
                                        <Loader2 className="animate-spin" size={16} />
                                    ) : (
                                        <>
                                            <Send size={14} />
                                            <span>CONNECT WITH DESK</span>
                                        </>
                                    )}
                                </button>
                            </form>
                            
                            <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center justify-center gap-1.5 text-[10px] font-mono text-slate-400">
                                <ShieldCheck size={12} className="text-emerald-400" />
                                <span>Zero Spam • SEBI Investor Confidentiality</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default PopupForm;
