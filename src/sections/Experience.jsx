import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { experiences } from '../data/experience';
import SectionHeader from '../components/SectionHeader';

export default function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow="Career Journey"
          title="Work & Development Experience"
          description="Progressive experience across IT operations, internal systems engineering, and full stack web application development."
        />

        <div className="timeline">
          {experiences.map((exp, index) => (
            <article key={exp.id} className="timeline-item">
              <div className="timeline-item__marker" aria-hidden="true">
                <span className="timeline-item__dot" />
                {index !== experiences.length - 1 && (
                  <span className="timeline-item__line" />
                )}
              </div>

              <div className="timeline-card">
                <div className="timeline-card__top">
                  <div>
                    <h3 className="timeline-card__role">{exp.role}</h3>
                    <p className="timeline-card__company">
                      <Briefcase size={15} />
                      <span>{exp.company}</span>
                    </p>
                  </div>
                  <div className="timeline-card__meta">
                    <span className="timeline-badge">
                      <Calendar size={13} />
                      {exp.period}
                    </span>
                    <span className="timeline-type">{exp.type}</span>
                  </div>
                </div>

                <p className="timeline-card__desc">{exp.description}</p>

                <ul className="timeline-card__list">
                  {exp.achievements.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="timeline-card__tech">
                  {exp.tech.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
