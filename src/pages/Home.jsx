import React from 'react';
import HeroSection from '../Components/home/HeroSection';
import RiskCalculator from '../Components/home/RiskCalculator';
import StatsSection from '../Components/home/StatsSection';
import About from '../Components/home/About';
import ServicesSection from '../Components/home/ServicesSection';
import TrustSection from '../Components/home/TrustSection';
import PaymentSection from '../Components/home/Payment';
import Contact from '../Components/home/Contact';

const Home = () => {
  return (
    <main id="main-content" className="bg-[#050814] text-slate-100 min-h-screen selection:bg-cyan-500 selection:text-black">
      <HeroSection />
      <RiskCalculator />
      <StatsSection />
      <About />
      <ServicesSection />
      <TrustSection />
      <PaymentSection />
      <Contact />
    </main>
  );
};

export default Home;
