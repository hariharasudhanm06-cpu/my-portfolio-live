import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Eye, Layers } from 'lucide-react';
import { PROJECTS_LIST } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

function ProjectCard3D({ project, index, reducedMotion, isMobile, onSelect }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);

  const handleMouseMove = (e) => {
    if (reducedMotion || isMobile || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 14;
    const rx = (0.5 - y) * 14;
    setTilt({
      rx,
      ry,
      mx: Math.round(x * 100),
      my: Math.round(y * 100),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  const handleViewClick = () => {
    if (hasLiveUrl) {
      window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
    } else {
      onSelect(project);
    }
  };

  return (
    <motion.article
      ref={cardRef}
      className="project-card-outer project-reveal"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          reducedMotion || isMobile
            ? undefined
            : `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
                tilt.active ? -8 : 0
              }px)`,
      }}
    >
      <div
        className="glass-panel project-card-inner"
        style={{
          '--mx': `${tilt.mx}%`,
          '--my': `${tilt.my}%`,
        }}
      >
        <div className="project-spotlight" aria-hidden="true" />

        {/* Preview Image */}
        <div className="project-media-wrap">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="project-preview-img"
            loading="lazy"
          />
          <div className="project-media-overlay" />
          <span className="project-index-chip">0{index + 1}</span>
          <span className={`project-status-badge ${hasLiveUrl ? 'is-live' : 'is-demo'}`}>
            {hasLiveUrl ? 'Live Website' : 'Demo Preview'}
          </span>
        </div>

        {/* Details */}
        <div className="project-content">
          <span className="project-category">{project.category}</span>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-description">{project.description}</p>

          <div className="project-highlights">
            {project.highlights.map((tag) => (
              <span key={tag} className="project-highlight-pill">
                <Layers size={11} />
                {tag}
              </span>
            ))}
          </div>

          <div className="project-actions">
            <button
              type="button"
              className="project-view-btn"
              onClick={handleViewClick}
            >
              <span>{hasLiveUrl ? 'View Live Site' : 'View Project'}</span>
              {hasLiveUrl ? <ArrowUpRight size={16} /> : <Eye size={16} />}
            </button>

            <button
              type="button"
              className="project-details-btn"
              onClick={() => onSelect(project)}
              aria-label={`Inspect ${project.title} details`}
            >
              Details
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects({ performance }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (performance.reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-reveal', {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [performance.reducedMotion]);

  return (
    <section id="projects" ref={sectionRef} className="section-pad projects-section">
      <div className="container">
        <div className="projects-header">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              <span>SELECTED CLIENT SHOWCASE</span>
            </div>
            <h2 className="section-title gradient-text">FEATURED PROJECTS</h2>
          </div>
          <p className="section-subtitle">
            Interactive 3D showcase cards with replaceable preview visuals. Projects without a supplied live URL open as interactive Demo Previews.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS_LIST.map((project, index) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              index={index}
              reducedMotion={performance.reducedMotion}
              isMobile={performance.isMobile}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
