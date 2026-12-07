import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Layers, MonitorSmartphone, Palette } from 'lucide-react';
import { ABOUT_CONTENT, PORTFOLIO_CONFIG } from '../data/portfolioData';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS = {
  'web-design': Palette,
  'frontend-dev': Code2,
  'responsive-web': MonitorSmartphone,
  'creative-ui-ux': Layers,
};

export default function About({ reducedMotion }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="about" ref={sectionRef} className="section-pad about-section">
      <div className="container">
        <div className="about-layout">
          {/* Left Narrative & Holographic Visual Card */}
          <div className="about-intro-col">
            <div className="section-eyebrow about-reveal">
              <span className="section-eyebrow-dot" />
              <span>DEVELOPER PROFILE</span>
            </div>

            <h2 className="section-title gradient-text about-reveal">
              {ABOUT_CONTENT.heading}
            </h2>

            <p className="about-description about-reveal">
              {ABOUT_CONTENT.description}
            </p>

            {/* Futuristic Glass Code-Prism Card */}
            <div className="glass-panel about-holo-card about-reveal">
              <div className="holo-card-header">
                <span className="holo-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="holo-file">studio.profile.tsx</span>
              </div>
              <pre className="holo-code">
                <code>
                  <span className="tok-kw">const</span>{' '}
                  <span className="tok-var">developer</span> = {'{\n'}
                  {'  '}name: <span className="tok-str">"{PORTFOLIO_CONFIG.developerName}"</span>,{'\n'}
                  {'  '}role: <span className="tok-str">"{PORTFOLIO_CONFIG.roleTitle}"</span>,{'\n'}
                  {'  '}focus: [<span className="tok-str">"Web Design"</span>,{' '}
                  <span className="tok-str">"Frontend"</span>,{' '}
                  <span className="tok-str">"UI/UX"</span>],{'\n'}
                  {'  '}goal: <span className="tok-str">"Modern &amp; Business-Ready Websites"</span>{'\n'}
                  {'}'};
                </code>
              </pre>
            </div>
          </div>

          {/* Right 4 Core Capabilities */}
          <div className="about-pillars-grid">
            {ABOUT_CONTENT.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || Code2;
              return (
                <motion.article
                  key={pillar.id}
                  className={`glass-panel about-pillar-card accent-${pillar.accent} about-reveal`}
                  whileHover={reducedMotion ? undefined : { y: -6, scale: 1.015 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                >
                  <div className="pillar-icon-orb">
                    <Icon size={22} />
                  </div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
