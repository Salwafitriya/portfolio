import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import internships from '../data/internshipsData';
import DetailShell from '../components/DetailShell';
import Reveal from '../components/ui/Reveal';
import PhotoLightbox from '../components/PhotoLightbox';
import OptimizedImage from '../components/ui/OptimizedImage';

const CHALLENGE_PATTERN = /root cause|debug|optimi|reliab|sustainab|identify trends|analyz/i;

function Block({ title, children }) {
  return (
    <Reveal as="section" className="detail-section">
      <h2>{title}</h2>
      {children}
    </Reveal>
  );
}

export default function ExperienceDetail() {
  const { slug } = useParams();
  const [activePhoto, setActivePhoto] = useState(null);
  const item = internships.find((i) => i.slug === slug || String(i.id) === slug);

  if (!item) {
    return <DetailShell backLabel="Back to the surface" eyebrow="404" title="Experience not found" subtitle="This dive did not reach that destination." />;
  }

  const challenges = (item.highlights || []).filter((h) => CHALLENGE_PATTERN.test(h));
  const lightboxItems = (item.photos || []).map((photo) => ({
    image: photo.url,
    title: item.company,
    caption: photo.caption || item.role,
  }));

  return (
    <DetailShell
      backTo="/#twilight"
      backLabel="Back to experience"
      eyebrow={`${item.engagementType || 'Experience'} · ${item.type || ''}`}
      logo={item.logo}
      title={item.company}
      subtitle={item.role}
      meta={[
        { icon: 'calendar', text: item.period },
        { icon: 'location', text: item.location },
        { text: item.badge },
        { text: item.clientProject },
      ].filter((m) => m.text)}
    >
      <Block title="Role overview">
        <p>{item.description}</p>
      </Block>

      <div className="detail-grid">
        <Block title="Responsibilities & key contributions">
          <ol className="detail-numbered">
            {item.highlights.map((h, i) => (
              <li key={h}><b>{String(i + 1).padStart(2, '0')}</b><span>{h}</span></li>
            ))}
          </ol>
        </Block>

        <div className="grid gap-6">
          <Block title="Tools & technologies">
            <div className="tag-row !mt-0">
              {(item.specializedSkills || []).map((s) => <span className="tag" key={s}>{s}</span>)}
              {(item.technologies || []).map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
            {(item.softSkills || []).length > 0 && (
              <>
                <p className="mt-5 font-mono-tag text-[10px] uppercase tracking-widest" style={{ color: 'var(--accent)' }}>Collaboration</p>
                <div className="tag-row">
                  {item.softSkills.map((s) => <span className="tag" key={s}>{s}</span>)}
                </div>
              </>
            )}
          </Block>

          <Block title="Project contributions">
            <p>{item.clientProject ? `Contribution within ${item.clientProject}. ` : ''}{item.description}</p>
          </Block>
        </div>
      </div>

      {challenges.length > 0 && (
        <Block title="Challenges & solutions">
          <ul className="detail-numbered">
            {challenges.map((h, i) => (
              <li key={h}><b>{String(i + 1).padStart(2, '0')}</b><span>{h}</span></li>
            ))}
          </ul>
        </Block>
      )}

      <Block title="Outcomes & documentation">
        <p>{item.description}</p>
        {lightboxItems.length > 0 && (
          <div className="detail-gallery">
            {lightboxItems.map((photo, i) => (
              <figure key={photo.image}>
                <button type="button" onClick={() => setActivePhoto(i)} className="cursor-zoom-in block w-full">
                  <OptimizedImage
                    src={photo.image}
                    alt={photo.caption || `${item.company} documentation ${i + 1}`}
                    loading="lazy"
                  />
                </button>
                {photo.caption && (
                  <figcaption className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
      </Block>

      <PhotoLightbox items={lightboxItems} index={activePhoto} onClose={() => setActivePhoto(null)} onChange={setActivePhoto} />
    </DetailShell>
  );
}
