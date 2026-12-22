import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUpRightFromSquare, FaCalendarDays, FaLocationDot, FaImages } from 'react-icons/fa6';
import internships from '../../data/internshipsData';
import { navItems } from '../../data/site';
import ZoneSection from '../../components/ocean/ZoneSection';
import Reveal from '../../components/ui/Reveal';
import CinematicText from '../../components/ui/CinematicText';
import PhotoLightbox from '../../components/PhotoLightbox';
import CompanyLogo from '../../components/ui/CompanyLogo';

const zone = navItems[2];
const FILTERS = ['All', 'Internship', 'Professional'];

export default function TwilightZone() {
  const [filter, setFilter] = useState('All');
  const [activePhoto, setActivePhoto] = useState(null);

  const visible = useMemo(
    () => (filter === 'All' ? internships : internships.filter((item) => item.engagementType === filter)),
    [filter]
  );

  const lightboxItems = useMemo(
    () => internships.flatMap((item) => (item.photos || []).map((photo) => ({
      image: photo.url,
      title: item.company,
      caption: item.role,
    }))),
    []
  );

  const photoOffset = (item) => {
    let offset = 0;
    for (const entry of internships) {
      if (entry.id === item.id) break;
      offset += (entry.photos || []).length;
    }
    return offset;
  };

  return (
    <ZoneSection id={zone.id} aliases={zone.aliases} index={2} label={zone.label}>
      <div className="zone-container">
        <div className="max-w-3xl">
          <Reveal as="p" className="section-eyebrow">Professional &amp; internship experience</Reveal>
          <CinematicText as="h2" id="twilight-title" className="section-title" lines={[
            'Where systems meet people.',
          ]} />
          <Reveal delay={100}>
            <p className="section-lede">
              Enterprise consulting, full-stack delivery, and data-driven audit — the common thread is translating
              business needs into systems people can actually use.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter experience">
          {FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              className={`filter-pill ${filter === name ? 'is-active' : ''}`}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="experience-list">
          {visible.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 80} className="glass-card experience-card">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="mb-4"><CompanyLogo src={item.logo} name={item.company} /></div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="tag">{item.engagementType}</span>
                    {item.badge && <span className="tag">{item.badge}</span>}
                    {item.clientProject && <span className="tag">{item.clientProject}</span>}
                  </div>
                  <h3 className="!mt-4">{item.company}</h3>
                  <p className="experience-role">{item.role}</p>
                  <div className="experience-meta">
                    <span className="inline-flex items-center gap-1"><FaCalendarDays size={11} />{item.period}</span>
                    <span className="inline-flex items-center gap-1"><FaLocationDot size={11} />{item.location}</span>
                  </div>
                </div>
                <Link className="btn-ghost !py-2 !px-4" to={`/experiences/${item.slug || item.id}`}>
                  Full story <FaArrowUpRightFromSquare size={12} />
                </Link>
              </div>

              <p className="mt-5 max-w-3xl text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{item.description}</p>

              <ol className="experience-highlights">
                {item.highlights.map((highlight, index) => (
                  <li key={highlight}>
                    <b>{String(index + 1).padStart(2, '0')}</b>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ol>

              <div className="tag-row">
                {(item.specializedSkills || []).map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                {(item.technologies || []).map((tech) => <span className="tag" key={tech}>{tech}</span>)}
              </div>

              {item.photos?.length > 0 && (
                <button
                  type="button"
                  className="mt-5 inline-flex items-center gap-2 font-mono-tag text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--accent)' }}
                  onClick={() => setActivePhoto(photoOffset(item))}
                >
                  <FaImages size={13} /> View {item.photos.length} moments
                </button>
              )}
            </Reveal>
          ))}
        </div>
      </div>

      <PhotoLightbox items={lightboxItems} index={activePhoto} onClose={() => setActivePhoto(null)} onChange={setActivePhoto} />
    </ZoneSection>
  );
}
