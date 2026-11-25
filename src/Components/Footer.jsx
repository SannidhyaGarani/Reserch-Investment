import React from 'react';
import { Link } from 'react-router-dom';
import {
  Twitter,
  Linkedin,
  Youtube,
  Send,
  Zap,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Lock,
  ArrowUp,
  FileText
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    navigation: [
      { name: 'Home', href: '/' },
      { name: 'About Firm', href: '/about' },
      { name: 'Research Desks', href: '/services' },
      { name: 'Contact Strategists', href: '/contact' },
      { name: 'Pay / Activate', href: '/payment' },
    ],
    compliance: [
      { name: 'Investor Charter', href: '/investor' },
      { name: 'Complaints Matrix', href: '/complaints' },
      { name: 'KYC & Agreement', href: '/kyc' },
      { name: 'Fraud Alerts', href: '/alerts' },
      { name: 'Disclaimer', href: '/disclaimer' },
      { name: 'Refund Policy', href: '/refund' },
      { name: 'AML Policy', href: '/aml' },
      { name: 'Terms & Conditions', href: '/terms' },
      { name: 'Privacy Policy', href: '/privacy' },
    ]
  };

  return (
    <footer className="bg-[#030611] text-slate-300 pt-20 pb-10 border-t border-white/[0.08] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Bento Row: Identity & Quick Portals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/[0.06]">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20">
                <div className="w-full h-full bg-[#080d1e] rounded-[10px] flex items-center justify-center">
                  <div className="flex items-end gap-1 h-5">
                    <span className="w-1 h-3 bg-cyan-400 rounded-sm"></span>
                    <span className="w-1 h-5 bg-emerald-400 rounded-sm"></span>
                    <span className="w-1 h-3.5 bg-blue-500 rounded-sm"></span>
                  </div>
                </div>
              </div>

              <div>
                <span className="text-xl font-black tracking-tight text-white">
                  RESEARCH INVESTMENT <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">RESEARCH</span>
                </span>
                <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">
                  SEBI Reg. Research Analyst • INH000009427
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Empowering Indian retail market participants with institutional-grade quantitative research, disciplined risk management parameters, and transparent advisory execution.
            </p>

            <div className="space-y-2 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-cyan-400" />
                <span>+91 90986 93674 / +91 98272 16004</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-cyan-400" />
                <span>support@researchinvestment.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                <span>A-172 Kanak Avenue Colony, Lasudiya Mori, Indore (M.P.) 452010</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2.5 pt-2">
              {[
                { name: 'Twitter', icon: <Twitter size={16} />, href: '#' },
                { name: 'LinkedIn', icon: <Linkedin size={16} />, href: '#' },
                { name: 'YouTube', icon: <Youtube size={16} />, href: '#' },
                { name: 'Telegram', icon: <Send size={16} />, href: '#' },
              ].map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  aria-label={s.name}
                  className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-cyan-500 hover:text-black border border-white/[0.08] flex items-center justify-center text-slate-400 transition-all cursor-pointer"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest border-b border-white/[0.06] pb-2">
              Advisory Desks
            </h4>
            <ul className="space-y-2.5 text-xs">
              {footerLinks.navigation.map((l, i) => (
                <li key={i}>
                  <Link
                    to={l.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center justify-between group"
                  >
                    <span>{l.name}</span>
                    <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Compliance & Regulatory Links */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest border-b border-white/[0.06] pb-2">
              Regulatory Disclosures
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
              {footerLinks.compliance.map((l, i) => (
                <Link
                  key={i}
                  to={l.href}
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1 h-1 rounded-full bg-slate-600"></span>
                  <span>{l.name}</span>
                </Link>
              ))}
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-1.5 mt-4">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-cyan-400 font-bold uppercase">
                <ShieldCheck size={12} />
                <span>SEBI Registration Credentials</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Registration No: <span className="text-white">INH000009427</span> <br />
                BASL Membership No: <span className="text-white">1155</span>
              </p>
            </div>
          </div>

        </div>

        {/* Mandatory Statutory SEBI Risk Warning */}
        <div className="py-8 border-b border-white/[0.06] space-y-3">
          <div className="flex items-center gap-2 text-[10px] font-mono text-amber-400 uppercase tracking-wider font-bold">
            <FileText size={14} />
            <span>SEBI Statutory Market Risk Disclosure:</span>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            Investment in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI, membership of BASL and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors. The securities quoted are for illustration only and are not recommendatory. Research Investment does not manage client funds or offer guaranteed return schemes.
          </p>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {currentYear} Research Investment. All Rights Reserved. Built with institutional standards.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <Lock size={12} className="text-emerald-400" /> SSL 256-Bit Secure
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-400 hover:text-white transition-all cursor-pointer flex items-center gap-1"
              title="Back to Top"
            >
              <ArrowUp size={14} />
              <span className="text-[10px]">TOP</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
