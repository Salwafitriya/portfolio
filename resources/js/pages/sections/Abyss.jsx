import React, { useState } from 'react';
import { FaCheck, FaCopy } from 'react-icons/fa6';
import { contact, navItems } from '../../data/site';
import ZoneSection from '../../components/ocean/ZoneSection';
import Reveal from '../../components/ui/Reveal';

const zone = navItems[5];
const links = [contact.linkedin, contact.github];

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
      <div className="zone-container contact-editorial">
        <Reveal>
          <p className="section-eyebrow">Contact</p>
          <h2 id="abyss-title" className="contact-heading">Get in touch</h2>
          <p className="contact-note">
            Open to roles and collaborations in data analytics, software development, and enterprise systems.
          </p>
        </Reveal>

        <Reveal delay={80} className="contact-direct">
          <a className="contact-email" href={`mailto:${contact.email}`}>{contact.email}</a>
          <button type="button" className="contact-copy" onClick={copyEmail} aria-label="Copy email address">
            {copied ? <><FaCheck size={12} aria-hidden="true" /> Copied</> : <><FaCopy size={12} aria-hidden="true" /> Copy</>}
          </button>
          <span className="sr-only" aria-live="polite">{copied ? 'Email copied to clipboard' : ''}</span>
        </Reveal>

        <div className="contact-social">
          {links.map(({ label, handle, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">
              <strong>{label}</strong><span>{handle}</span>
            </a>
          ))}
        </div>

        <footer className="site-footer">
          <p>© {new Date().getFullYear()} Salwa Fitriya. All rights reserved.</p>
          <a href="#home">Back to the surface ↑</a>
        </footer>
      </div>
    </ZoneSection>
  );
}
