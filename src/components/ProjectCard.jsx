import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card__media">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="project-card__image"
          loading="lazy"
        />
        <span className="project-card__category">{project.category}</span>
      </div>

      <div className="project-card__body">
        <div className="project-card__header">
          <h3 className="project-card__title">{project.title}</h3>
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="project-card__corner-link"
            aria-label={`Open ${project.title} live demo`}
          >
            <ArrowUpRight size={18} />
          </a>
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
