import { Cpu, Database, Layers } from 'lucide-react';
import { profile } from '../data/profile';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

const iconMap = {
  Layers,
  Database,
  Cpu,
};

export default function About() {
  const { about } = profile;

  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="About Me"
            title={about.heading}
            description="Bridging enterprise IT operations with modern full stack software engineering."
          />
        </Reveal>

        <div className="about-grid">
          <Reveal delay={80}>
            <div className="about-story">
              <div className="about-story__text">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="stats-row">
                {about.stats.map((stat) => (
                  <div key={stat.label} className="stat-card">
                    <span className="stat-card__value text-gradient">{stat.value}</span>
                    <span className="stat-card__label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="about-highlights">
            {about.highlights.map((item, idx) => {
              const Icon = iconMap[item.icon] || Layers;
              return (
                <Reveal key={item.title} delay={120 + idx * 80}>
                  <div className="highlight-card">
                    <div className="highlight-card__icon">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="highlight-card__title">{item.title}</h3>
                      <p className="highlight-card__desc">{item.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
