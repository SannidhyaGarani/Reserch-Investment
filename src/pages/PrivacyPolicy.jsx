import React from 'react';
import PageHero from '../Components/PageHero';
import { ShieldCheck, Lock } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title="Privacy Policy"
        subtitle="Confidentiality & Information Security Standards"
        backgroundImage="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="pb-16 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">

            {/* CARD 1 */}
            <div className="lg:col-span-7 p-7 sm:p-10 m-card m-top-accent rounded-[28px]">
              <Lock size={30} className="text-[#2EB2B6] mb-5" />
              <h3 className="text-xs uppercase tracking-widest text-[#0D9488] mb-1.5 font-bold">Data Privacy Guarantee</h3>
              <h4 className="text-2xl font-extrabold font-barlow mb-4" style={{ color: 'var(--text-primary)' }}>
                Zero Selling or Sharing of Personal Data
              </h4>
              <div className="space-y-3.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p>
                  At Research Investment, your personal information, mobile numbers, and transaction records are held in strict confidence. We never sell, lease, or monetize your contact details with external marketers, brokerages, or call centers.
                </p>
                <p>
                  Information collected during subscription is solely utilized for regulatory KYC verification, delivery of research reports via official SMS, and compliance auditing.
                </p>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="lg:col-span-5 p-7 m-card-soft rounded-[24px] flex flex-col justify-between">
              <div>
                <ShieldCheck size={28} className="text-[#00A76F] mb-5" />
                <h4 className="text-lg font-extrabold font-barlow mb-2" style={{ color: 'var(--text-primary)' }}>
                  256-Bit SSL Protection
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                  All transactions and inquiries submitted through our platform are transmitted over high-grade SSL/TLS encrypted connections.
                </p>
              </div>
              <div className="p-3.5 m-card-ice rounded-xl text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Compliant with IT Act, 2000 and SEBI Cybersecurity Guidelines.
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicy;
