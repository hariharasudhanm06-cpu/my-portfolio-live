import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { usePerformanceProfile } from './hooks/usePerformanceProfile';
import LoadingIntro from './components/LoadingIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import CreativeLab from './components/CreativeLab';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const performance = usePerformanceProfile();

  return (
    <MotionConfig reducedMotion={performance.reducedMotion ? 'always' : 'user'}>
      <div className="app-shell">
        <div className="ambient-grid" aria-hidden="true" />

        {!introDone && (
          <LoadingIntro
            onComplete={() => setIntroDone(true)}
            reducedMotion={performance.reducedMotion}
          />
        )}

        <Navbar />

        <main>
          <Hero performance={performance} />
          <About reducedMotion={performance.reducedMotion} />
          <Skills performance={performance} />
          <Projects performance={performance} />
          <Services reducedMotion={performance.reducedMotion} />
          <CreativeLab performance={performance} />
          <Contact reducedMotion={performance.reducedMotion} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
