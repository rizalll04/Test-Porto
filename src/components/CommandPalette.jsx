import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  ArrowRight,
  ExternalLink,
  Copy,
  Github,
  Linkedin,
  Terminal,
  Compass,
  X,
} from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

export default function CommandPalette({ isOpen, onClose, onNotify }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const navActions = profile.navLinks.map((link) => ({
      id: `nav-${link.href}`,
      group: 'Navigation',
      label: `Go to ${link.label}`,
      hint: link.href,
      icon: Compass,
      run: () => {
        const target = document.querySelector(link.href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const liveProjectActions = projects
      .filter((p) => p.demoUrl && p.demoUrl.includes('vercel.app'))
      .map((project) => ({
        id: `proj-${project.id}`,
        group: 'Live Projects',
        label: `Open ${project.title}`,
        hint: 'Live Demo',
        icon: ExternalLink,
        run: () => window.open(project.demoUrl, '_blank', 'noopener,noreferrer'),
      }));

    const quickActions = [
      {
        id: 'copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        hint: profile.email,
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            onNotify?.('Email copied to clipboard');
          } catch {
            window.location.href = profile.socials.email;
          }
        },
      },
      {
        id: 'open-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        hint: profile.socials.githubLabel,
        icon: Github,
        run: () =>
          window.open(profile.socials.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'open-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: profile.socials.linkedinLabel,
        icon: Linkedin,
        run: () =>
          window.open(profile.socials.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...navActions, ...liveProjectActions, ...quickActions];
  }, [onNotify]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="cmd-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-header">
          <Search size={18} className="cmd-header__icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search sections, projects, links..."
            className="cmd-input"
          />
          <button
            type="button"
            className="cmd-close"
            onClick={onClose}
            aria-label="Close command palette"
          >
            <X size={16} />
          </button>
        </div>

        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty">
              <Terminal size={20} />
              <span>No matching commands for &ldquo;{query}&rdquo;</span>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`cmd-item ${isSelected ? 'cmd-item--active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                >
                  <span className="cmd-item__left">
                    <span className="cmd-item__icon">
                      <Icon size={15} />
                    </span>
                    <span className="cmd-item__text">
                      <span className="cmd-item__label">{item.label}</span>
                      <span className="cmd-item__group">{item.group}</span>
                    </span>
                  </span>
                  <span className="cmd-item__right">
                    <span className="cmd-item__hint">{item.hint}</span>
                    <ArrowRight size={14} />
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> Navigate
          </span>
          <span>
            <kbd>↵</kbd> Select
          </span>
          <span>
            <kbd>Esc</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
}
