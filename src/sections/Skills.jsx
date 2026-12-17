import { Database, Layout, Server, Wrench } from 'lucide-react';
import { skillCategories } from '../data/skills';
import SectionHeader from '../components/SectionHeader';

const iconMap = {
  Layout,
  Server,
  Database,
  Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools & technologies I work with"
          description="A focused full stack toolkit spanning responsive frontends, Java Spring Boot APIs, relational databases, and modern developer tooling."
        />

        <div className="skills-grid">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.icon] || Layout;
            return (
              <div
                key={category.id}
                className={`skill-card skill-card--${category.accent}`}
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
                      <span className="skill-pill__name">{skill.name}</span>
                      <span className="skill-pill__level">{skill.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
