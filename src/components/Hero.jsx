import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Mail, Sparkles } from 'lucide-react';
import CanvasErrorBoundary from './CanvasErrorBoundary';
import { HERO_CONTENT, PORTFOLIO_CONFIG } from '../data/portfolioData';
import './Hero.css';

const HeroCanvas = lazy(() => import('./scenes/HeroCanvas'));

function HeroCanvasFallback() {
  return <div className="hero-fallback-glow" aria-hidden="true" />;
}

export default function Hero({ performance }) {
  const scrollToSection = (selector) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      {/* 3D Background Stage */}
      <div className="hero-canvas-layer" aria-hidden="true">
        <CanvasErrorBoundary fallback={<HeroCanvasFallback />}>
          <Suspense fallback={<HeroCanvasFallback />}>
            <HeroCanvas
              isMobile={performance.isMobile}
              reducedMotion={performance.reducedMotion}
              dpr={performance.dpr}
            />
          </Suspense>
        </CanvasErrorBoundary>
      </div>

      {/* Subtle radial vignette for readable typography */}
      <div className="hero-vignette" aria-hidden="true" />

      <div className="container hero-content-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="hero-identity-pill"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <span className="pulse-dot" />
            <span className="hero-dev-name">{PORTFOLIO_CONFIG.developerName}</span>
            <span className="hero-divider">•</span>
            <span className="hero-role">{PORTFOLIO_CONFIG.roleTitle}</span>
          </motion.div>

          <motion.h1
            className="hero-heading"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-heading-line">CRAFTING</span>
            <span className="hero-heading-line neon-gradient-text">DIGITAL</span>
            <span className="hero-heading-line">EXPERIENCES</span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.36, duration: 0.75 }}
          >
            {HERO_CONTENT.subtitle}
          </motion.p>

          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.7 }}
          >
            <button
              type="button"
              className="btn-primary"
              onClick={() => scrollToSection('#projects')}
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowDownRight size={18} />
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={() => scrollToSection('#contact')}
            >
              <Mail size={17} />
              <span>{HERO_CONTENT.secondaryCta}</span>
            </button>
          </motion.div>

          <motion.div
            className="hero-meta-strip"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            <span className="hero-meta-chip">
              <Sparkles size={14} /> Interactive 3D Web
            </span>
            <span className="hero-meta-chip">Modern Business Websites</span>
            <span className="hero-meta-chip">Responsive Across All Screens</span>
          </motion.div>
        </motion.div>
      </div>

      <button
        type="button"
        className="hero-scroll-cue"
        onClick={() => scrollToSection('#about')}
        aria-label="Scroll down to About section"
      >
        <span className="scroll-mouse">
          <span className="scroll-wheel" />
        </span>
        <span className="scroll-label">SCROLL TO EXPLORE</span>
      </button>
    </section>
  );
}
