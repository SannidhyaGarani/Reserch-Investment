import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

const PageHero = ({ title, subtitle, backgroundImage, className = '' }) => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  return (
    <section className={`relative pt-36 pb-20 md:pt-40 md:pb-24 w-full bg-[#050814] overflow-hidden border-b border-white/[0.08] ${className}`}>
      {/* Background Cyber Grid & Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-luminosity filter blur-[1px]"
          style={{ 
            backgroundImage: `url('${backgroundImage || "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop"}')`,
          }}
        />
        
        {/* Deep ambient radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(6,182,212,0.15)_0%,_rgba(5,8,20,0.8)_50%,_#050814_100%)]" />
        <div className="absolute inset-0 cyber-grid opacity-25 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-slate-400">
          <Link to="/" className="hover:text-cyan-400 transition-colors">HOME</Link>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            return (
              <span key={name} className="flex items-center gap-2">
                <ChevronRight size={12} className="text-slate-600" />
                {isLast ? (
                  <span className="text-cyan-400 font-bold uppercase">{name}</span>
                ) : (
                  <Link to={routeTo} className="hover:text-cyan-400 transition-colors uppercase">
                    {name}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>

        {/* Subtitle Badge */}
        {subtitle && (
          <div className="mb-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono uppercase tracking-wider font-semibold">
            <Sparkles size={13} className="text-cyan-400 animate-pulse" />
            <span>{subtitle}</span>
          </div>
        )}

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.1] max-w-3xl">
          <Reveal delay={0.1}>
            {title}
          </Reveal>
        </h1>

      </div>
    </section>
  );
};

export default PageHero;
