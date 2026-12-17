import { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, Layers } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      onClick={onClose}
    >
      <div className="project-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="project-modal__close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={20} />
        </button>

        <div className="project-modal__media">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="project-modal__image"
          />
          <span className="project-card__category">{project.category}</span>
        </div>

        <div className="project-modal__content">
          <h3 className="project-modal__title">{project.title}</h3>
          <p className="project-modal__desc">{project.description}</p>

          {project.highlights && project.highlights.length > 0 && (
            <div className="project-modal__section">
              <h4 className="project-modal__label">
                <Layers size={15} />
                Key Highlights &amp; Architecture
              </h4>
              <ul className="project-modal__list">
                {project.highlights.map((item, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="project-modal__section">
            <h4 className="project-modal__label">Technology Stack</h4>
            <div className="project-card__stack">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="project-modal__actions">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--secondary"
            >
              <Github size={17} />
              View on GitHub
            </a>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary"
            >
              <ExternalLink size={17} />
              Open Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
