import { useEffect, useState } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Sparkles, Command } from 'lucide-react';
import { profile } from '../data/profile';
import CodingIllustration from '../components/CodingIllustration';

const rotatingRoles = [
  'Full Stack Developer',
  'Java & Spring Boot Engineer',
  'React Frontend Architect',
  'IT Software Specialist',
];

export default function Hero({ onOpenPalette }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(rotatingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFull = rotatingRoles[roleIndex];
    let timeout;

    if (!isDeleting && displayText === currentFull) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    } else {
      const nextText = isDeleting
        ? currentFull.slice(0, displayText.length - 1)
        : currentFull.slice(0, displayText.length + 1);
      timeout = setTimeout(() => setDisplayText(nextText), isDeleting ? 35 : 65);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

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
          <h2 className="hero__role" aria-live="polite">
            <span className="text-gradient">{displayText}</span>
            <span className="typing-cursor" aria-hidden="true" />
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
            <button
              type="button"
              onClick={onOpenPalette}
              className="btn btn--ghost hero__cmd-btn"
            >
              <Command size={15} />
              Ctrl + K
            </button>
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
