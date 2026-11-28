import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import IntroOverlay from './components/IntroOverlay';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ScanPage from './pages/ScanPage';
import AboutPage from './pages/AboutPage';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const navWrapperRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(timer);
  }, [activeTab, showIntro]);

  useEffect(() => {
    if (!showIntro && navWrapperRef.current) {
      gsap.fromTo(
        navWrapperRef.current,
        { y: -28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' }
      );
    }
  }, [showIntro]);

  const handleNavigate = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {showIntro && <IntroOverlay onFinish={() => setShowIntro(false)} />}

      <div>
        <div ref={navWrapperRef} className={showIntro ? 'opacity-0' : ''}>
          <Navbar activeTab={activeTab} setActiveTab={handleNavigate} />
        </div>

        <main>
          {activeTab === 'home' && (
            <HomePage
              onStartScan={() => handleNavigate('scan')}
              introFinished={!showIntro}
            />
          )}
          {activeTab === 'scan' && <ScanPage />}
          {activeTab === 'about' && <AboutPage />}
        </main>
      </div>

      <Footer />
    </div>
  );
}