import { ArrowUp, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand-block">
          <a href="#home" className="navbar__brand">
            <span className="navbar__logo-icon">
              <Terminal size={16} />
            </span>
            <span className="navbar__brand-text">
              {profile.brand.replace('.', '')}
              <span className="text-gradient">.</span>
            </span>
          </a>
          <p className="footer__tagline">
            Crafting dependable full stack software with clean architecture.
          </p>
        </div>

        <div className="footer__links">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={profile.socials.email}
            className="icon-btn"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="icon-btn icon-btn--top"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} {profile.name}. All rights reserved.</p>
        <p>Built with React, Vite &amp; CSS3</p>
      </div>
    </footer>
  );
}
