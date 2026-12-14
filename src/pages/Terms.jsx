import React from 'react';
import PageHero from '../Components/PageHero';
import { ShieldCheck, UserCheck, AlertOctagon, Info } from 'lucide-react';

const TermsAndConditions = () => {
  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title="Terms & Conditions"
        subtitle="Operational Framework of Research Services Provided by Research Investment"
        backgroundImage="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Disciplinary History */}
          <div className="lg:col-span-8 p-7 sm:p-9 m-card m-top-accent rounded-[28px]">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-3 bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 rounded-xl text-[#0D9488]">
                <ShieldCheck size={22} />
              </div>
              <h2 className="text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                Disciplinary History
              </h2>
            </div>
            <div className="space-y-4 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <p>No penalties or directions have been issued by SEBI under the SEBI Act against the Research Analyst relating to research services provided by Research Investment.</p>
              <p>There are no pending material litigations, legal proceedings, or disciplinary investigations initiated by any regulatory authority against Research Investment or its employees.</p>
            </div>
          </div>

          {/* Details of Associates */}
          <div className="lg:col-span-4 p-7 sm:p-9 m-card-ice rounded-[28px] relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-5">
                <UserCheck size={22} className="text-[#0D9488]" />
                <h2 className="text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                  Associates
                </h2>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Currently, Research Investment has{' '}
                <span className="text-[#0D9488] font-extrabold text-lg block mt-2">Zero Associates.</span>
              </p>
            </div>
          </div>

          {/* Regulatory Disclosures */}
          <div className="lg:col-span-12 p-7 sm:p-10 m-card rounded-[28px]">
            <div className="flex items-center gap-3 mb-7">
              <div className="p-3 bg-[#0C68E9]/10 border border-[#0C68E9]/25 rounded-xl text-[#0C68E9]">
                <Info size={22} />
              </div>
              <h2 className="text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                Regulatory Disclosures
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">
              {[
                "Research Investment may have financial interest or beneficial ownership in recommended securities (disclosed at time of advice).",
                "No actual or potential conflicts of interest with issuers of products/securities.",
                "No compensation received from subject companies in the past 12 months.",
                "No investment banking, merchant banking, or brokerage services provided to subject companies in the past year.",
                "Research Investment analysts have not served as an officer, director, or employee of the subject company.",
                "Research Investment has not been engaged in market making activity for the subject company."
              ].map((text, i) => (
                <div key={i} className="flex gap-3.5 items-start border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="w-2 h-2 rounded-full bg-[#2EB2B6] mt-1.5 shrink-0" />
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Most Important Terms */}
          <div className="lg:col-span-12 space-y-5 pt-4">
            <div className="flex items-center gap-3 px-1">
              <AlertOctagon className="text-[#FFB900]" />
              <h2 className="text-2xl sm:text-3xl font-extrabold font-barlow uppercase tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Most Important Terms
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-6 bg-[#FF5630]/[0.08] border border-[#FF5630]/25 rounded-[22px]">
                <h4 className="text-base font-extrabold font-barlow text-[#FF5630] mb-2">No Demat / Trade Execution</h4>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Research Investment never executes trades on your behalf. Never share bank or broker credentials or OTPs with any individual.
                </p>
              </div>

              <div className="p-6 bg-[#FFAB00]/[0.08] border border-[#FFAB00]/30 rounded-[22px]">
                <h4 className="text-base font-extrabold font-barlow text-[#B76E00] mb-2">No Profit Sharing</h4>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  We operate strictly on fixed upfront subscription fees. We do not engage in profit-sharing, percentage cut, or PMA models.
                </p>
              </div>

              <div className="p-6 bg-[#00A76F]/[0.08] border border-[#00A76F]/25 rounded-[22px]">
                <h4 className="text-base font-extrabold font-barlow text-[#00A76F] mb-2">Official SMS Broadcast</h4>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Research recommendations are delivered via registered SMS/app channels only. We never provide tips via Telegram or personal WhatsApp.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
};

export default TermsAndConditions;
