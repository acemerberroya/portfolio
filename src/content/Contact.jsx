import { useState } from 'react';
import { profile } from '../data/profile.js';
import Section from './Section.jsx';

function CopyIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function CopyButton({ value, label }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className={`copy-btn ${copied ? 'is-copied' : ''}`}
      onClick={handleCopy}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span>{copied ? 'Copied' : 'Copy'}</span>
      <span className="visually-hidden"> {label}</span>
    </button>
  );
}

export default function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Get in Touch"
      title="Contact"
      intro="Have a project, freelance inquiry, or internship opportunity in mind? Reach out directly."
    >
      <div className="contact-grid">
        <div className="card contact-card">
          <div className="contact-card-info">
            <span className="contact-label">Email</span>
            <a className="contact-value" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          <CopyButton value={profile.email} label="email address" />
        </div>

        <div className="card contact-card">
          <div className="contact-card-info">
            <span className="contact-label">Phone</span>
            <a className="contact-value" href={profile.phoneHref}>
              {profile.phone}
            </a>
          </div>
          <CopyButton value={profile.phone} label="phone number" />
        </div>

        <div className="card contact-card">
          <div className="contact-card-info">
            <span className="contact-label">GitHub</span>
            <a
              className="contact-value"
              href={profile.githubHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile.github}
            </a>
          </div>
          <CopyButton value={profile.githubHref} label="GitHub profile" />
        </div>

        <div className="card contact-card">
          <div className="contact-card-info">
            <span className="contact-label">Location</span>
            <span className="contact-value">{profile.location}</span>
          </div>
        </div>
      </div>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="footer-note">Built with React &amp; Vite · {profile.location}</p>
      </footer>
    </Section>
  );
}
