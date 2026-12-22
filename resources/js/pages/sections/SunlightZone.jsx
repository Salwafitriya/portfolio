import React from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaGlobe, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import ZoneSection from '../../components/ocean/ZoneSection';
import Reveal from '../../components/ui/Reveal';
import CinematicText from '../../components/ui/CinematicText';
import { education, profile, navItems } from '../../data/site';

const zone = navItems[1];

export default function SunlightZone() {
  return (
    <ZoneSection id={zone.id} aliases={zone.aliases} index={1} label={zone.label}>
      <div className="zone-container grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <Reveal as="p" className="section-eyebrow">About me · Education</Reveal>
          <CinematicText as="h2" id="sunlight-title" className="section-title" lines={[
            'Curiosity, systems,',
            'and a clear line of thought.',
          ]} />
          <Reveal delay={120}>
            <p className="section-lede">{profile.intro}</p>
            <p className="section-lede !mt-4">{profile.description}</p>
            <p className="mt-8 border-l-2 pl-5 font-serif text-lg font-medium italic" style={{ borderColor: 'var(--accent)', color: 'var(--text)' }}>
              {profile.positioning}
            </p>
          </Reveal>
        </div>

        <div>
          <Reveal as="p" className="section-eyebrow">Education &amp; international journey</Reveal>
          <div className="education-grid !mt-6 !grid-cols-1">
            {education.map((item, i) => (
              <Reveal key={item.id} delay={i * 100} className="glass-card education-card">
                <span className="inline-flex items-center gap-2 edu-type" style={{ color: 'var(--accent)' }}>
                  {item.type === 'primary' ? <FaGraduationCap size={18} /> : <FaGlobe size={18} />}
                  <span>{item.type === 'primary' ? 'PRIMARY EDUCATION' : 'INTERNATIONAL EDUCATION'}</span>
                </span>

                <h3>{item.institution}</h3>
                <p className="edu-meta">{item.period}</p>
                <p className="edu-detail">{item.degree || item.program}</p>
                {item.department && <p>{item.department}</p>}
                {item.field && <p>{item.field}</p>}
                {item.status && <p className="edu-detail" style={{ color: 'var(--accent)' }}>{item.status}</p>}

                {item.gpa && (
                  <div className="gpa-highlight" aria-label={`GPA ${item.gpa}`}>
                    <span className="gpa-value">{item.gpa}</span>
                    <span className="gpa-label">GPA · Cum Laude</span>
                  </div>
                )}

                {item.honors && (
                  <div className="honors">
                    {item.honors.map((honor, index) => (
                      <span className={`honor-chip ${index === 0 ? 'is-primary' : ''}`} key={honor}>{honor}</span>
                    ))}
                  </div>
                )}

                {item.storySlug && (
                  <Link className="mt-5 inline-flex items-center gap-2 font-mono-tag text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }} to={`/achievements/${item.storySlug}`}>
                    Explore IISMA journey <FaArrowUpRightFromSquare size={11} />
                  </Link>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </ZoneSection>
  );
}
