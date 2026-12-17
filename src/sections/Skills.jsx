import { useState } from 'react';
import {
  Database,
  Layout,
  Server,
  Wrench,
  ArrowRight,
  Container,
  Globe,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

const iconMap = {
  Layout,
  Server,
  Database,
  Wrench,
};

const architectureFlow = [
  { label: 'React + CSS3', role: 'Client UI', icon: Globe },
  { label: 'Spring Boot', role: 'REST API Layer', icon: Server },
  { label: 'MyBatis', role: 'SQL Mapping', icon: Layout },
  { label: 'Oracle / MySQL', role: 'Data Store', icon: Database },
  { label: 'Docker & Git', role: 'CI / Runtime', icon: Container },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <div className="projects-top">
          <SectionHeader
            eyebrow="Technical Skills"
            title="Tools & technologies I work with"
            description="A focused full stack toolkit spanning responsive frontends, Java Spring Boot APIs, relational databases, and modern developer tooling."
          />

          <div className="filter-bar" role="tablist" aria-label="Filter skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`filter-pill ${activeCategory === 'all' ? 'filter-pill--active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All Stack
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`filter-pill ${activeCategory === cat.id ? 'filter-pill--active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Full Stack Architecture Flow Strip */}
        <Reveal>
          <div className="arch-strip" aria-label="Full stack architecture flow">
            {architectureFlow.map((node, index) => {
              const NodeIcon = node.icon;
              return (
                <div key={node.label} className="arch-strip__group">
                  <div className="arch-node">
                    <span className="arch-node__icon">
                      <NodeIcon size={16} />
                    </span>
                    <div>
                      <span className="arch-node__label">{node.label}</span>
                      <span className="arch-node__role">{node.role}</span>
                    </div>
                  </div>
                  {index < architectureFlow.length - 1 && (
                    <ArrowRight size={15} className="arch-strip__arrow" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className={`skills-grid ${visibleCategories.length === 1 ? 'skills-grid--single' : ''}`}>
          {visibleCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Layout;
            return (
              <Reveal key={category.id} delay={idx * 70}>
                <div
                  className={`skill-card spotlight-card skill-card--${category.accent}`}
                  onMouseMove={handleMouseMove}
                >
                  <div className="skill-card__header">
                    <div className={`skill-card__icon skill-card__icon--${category.accent}`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="skill-card__title">{category.title}</h3>
                      <p className="skill-card__subtitle">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="skill-items">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="skill-pill">
                        <div className="skill-pill__top">
                          <span className="skill-pill__name">{skill.name}</span>
                          {skill.percent && (
                            <span className="skill-pill__pct">{skill.percent}%</span>
                          )}
                        </div>
                        <span className="skill-pill__level">{skill.level}</span>
                        {skill.percent && (
                          <div className="skill-meter" aria-hidden="true">
                            <div
                              className={`skill-meter__fill skill-meter__fill--${category.accent}`}
                              style={{ width: `${skill.percent}%` }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
