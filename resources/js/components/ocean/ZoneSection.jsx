import React from 'react';

/**
 * Semantic zone wrapper. Legacy ids remain as invisible anchors so existing
 * links, the command palette and shared CV links keep working.
 */
export default function ZoneSection({ id, aliases = [], index, label, className = '', children }) {
  return (
    <section id={id} className={`zone-section ${className}`} aria-labelledby={`${id}-title`}>
      {aliases.map((alias) => (
        <span key={alias} id={alias} className="anchor-alias" aria-hidden="true" />
      ))}
      {label && (
        <div className="zone-marker">
          <span className="zone-marker-index">{String(index).padStart(2, '0')}</span>
          <span className="zone-marker-line" />
          <span className="zone-marker-label">{label}</span>
        </div>
      )}
      {children}
    </section>
  );
}
