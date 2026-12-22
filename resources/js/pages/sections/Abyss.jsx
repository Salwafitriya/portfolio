import React, { useState } from 'react';
import { FaEnvelope, FaLinkedinIn, FaGithub, FaArrowRight, FaArrowUp, FaCheck, FaCopy } from 'react-icons/fa';
import { contact, navItems } from '../../data/site';
import ZoneSection from '../../components/ocean/ZoneSection';
import Reveal from '../../components/ui/Reveal';
import CinematicText from '../../components/ui/CinematicText';

const zone = navItems[5];
const links = [
  { ...contact.linkedin, icon: FaLinkedinIn },
  { ...contact.github, icon: FaGithub },
];

export default function Abyss() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — the mailto link remains available.
    }
  };

  return (
    <ZoneSection id={zone.id} aliases={zone.aliases} index={5} label={zone.label}>
      <div className="zone-container">
        <Reveal className="glass-card contact-panel">
          <p className="section-eyebrow">The Abyss · Contact</p>
          <CinematicText as="h2" id="abyss-title" className="section-title" lines={[
            "Let's build something",
            'worth the depth.',
          ]} />
          <p className="section-lede">
            Open to professional opportunities, project collaborations, and conversations around enterprise
            systems, business analysis, data analytics, and software development.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a className="btn-primary" href={`mailto:${contact.email}`}>
              <FaEnvelope size={14} /> Say hello <FaArrowRight size={12} />
            </a>
            <button type="button" className="btn-ghost" onClick={copyEmail} aria-label="Copy email address">
              {contact.email}
              {copied ? <FaCheck size={13} /> : <FaCopy size={13} />}
            </button>
          </div>
          <p className="mt-3 h-4 font-mono-tag text-[11px]" style={{ color: 'var(--accent)' }} aria-live="polite">
            {copied ? '✓ Email copied to clipboard' : ''}
          </p>

          <div className="contact-links">
            <a className="contact-card" href={`mailto:${contact.email}`}>
              <span className="contact-icon"><FaEnvelope size={18} /></span>
              <span>
                <span className="block text-sm font-semibold">Email</span>
                <span className="block text-xs" style={{ color: 'var(--text-muted)' }}>{contact.email}</span>
              </span>
              <FaArrowRight size={13} className="ml-auto opacity-50" />
            </a>
            {links.map(({ label, handle, href, icon: Icon }) => (
              <a className="contact-card" key={label} href={href} target="_blank" rel="noopener noreferrer">
                <span className="contact-icon"><Icon size={18} /></span>
                <span>
                  <span className="block text-sm font-semibold">{label}</span>
                  <span className="block text-xs" style={{ color: 'var(--text-muted)' }}>{handle}</span>
                </span>
                <FaArrowRight size={13} className="ml-auto opacity-50" />
              </a>
            ))}
          </div>

          <footer className="site-footer">
            <p>© {new Date().getFullYear()} Salwa Fitriya. All rights reserved.</p>
            <a className="inline-flex items-center gap-2 hover:opacity-70" href="#home">
              Back to the surface <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border" style={{ borderColor: 'var(--border)' }}><FaArrowUp size={10} /></span>
            </a>
          </footer>
        </Reveal>
      </div>
    </ZoneSection>
  );
}
