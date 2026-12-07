import React from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';
import { NAV_LINKS, PORTFOLIO_CONFIG, SOCIAL_LINKS } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand-col">
            <div className="footer-brand">
              <Sparkles size={16} className="footer-brand-icon" />
              <span>{PORTFOLIO_CONFIG.developerName}</span>
            </div>
            <p className="footer-tagline">
              {PORTFOLIO_CONFIG.roleTitle} — Crafting modern, responsive, and interactive digital experiences.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer Quick Navigation">
            <span className="footer-col-label">NAVIGATION</span>
            <div className="footer-links">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="footer-socials">
            <span className="footer-col-label">PROFILES</span>
            <div className="footer-links">
              {SOCIAL_LINKS.map((item) => {
                const configured = Boolean(item.url && item.url.trim().length > 0);
                return configured ? (
                  <a
                    key={item.id}
                    href={item.url}
                    target={item.id === 'email' ? undefined : '_blank'}
                    rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                  >
                    {item.label}
                  </a>
                ) : (
                  <span key={item.id} className="footer-unconfigured-link">
                    {item.label} (pending URL)
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {year} {PORTFOLIO_CONFIG.developerName}. All rights reserved.
          </p>

          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
