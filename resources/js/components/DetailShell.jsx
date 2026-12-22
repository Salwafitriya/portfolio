import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaShareNodes, FaCheck, FaCalendarDays, FaLocationDot } from 'react-icons/fa6';
import CinematicText from './ui/CinematicText';
import CompanyLogo from './ui/CompanyLogo';

/** Shared cinematic frame for every detail route. */
export default function DetailShell({
  backTo = '/',
  backLabel = 'Back to the surface',
  eyebrow,
  logo,
  title,
  subtitle,
  meta = [],
  children,
}) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — no-op.
    }
  };

  return (
    <div className="detail-page">
      <header className="detail-header">
        <div className="detail-container detail-actions">
          <button type="button" className="detail-pill" onClick={() => navigate(backTo)}>
            <FaArrowLeft size={11} /> {backLabel}
          </button>
          <button type="button" className="detail-pill" onClick={copyLink}>
            {copied ? <FaCheck size={11} /> : <FaShareNodes size={11} />}
            {copied ? 'Link copied' : 'Share'}
          </button>
        </div>

        <div className="detail-container">
          {logo && <div className="mb-5"><CompanyLogo src={logo} name={title} large /></div>}
          {eyebrow && <p className="detail-eyebrow">{eyebrow}</p>}
          <CinematicText as="h1" className="detail-title" lines={[title]} />
          {subtitle && <p className="detail-subtitle">{subtitle}</p>}
          {meta.length > 0 && (
            <div className="detail-meta">
              {meta.map((item) => (
                <span key={item.text} className="detail-meta-item">
                  {item.icon === 'calendar' ? <FaCalendarDays size={11} /> : null}
                  {item.icon === 'location' ? <FaLocationDot size={11} /> : null}
                  {item.text}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      <main className="detail-container detail-content">{children}</main>
    </div>
  );
}
