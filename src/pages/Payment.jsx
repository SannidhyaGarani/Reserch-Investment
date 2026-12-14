import React from 'react';
import PaymentSection from '../Components/home/Payment';
import PageHero from '../Components/PageHero';
import { MessageCircle, Mail, HelpCircle, Lock } from 'lucide-react';

const Payment = () => {
  return (
    <main id="main-content" className="min-h-screen m-section-default">
      <PageHero
        title="Corporate Payment Gateway"
        subtitle="SEBI Designated Accounts"
        backgroundImage="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=2070&auto=format&fit=crop"
      />

      <PaymentSection />

      {/* Support & Verification Guarantee */}
      <section className="py-16 m-section-subtle border-t" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="max-w-4xl mx-auto px-4 text-center space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            <HelpCircle size={14} />
            <span>Dedicated Payment Assistance</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
            Need Immediate Payment Assistance?
          </h3>
          <p className="text-sm max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
            If you need an official tax invoice, company GST details, or help with NEFT/RTGS verification, reach out to our desk.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-3">
            <a
              href="https://wa.me/919098693674?text=Hi%20Research%20Investment,%20I%20need%20help%20with%20payment%20activation."
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-[#00A76F] hover:bg-[#0D9488] text-white text-xs font-bold rounded-[14px] transition-all shadow-[0_8px_18px_rgba(0,167,111,0.28)] flex items-center gap-2"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Payment Desk</span>
            </a>

            <a
              href="mailto:support@researchinvestment.com"
              className="px-7 py-3.5 rounded-[14px] m-btn-ink text-xs flex items-center gap-2"
            >
              <Mail size={16} />
              <span>Email Official Support</span>
            </a>
          </div>

          <div className="pt-5 flex items-center justify-center gap-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            <Lock size={13} className="text-[#00A76F]" />
            <span>Strict SEBI compliance: All payments credited exclusively to RESEARCH INVESTMENT corporate account.</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Payment;
