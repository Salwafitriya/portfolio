import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import OptimizedImage from '../ui/OptimizedImage';
import PhotoLightbox from '../PhotoLightbox';

const yearOf = (date = '') => date.match(/\d{4}/)?.[0] || '';

/** Numbered editorial credential index with an interactive preview. */
export default function CredentialIndex({ items, showFilters = true }) {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? null);
  const [expanded, setExpanded] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((c) => c.category).filter(Boolean)))],
    [items]
  );
  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return items.filter((c) => {
      const inCategory = filter === 'All' || c.category === filter;
      const matches = !term || [c.title, c.issuer, c.category, c.date].filter(Boolean).join(' ').toLowerCase().includes(term);
      return inCategory && matches;
    });
  }, [items, filter, query]);
  const active = visible.find((c) => c.id === selectedId) || visible[0];

  const lightboxItems = visible.map((c) => ({
    image: c.image,
    title: c.title,
    caption: [c.issuer, c.date].filter(Boolean).join(' · '),
  }));

  const select = (id) => setSelectedId(id);

  return (
    <div className="credential-index">
      <div className="credential-toolbar">
        {showFilters && categories.length > 2 && (
          <div className="credential-filters" role="group" aria-label="Filter credentials">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                className={`credential-filter ${filter === name ? 'is-active' : ''}`}
                aria-pressed={filter === name}
                onClick={() => { setFilter(name); setExpanded(null); }}
              >
                {name}
              </button>
            ))}
          </div>
        )}
        <input
          type="search"
          className="credential-search"
          aria-label="Search credentials"
          placeholder="Search credentials"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setExpanded(null); }}
        />
      </div>

      <div className="credential-split">
        <ol className="credential-list">
          {visible.map((cert, i) => {
            const isSelected = active?.id === cert.id;
            const isExpanded = expanded === cert.id;
            const year = yearOf(cert.date);
            return (
              <li
                key={cert.id}
                className={`credential-row ${isSelected ? 'is-active' : ''}`}
                onMouseEnter={() => setSelectedId(cert.id)}
                onFocus={() => setSelectedId(cert.id)}
              >
                <button
                  type="button"
                  className="credential-row-trigger"
                  aria-expanded={isExpanded}
                  aria-controls={`credential-panel-${cert.id}`}
                  onClick={() => {
                    select(cert.id);
                    setExpanded(isExpanded ? null : cert.id);
                  }}
                >
                  <span className="credential-number">{String(i + 1).padStart(2, '0')}</span>
                  <span className="credential-main">
                    <strong>{cert.title}</strong>
                    <span>{[cert.issuer, cert.category, year].filter(Boolean).join(' · ')}</span>
                  </span>
                  <FaArrowUpRightFromSquare size={12} className="credential-row-arrow" />
                </button>

                <div className="credential-row-links">
                  {cert.credentialUrl && (
                    <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">Verify credential</a>
                  )}
                  <Link to={`/certifications/${cert.slug || cert.id}`}>Details</Link>
                </div>

                <div id={`credential-panel-${cert.id}`} className={`credential-mobile-panel ${isExpanded ? 'is-open' : ''}`} hidden={!isExpanded}>
                  <OptimizedImage src={cert.image} alt={cert.title} loading="lazy" />
                </div>
              </li>
            );
          })}
        </ol>

        <aside className="credential-preview" aria-live="polite" aria-label="Certificate preview">
          {active && (
            <>
              <button
                type="button"
                className="credential-preview-frame"
                onClick={() => setPreviewOpen(visible.findIndex((c) => c.id === active.id))}
                aria-label={`Enlarge ${active.title}`}
              >
                <OptimizedImage key={active.id} src={active.image} alt={active.title} loading="lazy" />
              </button>
              <p className="credential-preview-caption">
                <strong>{active.title}</strong>
                <span>{[active.issuer, active.date].filter(Boolean).join(' · ')}</span>
              </p>
              <div className="credential-preview-links">
                {active.credentialUrl && (
                  <a href={active.credentialUrl} target="_blank" rel="noopener noreferrer">
                    Verify credential <FaArrowUpRightFromSquare size={10} />
                  </a>
                )}
                <Link to={`/certifications/${active.slug || active.id}`}>
                  View details <FaArrowUpRightFromSquare size={10} />
                </Link>
              </div>
            </>
          )}
        </aside>
      </div>

      <PhotoLightbox
        items={lightboxItems}
        index={previewOpen}
        onClose={() => setPreviewOpen(false)}
        onChange={setPreviewOpen}
      />
    </div>
  );
}
