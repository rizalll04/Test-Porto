import { ArrowRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { profile } from '../data/profile';
import CodingIllustration from '../components/CodingIllustration';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__orb hero__orb--blue" />
        <div className="hero__orb hero__orb--purple" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="status-pill">
            <span className="status-pill__dot" />
            <Sparkles size={14} />
            <span>{profile.availability}</span>
          </div>

          <p className="hero__greeting">Hello, I&apos;m</p>
          <h1 className="hero__name">{profile.name}</h1>
          <h2 className="hero__role">
            <span className="text-gradient">{profile.role}</span>
          </h2>

          <p className="hero__description">{profile.heroDescription}</p>

          <div className="hero__cta">
            <a href="#projects" className="btn btn--primary">
              View Projects
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn--secondary">
              Contact Me
            </a>
          </div>

          <div className="hero__socials" aria-label="Social media links">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="social-chip"
              aria-label="GitHub Profile"
            >
              <Github size={17} />
              <span>GitHub</span>
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-chip"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={17} />
              <span>LinkedIn</span>
            </a>
            <a
              href={profile.socials.email}
              className="social-chip"
              aria-label="Send Email"
            >
              <Mail size={17} />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <CodingIllustration />
        </div>
      </div>
    </section>
  );
}
