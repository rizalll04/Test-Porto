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
import Reveal from '../components/Reveal';

export default function Contact({ onNotify }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', subject: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      onNotify?.('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = profile.socials.email;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subjectText = form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`;
    const bodyText = `Hi ${profile.name},\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim() || 'Portfolio Visitor'}`;
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoUrl;
    onNotify?.('Opening your email client with drafted message');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <div className="contact-panel__glow" aria-hidden="true" />

            <div className="contact-panel__left">
              <SectionHeader
                eyebrow="Contact"
                title="Let's build something reliable together"
                description="Open to Full Stack Developer collaborations, enterprise web applications, and digital product projects. Reach out directly or compose a quick message."
              />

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

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__header">
                <h3 className="contact-form__title">Quick Message</h3>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn--sm btn--ghost"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy Email'}
                </button>
              </div>

              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Alex Santoso"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project Collaboration / Job Opportunity"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or role..."
                  className="form-input form-textarea"
                />
              </div>

              <button type="submit" className="btn btn--primary contact-form__submit">
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
