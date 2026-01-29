import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Metrics from './components/Metrics';
import Services from './components/Services';
import Integrations from './components/Integrations';
import SuccessStories from './components/SuccessStories';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Pricing from './components/Pricing';
import Guarantee from './components/Guarantee';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-apex-bg text-apex-text font-sans selection:bg-white/20 selection:text-white">
      <Navbar onContactClick={openModal} />
      <main>
        <Hero />
        
        {/* Unified Light Section Wrapper for continuous grid and rounded transition */}
        <div className="bg-white bg-grid-pattern-light rounded-t-[3rem] relative z-10 overflow-hidden">
          <Metrics />
          <Services />
          <Integrations />
          <SuccessStories />
        </div>

        <WhyChooseUs />
        <Process />
        <Pricing onContactClick={openModal} />
        <Guarantee />
      </main>
      <Footer onContactClick={openModal} />
      
      <ContactModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default App;