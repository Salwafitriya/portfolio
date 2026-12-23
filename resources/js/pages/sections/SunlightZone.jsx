import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import ZoneSection from '../../components/ocean/ZoneSection';
import Reveal from '../../components/ui/Reveal';
import OptimizedImage from '../../components/ui/OptimizedImage';
import ExpeditionPolaroid from '../../components/ocean/ExpeditionPolaroid';
import { education, profile, navItems } from '../../data/site';

const zone = navItems[1];

export default function SunlightZone() {
  return (
    <ZoneSection id={zone.id} aliases={zone.aliases} index={1} label={zone.label}>
      <h2 id="sunlight-title" className="sr-only">About and education</h2>
      <div className="zone-container about-layout">
        <Reveal className="about-portrait-wrap">
          <p className="zone-stamp" aria-hidden="true">
            <span>01 / Sunlight</span><em>field notes</em>
          </p>
          <figure className="about-portrait media-reveal">
            <OptimizedImage
              src="/assets/foto/salwa-foto.webp"
              alt="Portrait of Salwa Fitriyatunnisa"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figcaption className="about-caption">Salwa Fitriyatunnisa · Semarang, Indonesia</figcaption>
          <div className="about-memories" aria-label="Expedition photographs from Porto">
            <ExpeditionPolaroid
              className="about-memory about-memory-1"
              src="/assets/foto/activity/campuss/MAM02125.JPG"
              alt="Polines"
              caption="Polines"
              note="campuss"
              to="/assets/foto/activity/campuss/MAM02125.JPG"
            />
            <ExpeditionPolaroid
              className="about-memory about-memory-2"
              src="/assets/foto/IISMA.webp"
              alt="IISMA students at ISEP, Porto"
              caption="ISEP · Porto"
              note="exchange"
              to="/achievements/iisma-porto-global-ict"
            />
          </div>
        </Reveal>

        <div className="about-copy">
          <p className="section-eyebrow">About</p>
          <p className="about-intro">{profile.intro}</p>
          <p className="about-note">{profile.description}</p>

          <div className="education-timeline">
            <p className="timeline-label">Education</p>
            {education.map((item) => (
              <article className="timeline-entry" key={item.id}>
                <p className="timeline-period">{item.period}</p>
                <div className="timeline-body">
                  <h3 className="timeline-institution">{item.institution}</h3>
                  {(item.degree || item.program) && <p className="timeline-detail">{item.degree || item.program}</p>}
                  {item.department && <p className="timeline-note">{item.department}</p>}
                  {item.field && <p className="timeline-note">{item.field}</p>}
                  {item.status && <p className="timeline-note">{item.status}</p>}
                  {item.gpa && (
                    <p className="timeline-gpa" aria-label={`GPA ${item.gpa}`}>
                      <span className="timeline-gpa-value">{item.gpa}</span>
                      <span className="timeline-gpa-label">GPA · Cum Laude</span>
                    </p>
                  )}
                  {item.honors && <p className="timeline-honors">{item.honors.join(' · ')}</p>}
                  {item.storySlug && (
                    <Link className="timeline-link" to={`/achievements/${item.storySlug}`}>
                      Read the IISMA story <FaArrowUpRightFromSquare size={11} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </ZoneSection>
  );
}
