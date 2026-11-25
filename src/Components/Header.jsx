import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../Firebase';
import { 
  Menu, X, ShieldCheck, ChevronDown, Zap, 
  ArrowUpRight, Play, Pause, Sun, Moon,
  Layers, Lock, CreditCard, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnimation } from '../context/AnimationContext';
import { useTheme } from '../context/ThemeContext';
import MarketTicker from './MarketTicker';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [services, setServices] = useState([]);
  const [isServicesHovered, setIsServicesHovered] = useState(false);
  const [isPoliciesHovered, setIsPoliciesHovered] = useState(false);
  const { isPaused, toggleAnimation } = useAnimation();
  const { toggleTheme, isDark } = useTheme();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Research', href: '/services' },
    { name: 'Investor Charter', href: '/investor' },
    { name: 'Complaints', href: '/complaints' },
  ];

  const policyLinks = [
    { name: 'Pay / Activate', href: '/payment', icon: CreditCard, highlight: true },
    { name: 'KYC & Agreement', href: '/kyc', icon: ShieldCheck },
    { name: 'Fraud Alerts', href: '/alerts', icon: Zap },
    { name: 'Legal Disclaimer', href: '/disclaimer', icon: Lock },
    { name: 'Refund Policy', href: '/refund', icon: Layers },
    { name: 'AML Policy', href: '/aml', icon: ShieldCheck },
    { name: 'Terms of Service', href: '/terms', icon: Layers },
    { name: 'Privacy Policy', href: '/privacy', icon: Lock },
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "services"));
        const servicesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        servicesData.sort((a, b) => (Number(a.indexNumber) || 0) - (Number(b.indexNumber) || 0));
        setServices(servicesData);
      } catch (e) {
        console.error("Failed to load services in header", e);
      }
    };
    fetchServices();

    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] flex flex-col pointer-events-none">
      {/* Top Telemetry Market Ticker */}
      <div className="pointer-events-auto">
        <MarketTicker />
      </div>

      {/* Floating Island Header Bar */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-center">
        <motion.nav
          layout
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className={`pointer-events-auto w-full transition-all duration-300 rounded-2xl md:rounded-3xl ${
            isScrolled
              ? 'bg-[#080d1a]/85 backdrop-blur-2xl border border-white/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8),0_0_20px_rgba(59,130,246,0.15)] px-4 py-3 md:px-6'
              : 'bg-[#0a0f23]/60 backdrop-blur-xl border border-white/[0.08] px-4 py-3.5 md:px-6 shadow-xl'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Brand Identity */}
            <Link to="/" className="flex items-center gap-3 group cursor-pointer">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 p-0.5 shadow-lg shadow-blue-500/20 group-hover:shadow-cyan-500/30 transition-all duration-300">
                <div className="w-full h-full bg-[#070b18] rounded-[10px] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-transparent"></div>
                  {/* Candlestick emblem */}
                  <div className="flex items-end gap-1 h-5 relative z-10">
                    <span className="w-1 h-3 bg-cyan-400 rounded-sm"></span>
                    <span className="w-1 h-5 bg-emerald-400 rounded-sm shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
                    <span className="w-1 h-3.5 bg-blue-500 rounded-sm"></span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg md:text-xl font-black tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                    RESEARCH
                  </span>
                  <span className="text-lg md:text-xl font-black tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    INVESTMENT
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-400 tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>SEBI RA: INH000009427</span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 bg-white/[0.04] p-1.5 rounded-2xl border border-white/[0.06] backdrop-blur-md">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href;

                if (link.name === 'Research') {
                  return (
                    <div
                      key={link.name}
                      className="relative"
                      onMouseEnter={() => setIsServicesHovered(true)}
                      onMouseLeave={() => setIsServicesHovered(false)}
                    >
                      <button
                        className={`px-4 py-2 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                          isActive || isServicesHovered
                            ? 'text-cyan-400 bg-white/[0.08]'
                            : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                        }`}
                        aria-expanded={isServicesHovered}
                        aria-haspopup="true"
                      >
                        <span>Research</span>
                        <ChevronDown
                          size={13}
                          className={`transition-transform duration-200 ${isServicesHovered ? 'rotate-180 text-cyan-400' : ''}`}
                        />
                      </button>

                      {/* Mega Dropdown for Services */}
                      <AnimatePresence>
                        {isServicesHovered && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.96 }}
                            transition={{ duration: 0.18 }}
                            className="absolute top-full left-0 mt-2 w-80 p-2.5 rounded-2xl bg-[#0b1224]/95 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_20px_rgba(6,182,212,0.15)] backdrop-blur-2xl z-50"
                          >
                            <div className="px-3 py-2 border-b border-white/[0.06] flex items-center justify-between">
                              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">Research Services</span>
                              <Link
                                to="/services"
                                onClick={() => setIsServicesHovered(false)}
                                className="text-[10px] text-slate-400 hover:text-white flex items-center gap-0.5"
                              >
                                View All <ArrowUpRight size={10} />
                              </Link>
                            </div>

                            <div className="mt-1 space-y-1">
                              {services.length > 0 ? (
                                services.map((s) => (
                                  <Link
                                    key={s.id}
                                    to={`/services/${s.id}`}
                                    onClick={() => setIsServicesHovered(false)}
                                    className="block p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors group"
                                  >
                                    <div className="flex items-center justify-between">
                                      <p className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">
                                        {s.title}
                                      </p>
                                      <ArrowUpRight size={12} className="text-slate-500 group-hover:text-cyan-400 transition-colors" />
                                    </div>
                                    {s.shortDesc && (
                                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                                        {s.shortDesc}
                                      </p>
                                    )}
                                  </Link>
                                ))
                              ) : (
                                <Link
                                  to="/services"
                                  onClick={() => setIsServicesHovered(false)}
                                  className="block p-3 text-xs text-slate-300 hover:text-white text-center"
                                >
                                  Explore Research Desk
                                </Link>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                      isActive
                        ? 'text-cyan-400 bg-white/[0.08]'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              {/* Legal & Compliance Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsPoliciesHovered(true)}
                onMouseLeave={() => setIsPoliciesHovered(false)}
              >
                <button
                  className={`px-4 py-2 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                    isPoliciesHovered
                      ? 'text-cyan-400 bg-white/[0.08]'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
                  aria-expanded={isPoliciesHovered}
                  aria-haspopup="true"
                >
                  <span>Compliance</span>
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${isPoliciesHovered ? 'rotate-180 text-cyan-400' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {isPoliciesHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full right-0 mt-2 w-64 p-2 rounded-2xl bg-[#0b1224]/95 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl z-50"
                    >
                      <div className="space-y-1">
                        {policyLinks.map((p, idx) => {
                          const Icon = p.icon;
                          return (
                            <Link
                              key={idx}
                              to={p.href}
                              onClick={() => setIsPoliciesHovered(false)}
                              className={`flex items-center gap-2.5 p-2 rounded-xl text-xs font-medium transition-all ${
                                p.highlight
                                  ? 'bg-gradient-to-r from-blue-600/30 to-cyan-600/20 text-cyan-300 hover:from-blue-600/40 hover:to-cyan-600/30 border border-cyan-500/30'
                                  : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                              }`}
                            >
                              <Icon size={14} className={p.highlight ? 'text-cyan-400' : 'text-slate-400'} />
                              <span>{p.name}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-2.5">
              {/* Dark / Light Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-cyan-400 transition-all cursor-pointer flex items-center justify-center"
                aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDark ? (
                  <Sun size={15} className="text-amber-400 animate-pulse" />
                ) : (
                  <Moon size={15} className="text-blue-600" />
                )}
              </button>

              {/* Motion Toggle for Accessibility */}
              <button
                onClick={toggleAnimation}
                title={isPaused ? "Resume subtle animations" : "Pause animations (WCAG)"}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-400 hover:text-white transition-all cursor-pointer"
                aria-label={isPaused ? "Resume animations" : "Pause animations"}
              >
                {isPaused ? <Play size={15} /> : <Pause size={15} />}
              </button>

              <Link
                to="/payment"
                className="relative group overflow-hidden px-5 py-2.5 rounded-xl font-bold text-xs text-white transition-all duration-300 cursor-pointer shadow-lg shadow-blue-600/20 hover:shadow-cyan-500/30"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute -inset-px rounded-xl border border-white/20"></div>
                <span className="relative z-10 flex items-center gap-1.5 tracking-wide">
                  <Sparkles size={13} className="text-cyan-300 animate-pulse" />
                  <span>ACTIVATE RESEARCH</span>
                </span>
              </Link>
            </div>

            {/* Mobile Menu Actions */}
            <div className="flex lg:hidden items-center gap-2">
              {/* Mobile Dark/Light Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-white/[0.06] border border-white/10 text-white cursor-pointer"
                aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDark ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-blue-500" />}
              </button>

              <Link
                to="/payment"
                className="px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-600 text-white shadow-md shadow-blue-600/30"
              >
                Pay Now
              </Link>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-white focus:outline-none"
                aria-label={isOpen ? "Close main menu" : "Open main menu"}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden pointer-events-auto px-4 pb-4"
          >
            <div className="max-w-7xl mx-auto rounded-3xl bg-[#0b1224]/98 border border-white/10 p-5 shadow-2xl backdrop-blur-2xl text-white">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                    SEBI RA: INH000009427
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleTheme}
                    className="p-1.5 rounded-lg bg-white/[0.08] text-xs flex items-center gap-1"
                  >
                    {isDark ? <Sun size={12} className="text-amber-400" /> : <Moon size={12} />}
                    <span>{isDark ? "Light" : "Dark"}</span>
                  </button>
                  <button
                    onClick={toggleAnimation}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1 px-2 py-1 rounded bg-white/[0.05]"
                  >
                    {isPaused ? <Play size={12} /> : <Pause size={12} />}
                    <span>{isPaused ? "Play" : "Pause"}</span>
                  </button>
                </div>
              </div>

              <div className="py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/[0.06] transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}

                <div className="pt-3 border-t border-white/10">
                  <p className="px-4 text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">Compliance & Policies</p>
                  <div className="grid grid-cols-2 gap-2">
                    {policyLinks.map((p, idx) => (
                      <Link
                        key={idx}
                        to={p.href}
                        onClick={() => setIsOpen(false)}
                        className="px-3 py-2 rounded-lg text-xs text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] transition-colors"
                      >
                        {p.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    to="/payment"
                    onClick={() => setIsOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30"
                  >
                    <CreditCard size={16} />
                    <span>Instant Advisory Activation</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
