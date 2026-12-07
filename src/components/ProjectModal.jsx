import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Info, Layers, X } from 'lucide-react';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  const hasLiveUrl = Boolean(project?.liveUrl && project.liveUrl.trim().length > 0);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            className="glass-panel project-modal-card"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close project preview"
            >
              <X size={20} />
            </button>

            <div className="modal-preview-frame">
              <img src={project.image} alt={`${project.title} preview`} />
            </div>

            <div className="modal-body">
              <div className="modal-meta-row">
                <span className="modal-category">{project.category}</span>
                <span className={`modal-status ${hasLiveUrl ? 'is-live' : 'is-demo'}`}>
                  {hasLiveUrl ? 'Live Website Connected' : 'Interactive Demo Preview'}
                </span>
              </div>

              <h3 id="modal-project-title" className="modal-title">
                {project.title}
              </h3>

              <p className="modal-description">{project.description}</p>

              <div className="modal-highlights">
                {project.highlights.map((item) => (
                  <span key={item} className="modal-highlight-chip">
                    <Layers size={13} />
                    {item}
                  </span>
                ))}
              </div>

              {hasLiveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary modal-action-btn"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight size={18} />
                </a>
              ) : (
                <div className="modal-demo-notice">
                  <Info size={18} />
                  <div>
                    <strong>Demo Showcase Mode</strong>
                    <p>
                      No live URL is configured yet. Add the client website link to{' '}
                      <code>liveUrl</code> and swap the preview image in{' '}
                      <code>src/data/portfolioData.js</code> when ready.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
