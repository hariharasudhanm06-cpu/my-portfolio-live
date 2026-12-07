import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Building2,
  Dumbbell,
  HeartPulse,
  ShoppingBag,
  Smartphone,
  UtensilsCrossed,
} from 'lucide-react';
import { SERVICES_LIST } from '../data/portfolioData';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = {
  building: Building2,
  utensils: UtensilsCrossed,
  shopping: ShoppingBag,
  heartPulse: HeartPulse,
  dumbbell: Dumbbell,
  smartphone: Smartphone,
};

export default function Services({ reducedMotion }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-reveal', {
        y: 38,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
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
    <section id="services" ref={sectionRef} className="section-pad services-section">
      <div className="container">
        <div className="services-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" />
            <span>SPECIALIZED SOLUTIONS</span>
          </div>
          <h2 className="section-title gradient-text">WHAT I DO</h2>
          <p className="section-subtitle">
            Dedicated web design and frontend engineering tailored for local and growing businesses.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES_LIST.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconKey] || Building2;
            return (
              <motion.article
                key={service.id}
                className={`glass-panel service-card glow-${service.glow} service-reveal`}
                whileHover={reducedMotion ? undefined : { y: -8, scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              >
                <div className="service-card-head">
                  <div className="service-3d-icon-stage" aria-hidden="true">
                    <div className="service-3d-plate">
                      <Icon size={24} />
                    </div>
                  </div>
                  <span className="service-num">0{idx + 1}</span>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>

                <div className="service-bottom-line" aria-hidden="true" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
