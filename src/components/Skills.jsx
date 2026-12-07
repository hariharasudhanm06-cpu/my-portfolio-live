import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CanvasErrorBoundary from './CanvasErrorBoundary';
import { SKILLS_LIST } from '../data/portfolioData';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const SkillsCanvas = lazy(() => import('./scenes/SkillsCanvas'));

export default function Skills({ performance }) {
  const [activeId, setActiveId] = useState(SKILLS_LIST[3].id); // React initially highlighted
  const sectionRef = useRef(null);

  const activeSkill = SKILLS_LIST.find((s) => s.id === activeId) || SKILLS_LIST[0];

  useEffect(() => {
    if (performance.reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.skill-card-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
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
    <section id="skills" ref={sectionRef} className="section-pad skills-section">
      <div className="container">
        <div className="skills-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" />
            <span>CORE CAPABILITIES</span>
          </div>
          <h2 className="section-title gradient-text">INTERACTIVE 3D SKILLS</h2>
          <p className="section-subtitle">
            Hover or select any capability card to inspect its live 3D holographic node.
          </p>
        </div>

        <div className="skills-stage-grid">
          {/* Interactive 3D Viewport */}
          <div className="glass-panel skills-3d-stage">
            <div
              className="skills-3d-aura"
              style={{
                background: `radial-gradient(circle, ${activeSkill.color}33 0%, transparent 68%)`,
              }}
              aria-hidden="true"
            />
            <div className="skills-3d-canvas-box">
              <CanvasErrorBoundary fallback={<div className="skills-3d-fallback">{activeSkill.name}</div>}>
                <Suspense fallback={<div className="skills-3d-fallback">{activeSkill.name}</div>}>
                  <SkillsCanvas
                    activeSkill={activeSkill}
                    isMobile={performance.isMobile}
                    reducedMotion={performance.reducedMotion}
                    dpr={performance.dpr}
                  />
                </Suspense>
              </CanvasErrorBoundary>
            </div>
            <div className="skills-stage-footer">
              <span className="stage-tag">{activeSkill.tag}</span>
              <h3 className="stage-name">{activeSkill.name}</h3>
              <p className="stage-summary">{activeSkill.summary}</p>
            </div>
          </div>

          {/* Floating Glass Skill Cards */}
          <div className="skills-cards-grid">
            {SKILLS_LIST.map((skill, idx) => {
              const isActive = skill.id === activeSkill.id;
              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  onMouseEnter={() => setActiveId(skill.id)}
                  onFocus={() => setActiveId(skill.id)}
                  onClick={() => setActiveId(skill.id)}
                  className={`glass-panel skill-glass-card skill-card-reveal ${
                    isActive ? 'is-active' : ''
                  }`}
                  whileHover={performance.reducedMotion ? undefined : { y: -5, rotateX: 3, rotateY: -3 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  style={{
                    '--skill-accent': skill.color,
                  }}
                >
                  <div className="skill-card-top">
                    <span className="skill-index">0{idx + 1}</span>
                    <span className="skill-orb" style={{ background: skill.color, boxShadow: `0 0 14px ${skill.color}` }} />
                  </div>
                  <div className="skill-card-body">
                    <span className="skill-tag">{skill.tag}</span>
                    <h3 className="skill-name">{skill.name}</h3>
                    <p className="skill-desc">{skill.summary}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
