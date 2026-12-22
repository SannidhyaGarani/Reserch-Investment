import React from 'react';
import PageHero from '../Components/PageHero';
import {
  RefreshCcw, ShieldCheck, AlertCircle,
  ClipboardList, CreditCard, HelpCircle
} from 'lucide-react';

const RefundPolicy = () => {
  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title="Refund & Cancellation Policy"
        subtitle="SEBI Mandated Fair Treatment & Refund Framework"
        backgroundImage="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="pb-16 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">

            {/* CARD 1 */}
            <div className="lg:col-span-7 p-7 sm:p-10 m-card m-top-accent rounded-[28px]">
              <HelpCircle size={30} className="text-[#2EB2B6] mb-5" />
              <h3 className="text-xs uppercase tracking-widest text-[#0D9488] mb-1.5 font-bold">Our Philosophy</h3>
              <h4 className="text-2xl font-extrabold font-barlow mb-4" style={{ color: 'var(--text-primary)' }}>
                Service Commitment &amp; No Guaranteed Returns
              </h4>
              <div className="space-y-3.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p>
                  Capital Nova is committed to providing objective, data-backed research. However, clients must recognize that{' '}
                  <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                    we do not offer assured returns or a 100% win-rate guarantee on any research calls.
                  </span>
                </p>
                <p>
                  If for any reason you have concerns regarding strategy delivery, you may contact our compliance officer to discuss risk alignment and execution parameters.
                </p>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="lg:col-span-5 p-7 m-card-soft rounded-[24px] flex flex-col justify-between">
              <div>
                <AlertCircle size={26} className="text-[#F59E0B] mb-5" />
                <h4 className="text-lg font-extrabold font-barlow mb-2" style={{ color: 'var(--text-primary)' }}>
                  General Subscription Conditions
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                  Before subscribing to any research service, clients must ensure that the research alert frequency, risk profile, and recommended capital parameters match their investment profile.
                </p>
              </div>
              <div className="p-4 m-card-ice rounded-xl text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Terms mapped under SEBI (Research Analysts) Regulations, 2014.
              </div>
            </div>

            {/* CARD 3 */}
            <div className="lg:col-span-6 p-7 m-card-soft rounded-[24px]">
              <div className="w-11 h-11 bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 rounded-xl flex items-center justify-center text-[#0D9488] mb-5">
                <ShieldCheck size={22} />
              </div>
              <h4 className="text-xl font-extrabold font-barlow mb-3" style={{ color: 'var(--text-primary)' }}>
                Regulatory Suspension Protections
              </h4>
              <div className="space-y-3 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p>Capital Nova maintains active SEBI registration (INH000009427).</p>
                <p className="text-[#00A76F] font-bold">
                  In case of suspension or cancellation of SEBI registration for over 60 days, subscription fees shall be refunded to clients on a strict pro-rata basis for the unexpired period.
                </p>
              </div>
            </div>

            {/* CARD 4 */}
            <div className="lg:col-span-6 p-7 m-card-soft rounded-[24px]">
              <div className="w-11 h-11 bg-[#0C68E9]/10 border border-[#0C68E9]/25 rounded-xl flex items-center justify-center text-[#0C68E9] mb-5">
                <CreditCard size={22} />
              </div>
              <h4 className="text-xl font-extrabold font-barlow mb-3" style={{ color: 'var(--text-primary)' }}>
                Advance Fees &amp; Termination Protocols
              </h4>
              <div className="space-y-3 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p>
                  Advance fees are accepted only up to statutory periods specified by SEBI circulars (capped at{' '}
                  <span className="font-bold" style={{ color: 'var(--text-primary)' }}>one quarter</span>).
                </p>
                <p>In case of premature termination initiated by the firm or client due to regulatory cause, proportionate unexpired fees shall be processed within 15 working days.</p>
              </div>
            </div>

            {/* CARD 5 */}
            <div className="lg:col-span-12 p-7 sm:p-10 m-card m-top-accent rounded-[28px]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-center">
                <div className="md:col-span-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <ClipboardList className="text-[#0D9488]" size={22} />
                    <h4 className="text-xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                      Pre-Payment Checklist
                    </h4>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    Clients are requested to review all statutory disclosures prior to payment.
                  </p>
                </div>

                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    "Confirm research subscription duration and instrument segment.",
                    "Review SEBI Investor Charter and Complaints redressal.",
                    "Acknowledge that market investments carry risk.",
                    "Complete mandatory KYC & Risk Profiling."
                  ].map((item, idx) => (
                    <div key={idx} className="m-card-ice p-4 rounded-xl flex gap-3 items-start">
                      <RefreshCcw size={14} className="text-[#0D9488] mt-1 shrink-0" />
                      <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default RefundPolicy;
