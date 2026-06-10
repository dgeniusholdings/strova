import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import FounderStory from './components/FounderStory';
import ValueProposition from './components/ValueProposition';
import WebsiteBonus from './components/WebsiteBonus';
import AustinSection from './components/AustinSection';
import HowItWorks from './components/HowItWorks';
import SavingsCalculator from './components/SavingsCalculator';
import ComparisonTable from './components/ComparisonTable';
import Testimonials from './components/Testimonials';
import UploadStatement from './components/UploadStatement';
import FAQ from './components/FAQ';
import Guarantee from './components/Guarantee';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      {!loading && (
        <div className="noise min-h-screen bg-surface-950 text-white">
          <Navbar />
          <main>
            <Hero />
            <SocialProof />
            <FounderStory />
            <ValueProposition />
            <WebsiteBonus />
            <AustinSection />
            <HowItWorks />
            <SavingsCalculator />
            <ComparisonTable />
            <Testimonials />
            <UploadStatement />
            <FAQ />
            <Guarantee />
            <FinalCTA />
          </main>
          <Footer />
          <FloatingCTA />
        </div>
      )}
    </>
  );
}

export default App;
