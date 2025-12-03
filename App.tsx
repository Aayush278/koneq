import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { FeatureBanner } from './components/FeatureBanner';
import { Marketplace } from './components/Marketplace';
import { PostBriefBanner } from './components/PostBriefBanner';
import { Footer } from './components/Footer';
import { AiModal } from './components/AiModal';
import { Chatbot } from './components/Chatbot';

const App: React.FC = () => {
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <Hero onOpenAiModal={() => setIsAiModalOpen(true)} />
      
      <main>
        <Services />
        <FeatureBanner />
        <Marketplace />
        <div className="py-16 bg-[#0d084d] text-center">
             <div className="max-w-4xl mx-auto px-4">
                 <h2 className="text-3xl md:text-5xl font-monument text-white mb-6 tracking-wide">
                     FREELANCE SERVICES ON <span className="text-secondary-yellow">DEMAND</span>
                 </h2>
                 <p className="text-gray-300 mb-8 text-lg">
                     Join millions of businesses and bring your ideas to life.
                 </p>
                 <button className="bg-primary-blue text-white px-8 py-3 rounded font-bold hover:bg-blue-600 transition shadow-lg shadow-blue-900/50">
                     Join Koneq Today
                 </button>
             </div>
        </div>
        <PostBriefBanner />
      </main>
      
      <Footer />
      
      <AiModal 
        isOpen={isAiModalOpen} 
        onClose={() => setIsAiModalOpen(false)} 
      />
      <Chatbot />
    </div>
  );
};

export default App;