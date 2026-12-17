import { useMemo, useState } from 'react';
import { projects } from '../data/projects';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import Reveal from '../components/Reveal';

const filterOptions = [
  { id: 'all', label: 'All Projects' },
  { id: 'live', label: 'Live Web Apps' },
  { id: 'enterprise', label: 'Enterprise Systems' },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((project) => project.group === activeFilter);
  }, [activeFilter]);

  const getCount = (id) =>
    id === 'all' ? projects.length : projects.filter((p) => p.group === id).length;

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-top">
          <SectionHeader
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Live deployed web applications and internal enterprise systems crafted with clean architecture and responsive design."
          />

          <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
            {filterOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === option.id}
                className={`filter-pill ${activeFilter === option.id ? 'filter-pill--active' : ''}`}
                onClick={() => setActiveFilter(option.id)}
              >
                <span>{option.label}</span>
                <span className="filter-pill__count">{getCount(option.id)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 70}>
              <ProjectCard project={project} onSelect={setSelectedProject} />
            </Reveal>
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
