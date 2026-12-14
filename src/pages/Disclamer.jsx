import React from 'react';
import PageHero from '../Components/PageHero';
import { AlertTriangle, ShieldCheck, FileText, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Disclaimer = () => {
  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title="Legal & Regulatory Disclaimer"
        subtitle="Mandatory Statutory Disclosures under SEBI Regulations"
        backgroundImage="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="pb-16 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">

            {/* CARD 1 */}
            <div className="lg:col-span-8 p-7 sm:p-10 m-card m-top-accent rounded-[28px]">
              <ShieldCheck size={30} className="text-[#2EB2B6] mb-5" />
              <h3 className="text-xs uppercase tracking-widest text-[#0D9488] mb-1.5 font-bold">SEBI Registration</h3>
              <h4 className="text-2xl font-extrabold font-barlow mb-4" style={{ color: 'var(--text-primary)' }}>
                Research Investment
              </h4>
              <div className="space-y-3.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p>
                  We are registered as a Research Analyst Entity under SEBI (Research Analyst) Regulations, 2014.{' '}
                  <span className="text-[#0D9488] font-mono-num font-bold">SEBI Registration No: INH000009427</span>.
                </p>
                <p>
                  We are also enlisted with BSE under the{' '}
                  <span className="text-[#B76E00] font-mono-num font-bold">BSE Enlistment No: 5543</span> and BASL Membership No:{' '}
                  <span className="font-mono-num font-bold" style={{ color: 'var(--text-primary)' }}>1155</span>.
                </p>
                <p>
                  The entity or its associates have not been debarred/suspended by SEBI or any other regulatory authority for accessing or dealing in the securities market.
                </p>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="lg:col-span-4 p-7 m-card-ice rounded-[24px] flex flex-col justify-between">
              <div>
                <FileText size={26} className="text-[#0D9488] mb-5" />
                <h4 className="text-lg font-extrabold font-barlow mb-2" style={{ color: 'var(--text-primary)' }}>
                  Terms &amp; Conditions
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                  Detailed conditions of research reports and recommendations are formally structured in our Terms of Service document.
                </p>
              </div>
              <Link to="/terms" className="w-full py-3 rounded-[14px] m-btn-teal text-xs text-center">
                Review Terms Document
              </Link>
            </div>

            {/* CARD 3 */}
            <div className="lg:col-span-6 p-7 m-card-soft rounded-[24px]">
              <div className="w-11 h-11 bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 rounded-xl flex items-center justify-center text-[#0D9488] mb-5">
                <Globe size={20} />
              </div>
              <h4 className="text-xl font-extrabold font-barlow mb-3" style={{ color: 'var(--text-primary)' }}>
                Research Dissemination
              </h4>
              <div className="space-y-3 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p>The information on this platform is derived from technical and fundamental data believed to be reliable. However, we do not warrant its complete accuracy or future outcome.</p>
                <p>Research material does not constitute an offer to buy or sell securities. It should not form the basis of any legal contract.</p>
                <p>Market movements are inherently probabilistic. Past performance or simulated backtests do not guarantee future performance.</p>
              </div>
            </div>

            {/* CARD 4 */}
            <div className="lg:col-span-6 p-7 m-card-soft rounded-[24px]">
              <div className="w-11 h-11 bg-[#FF5630]/12 border border-[#FF5630]/25 rounded-xl flex items-center justify-center text-[#FF5630] mb-5">
                <AlertTriangle size={20} />
              </div>
              <h4 className="text-xl font-extrabold font-barlow mb-3" style={{ color: 'var(--text-primary)' }}>
                Market Volatility &amp; Loss Risks
              </h4>
              <div className="space-y-3 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p>Trading in derivatives (Options &amp; Futures) and equity cash involves substantial market risk, including the possibility of capital depletion.</p>
                <p>Clients are advised to execute positions strictly within their allocated risk capital and never over-leverage accounts.</p>
                <p className="text-[#FF5630] font-bold">
                  Research Investment bears zero liability for individual execution delays, slippages, or broker outages.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default Disclaimer;
