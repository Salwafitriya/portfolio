import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCalendarDays, FaImages } from 'react-icons/fa6';
import { useMode } from '../../context/ModeContext';
import CompanyLogo from '../ui/CompanyLogo';
import OptimizedImage from '../ui/OptimizedImage';
import PhotoLightbox from '../PhotoLightbox';

// Most recent engagement first: Phapros → Accenture → NGI.
const DISPLAY_ORDER = [3, 1, 2];
const pick = (list = [], indexes = []) => indexes.map((i) => list[i]).filter(Boolean);

/** Split experience explorer: vertical company navigation with a dynamic editorial stage. */
export default function ExperienceExplorer({ items = [] }) {
  const { reducedMotion } = useMode();
  const [activeIndex, setActiveIndex] = useState(0);
  const [shownIndex, setShownIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 899px)').matches : false
  );
  const timer = useRef(0);
  const tabRefs = useRef([]);

  const ordered = useMemo(() => {
    const byId = new Map(items.map((item) => [item.id, item]));
    const preferred = DISPLAY_ORDER.map((id) => byId.get(id)).filter(Boolean);
    return [...preferred, ...items.filter((item) => !DISPLAY_ORDER.includes(item.id))];
  }, [items]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)');
    const onChange = (event) => setIsCompact(event.matches);
    mq.addEventListener?.('change', onChange);
    return () => {
      mq.removeEventListener?.('change', onChange);
      window.clearTimeout(timer.current);
    };
  }, []);

  const select = useCallback(
    (index) => {
      if (index === activeIndex) return;
      window.clearTimeout(timer.current);
      setActiveIndex(index);
      setLightboxIndex(null);
      if (reducedMotion) {
        setShownIndex(index);
        setLeaving(false);
        return;
      }
      setLeaving(true);
      timer.current = window.setTimeout(() => {
        setShownIndex(index);
        setLeaving(false);
      }, 170);
    },
    [activeIndex, reducedMotion]
  );

  const onTabKeyDown = (event, index) => {
    const count = ordered.length;
    let next = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % count;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + count) % count;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;
    if (next === null) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const item = ordered[shownIndex];
  if (!item) return null;

  const digest = item.homepage || {};
  const highlights = pick(item.highlights, digest.highlights);
  const skills = pick(item.specializedSkills, digest.skills);
  const technologies = pick(item.technologies, digest.technologies);
  const photos = item.photos || [];
  const previewIndex = digest.preview ?? 0;
  const previewPhoto = photos[previewIndex];
  const lightboxItems = photos.map((photo) => ({
    image: photo.url,
    title: item.company,
    caption: photo.caption || item.role,
  }));

  return (
    <div className="experience-explorer" style={{ '--active-index': activeIndex, '--tab-count': ordered.length }}>
      <div
        className="experience-nav"
        role="tablist"
        aria-label="Choose an experience"
        aria-orientation={isCompact ? 'horizontal' : 'vertical'}
      >
        <span className="experience-rail" aria-hidden="true">
          <span className="experience-rail-active" />
        </span>
        {ordered.map((company, i) => (
          <button
            key={company.id}
            ref={(el) => { tabRefs.current[i] = el; }}
            id={`experience-tab-${company.id}`}
            type="button"
            role="tab"
            aria-selected={activeIndex === i}
            aria-controls="experience-panel"
            tabIndex={activeIndex === i ? 0 : -1}
            className={`experience-tab ${activeIndex === i ? 'is-active' : ''}`}
            onClick={() => select(i)}
            onKeyDown={(event) => onTabKeyDown(event, i)}
          >
            <span className="experience-tab-index">{String(i + 1).padStart(2, '0')}</span>
            <span className="experience-tab-body">
              <CompanyLogo src={company.logo} name={company.company} quiet />
              <span className="experience-tab-label">
                <strong className="experience-tab-name">{company.shortName || company.company}</strong>
                <strong className="experience-tab-name-compact">{company.shortName?.split(' (')[0] || company.company}</strong>
                <span>{company.type || company.engagementType}</span>
              </span>
            </span>
            <FaArrowRight size={12} className="experience-tab-arrow" aria-hidden="true" />
          </button>
        ))}
      </div>

      <div
        id="experience-panel"
        role="tabpanel"
        aria-labelledby={`experience-tab-${item.id}`}
        className="experience-stage-wrap"
      >
        <span className="sr-only" aria-live="polite">{item.company} — {item.role}</span>
        <div key={item.id} className={`experience-stage ${leaving ? 'is-leaving' : ''}`}>
          <div className="experience-stage-grid">
            <div className="experience-stage-copy">
              <div className="experience-stage-header">
                <CompanyLogo src={item.logo} name={item.company} />
                <p className="experience-stage-kicker">{item.type || item.engagementType}</p>
              </div>

              <h3 className="experience-company-name">{item.company}</h3>
              <p className="experience-position">
                <span>{item.role}</span>
                <span className="experience-position-sep" aria-hidden="true" />
                <span className="experience-period">
                  <FaCalendarDays size={11} aria-hidden="true" />{item.period}
                </span>
              </p>

              <p className="experience-summary">{item.description}</p>

              {/* <div className="experience-contributions">
                <p className="experience-block-label">Selected contributions</p>
                <ol className="experience-highlights">
                  {highlights.map((highlight, i) => (
                    <li key={highlight}>
                      <b>{String(i + 1).padStart(2, '0')}</b>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ol>
              </div> */}

              <div className="experience-stack">
                <p className="experience-block-label">Skills &amp; technologies</p>
                <ul className="experience-skills">
                  {[...skills, ...technologies].map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>

              <Link className="experience-cta" to={`/experiences/${item.slug || item.id}`}>
                <span>Explore Full Experience</span>
                <FaArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            {previewPhoto && (
              <aside className="experience-preview">
                <button
                  type="button"
                  className="experience-preview-frame"
                  onClick={() => setLightboxIndex(previewIndex)}
                  aria-label={`Open documentation preview for ${item.company} (${photos.length} ${photos.length === 1 ? 'image' : 'images'})`}
                >
                  <OptimizedImage
                    key={previewPhoto.url}
                    src={previewPhoto.url}
                    alt={previewPhoto.caption || `${item.company} documentation preview`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="experience-preview-veil" aria-hidden="true" />
                </button>
                <div className="experience-preview-caption">
                  {/* <span className="experience-preview-label">Documentation preview</span> */}
                  {previewPhoto.caption && <span className="experience-preview-note">{previewPhoto.caption}</span>}
                  <button
                    type="button"
                    className="experience-preview-action"
                    onClick={() => setLightboxIndex(previewIndex)}
                  >
                    <FaImages size={12} aria-hidden="true" />
                    View {photos.length} {photos.length === 1 ? 'moment' : 'moments'}
                  </button>
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>

      <PhotoLightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </div>
  );
}
