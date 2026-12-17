import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  ArrowUpRight,
} from 'lucide-react';
import { profile } from '../data/profile';
import SectionHeader from '../components/SectionHeader';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = profile.socials.email;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-panel__glow" aria-hidden="true" />

          <div className="contact-panel__intro">
            <SectionHeader
              eyebrow="Contact"
              title="Let's build something reliable together"
              description="Open to Full Stack Developer roles, enterprise web application projects, and technical collaborations. Feel free to reach out through any channel below."
            />

            <div className="contact-panel__cta">
              <a href={profile.socials.email} className="btn btn--primary">
                <Send size={17} />
                Send Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn btn--secondary"
              >
                {copied ? <Check size={17} /> : <Copy size={17} />}
                {copied ? 'Email Copied' : 'Copy Email'}
              </button>
            </div>
          </div>

          <div className="contact-cards">
            <a href={profile.socials.email} className="contact-card">
              <div className="contact-card__icon contact-card__icon--blue">
                <Mail size={20} />
              </div>
              <div className="contact-card__content">
                <span className="contact-card__label">Email</span>
                <span className="contact-card__value">{profile.email}</span>
              </div>
              <ArrowUpRight size={18} className="contact-card__arrow" />
            </a>

            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <div className="contact-card__icon contact-card__icon--purple">
                <Github size={20} />
              </div>
              <div className="contact-card__content">
                <span className="contact-card__label">GitHub</span>
                <span className="contact-card__value">{profile.socials.githubLabel}</span>
              </div>
              <ArrowUpRight size={18} className="contact-card__arrow" />
            </a>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <div className="contact-card__icon contact-card__icon--cyan">
                <Linkedin size={20} />
              </div>
              <div className="contact-card__content">
                <span className="contact-card__label">LinkedIn</span>
                <span className="contact-card__value">{profile.socials.linkedinLabel}</span>
              </div>
              <ArrowUpRight size={18} className="contact-card__arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
