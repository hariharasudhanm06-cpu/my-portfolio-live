import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertCircle,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, SERVICES_LIST, SOCIAL_LINKS } from '../data/portfolioData';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_ICONS = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  fiverr: Briefcase,
  upwork: Briefcase,
};

export default function Contact({ reducedMotion }) {
  const sectionRef = useRef(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: SERVICES_LIST[0].title,
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const hasBackend = Boolean(
    PORTFOLIO_CONFIG.contactFormEndpoint && PORTFOLIO_CONFIG.contactFormEndpoint.trim().length > 0
  );

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus({
        type: 'error',
        text: 'Please fill out your name, email address, and project message.',
      });
      return;
    }

    if (!hasBackend) {
      setStatus({
        type: 'demo',
        text: `Demo Preview: Your inquiry for "${formState.projectType}" was validated locally. Connect a real endpoint in PORTFOLIO_CONFIG.contactFormEndpoint to deliver live emails.`,
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });
    try {
      const res = await fetch(PORTFOLIO_CONFIG.contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formState),
      });
      if (!res.ok) throw new Error('Submission failed');
      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been sent successfully.',
      });
      setFormState({
        name: '',
        email: '',
        projectType: SERVICES_LIST[0].title,
        message: '',
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not send message right now. Please verify your configured contact endpoint.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="section-pad contact-section">
      <div className="container">
        <div className="contact-header contact-reveal">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" />
            <span>START A CONVERSATION</span>
          </div>
          <h2 className="section-title gradient-text">LET'S BUILD SOMETHING AMAZING</h2>
          <p className="section-subtitle">
            Have a project in mind? Let's work together.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Editable Socials & Availability Card */}
          <div className="contact-info-col contact-reveal">
            <div className="glass-panel contact-profile-card">
              <div className="contact-availability">
                <span className="pulse-dot" />
                <span>{PORTFOLIO_CONFIG.availabilityLabel}</span>
              </div>

              <h3 className="contact-card-heading">{PORTFOLIO_CONFIG.developerName}</h3>
              <p className="contact-card-sub">
                {PORTFOLIO_CONFIG.roleTitle} crafting modern, responsive websites tailored to your brand and customers.
              </p>

              <div className="social-links-block">
                <span className="social-block-label">CONNECT &amp; FREELANCE PROFILES</span>
                <div className="social-links-list">
                  {SOCIAL_LINKS.map((item) => {
                    const Icon = SOCIAL_ICONS[item.id] || Briefcase;
                    const configured = Boolean(item.url && item.url.trim().length > 0);
                    if (configured) {
                      return (
                        <a
                          key={item.id}
                          href={item.url}
                          target={item.id === 'email' ? undefined : '_blank'}
                          rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                          className="social-link-row is-configured"
                        >
                          <span className="social-row-left">
                            <Icon size={17} />
                            <span>{item.label}</span>
                          </span>
                          <ArrowUpRight size={16} />
                        </a>
                      );
                    }

                    return (
                      <div key={item.id} className="social-link-row is-unconfigured">
                        <span className="social-row-left">
                          <Icon size={17} />
                          <span>{item.label}</span>
                        </span>
                        <span className="social-placeholder-hint">Add URL in portfolioData.js</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="glass-panel contact-form-card contact-reveal"
            noValidate
          >
            <div className="form-mode-banner">
              <span className={`form-mode-badge ${hasBackend ? 'is-live' : 'is-demo'}`}>
                <Sparkles size={13} />
                {hasBackend ? 'Live Contact Endpoint Connected' : 'Demo Contact Form (No Backend Connected)'}
              </span>
            </div>

            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formState.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-project-type">Project Type</label>
              <select
                id="contact-project-type"
                name="projectType"
                value={formState.projectType}
                onChange={handleChange}
              >
                {SERVICES_LIST.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Custom Web Project">Custom Web Project</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me about your business, goals, and timeline..."
                value={formState.message}
                onChange={handleChange}
                required
              />
            </div>

            {status.type !== 'idle' && (
              <div className={`form-feedback is-${status.type}`} role="status">
                {status.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
                <span>{status.text}</span>
              </div>
            )}

            <button type="submit" className="btn-primary contact-submit-btn" disabled={submitting}>
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              <Send size={17} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
