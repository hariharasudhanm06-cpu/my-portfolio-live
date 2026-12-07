import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Orbit, Sparkles, Sliders, Cpu } from 'lucide-react';
import CanvasErrorBoundary from './CanvasErrorBoundary';
import './CreativeLab.css';

gsap.registerPlugin(ScrollTrigger);

const CreativeCanvas = lazy(() => import('./scenes/CreativeCanvas'));

const MODES = [
  { id: 'orbit', label: 'Spatial Orbit', desc: 'Balanced orbital drift with cursor-linked camera tracking.' },
  { id: 'core', label: 'Liquid Core', desc: 'High-amplitude harmonic wobble & organic mesh distortion.' },
  { id: 'wireframe', label: 'Wireframe Grid', desc: 'Architectural geometry topology with neon edge emission.' },
];

const PALETTES = [
  { id: 'violet', label: 'Cyber Violet', swatch: '#8b5cf6' },
  { id: 'blue', label: 'Electric Blue', swatch: '#3b82f6' },
  { id: 'cyan', label: 'Hyper Cyan', swatch: '#06b6d4' },
];

export default function CreativeLab({ performance }) {
  const [mode, setMode] = useState('orbit');
  const [paletteKey, setPaletteKey] = useState('violet');
  const sectionRef = useRef(null);

  useEffect(() => {
    if (performance.reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.lab-reveal', {
        y: 38,
        opacity: 0,
        duration: 0.85,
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
  }, [performance.reducedMotion]);

  return (
    <section id="creative-lab" ref={sectionRef} className="section-pad creative-lab-section">
      <div className="container">
        <div className="glass-panel lab-shell lab-reveal">
          <div className={`lab-animated-gradient palette-${paletteKey}`} aria-hidden="true" />

          <div className="lab-grid">
            {/* Left Interactive Controls */}
            <div className="lab-controls-col">
              <div className="section-eyebrow">
                <span className="section-eyebrow-dot" />
                <span>INTERACTIVE PLAYGROUND</span>
              </div>

              <h2 className="section-title gradient-text">
                MOTION &amp; 3D CRAFT
              </h2>

              <p className="lab-lead">
                Move your cursor across the viewport to shift camera perspective, switch geometry shaders, and tune real-time WebGL lighting.
              </p>

              {/* Mode Selector Cards */}
              <div className="lab-mode-list">
                {MODES.map((item) => {
                  const active = item.id === mode;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      className={`lab-mode-card ${active ? 'is-active' : ''}`}
                      onClick={() => setMode(item.id)}
                      whileHover={performance.reducedMotion ? undefined : { x: 4 }}
                    >
                      <div className="lab-mode-title-row">
                        <span className="lab-mode-title">{item.label}</span>
                        <Orbit size={15} />
                      </div>
                      <p className="lab-mode-desc">{item.desc}</p>
                    </motion.button>
                  );
                })}
              </div>

              {/* Palette Controls */}
              <div className="lab-palette-bar">
                <span className="lab-palette-label">
                  <Sliders size={14} /> Lighting Spectrum
                </span>
                <div className="lab-palette-buttons">
                  {PALETTES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`palette-pill ${paletteKey === p.id ? 'is-active' : ''}`}
                      onClick={() => setPaletteKey(p.id)}
                    >
                      <span className="palette-dot" style={{ background: p.swatch }} />
                      <span>{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Interactive 3D Viewport */}
            <div className="lab-viewport-col">
              <div className="lab-viewport-frame">
                <div className="lab-hud-top">
                  <span className="hud-chip">
                    <Sparkles size={13} /> WebGL Real-Time Scene
                  </span>
                  <span className="hud-chip">
                    <Cpu size={13} /> Pointer Parallax Active
                  </span>
                </div>

                <div className="lab-canvas-wrap">
                  <CanvasErrorBoundary fallback={<div className="lab-fallback">Interactive 3D Scene</div>}>
                    <Suspense fallback={<div className="lab-fallback">Loading 3D Scene...</div>}>
                      <CreativeCanvas
                        mode={mode}
                        paletteKey={paletteKey}
                        isMobile={performance.isMobile}
                        reducedMotion={performance.reducedMotion}
                        dpr={performance.dpr}
                      />
                    </Suspense>
                  </CanvasErrorBoundary>
                </div>

                <div className="lab-hud-bottom">
                  <span>Mode: {mode.toUpperCase()}</span>
                  <span>Spectrum: {paletteKey.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
