import { ExternalLink, Github, Eye } from 'lucide-react';

export default function ProjectCard({ project, onSelect }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <article className="project-card spotlight-card" onMouseMove={handleMouseMove}>
      <button
        type="button"
        className="project-card__media"
        onClick={() => onSelect?.(project)}
        aria-label={`Inspect details of ${project.title}`}
      >
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="project-card__image"
          loading="lazy"
        />
        <span className="project-card__category">{project.category}</span>
        <span className="project-card__preview-hint">
          <Eye size={14} />
          Quick View
        </span>
      </button>

      <div className="project-card__body">
        <div className="project-card__header">
          <h3 className="project-card__title">{project.title}</h3>
          <button
            type="button"
            onClick={() => onSelect?.(project)}
            className="project-card__corner-link"
            aria-label={`View ${project.title} details`}
            title="View Architecture & Details"
          >
            <Eye size={17} />
          </button>
        </div>

        <p className="project-card__description">{project.description}</p>

        <div className="project-card__stack" aria-label="Technology stack">
          {project.techStack.map((tech) => (
            <span key={tech} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card__actions">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn--sm btn--ghost"
          >
            <Github size={16} />
            GitHub
          </a>
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn--sm btn--secondary"
          >
            <ExternalLink size={16} />
            Live Demo
          </a>
        </div>
      </div>
    </article>
  );
}
