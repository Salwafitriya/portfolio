import React, { useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import activities from '../data/activitiesData';
import DetailShell from '../components/DetailShell';
import Reveal from '../components/ui/Reveal';
import OptimizedImage from '../components/ui/OptimizedImage';
import PhotoLightbox from '../components/PhotoLightbox';

function List({ items }) {
  return (
    <ul className="detail-numbered">
      {items.map((text, i) => (
        <li key={text}><b>{String(i + 1).padStart(2, '0')}</b><span>{text}</span></li>
      ))}
    </ul>
  );
}

function Block({ title, children }) {
  return (
    <Reveal as="section" className="glass-card detail-block">
      <h2>{title}</h2>
      {children}
    </Reveal>
  );
}

/** Serves /achievements/:slug (canonical) and /activities/:slug (alias). */
export default function ActivityDetail() {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const [activePhoto, setActivePhoto] = useState(null);
  const isAchievement = pathname.startsWith('/achievements');
  const item = activities.find((a) => a.slug === slug || String(a.id) === slug);

  if (!item) {
    return <DetailShell backLabel="Back to the surface" eyebrow="404" title="Story not found" />;
  }

  const evidence = [item.image, ...(item.gallery || [])].filter(Boolean);
  const lightboxItems = evidence.map((image, i) => ({
    image,
    title: item.title,
    caption: `${item.category || 'Journey'} · ${i + 1}`,
  }));

  const blocks = [
    ['Background & objectives', item.background, item.objectives],
    ['My role & responsibilities', item.role, item.responsibilities],
    ['Personal contributions & activities', item.contributions],
    ['Skills & technologies applied', item.skills],
    ['Challenges & solutions', item.challenges, item.solutions],
    ['Deliverables & outputs', item.deliverables],
    ['Results, impact & recognition', item.results],
    ['Key learnings', item.learnings],
  ];

  const renderValue = (value, isSkills) => {
    if (Array.isArray(value) && value.length) {
      return isSkills ? (
        <div className="tag-row !mt-0">{value.map((entry) => <span className="tag" key={entry}>{entry}</span>)}</div>
      ) : <List items={value} />;
    }
    if (typeof value === 'string' && value.trim()) return <p className="!mb-0">{value}</p>;
    return null;
  };

  return (
    <DetailShell
      backTo="/#deep"
      backLabel={isAchievement ? 'Back to achievements' : 'Back to activities'}
      eyebrow={item.category}
      title={item.title}
      subtitle={item.date}
      meta={item.date ? [{ icon: 'calendar', text: item.date }] : []}
    >
      <Block title="Overview">
        <p className="!mb-0 text-base">{item.caption}</p>
      </Block>

      {blocks.map(([title, ...values]) => {
        const isSkills = title.includes('Skills');
        const rendered = values.map((value) => renderValue(value, isSkills)).filter(Boolean);
        if (rendered.length === 0) return null;
        return (
          <Block key={title} title={title}>
            {rendered.map((content, index) => (
              <React.Fragment key={index}>
                {index > 0 && <div className="mt-4" />}
                {content}
              </React.Fragment>
            ))}
          </Block>
        );
      })}

      <Block title="Supporting evidence & documentation">
        <div className="detail-gallery">
          {evidence.map((image, i) => (
            <button key={image} type="button" className="cursor-zoom-in" onClick={() => setActivePhoto(i)}>
              <OptimizedImage src={image} alt={`${item.title} — evidence ${i + 1}`} loading="lazy" />
            </button>
          ))}
        </div>
      </Block>

      <PhotoLightbox items={lightboxItems} index={activePhoto} onClose={() => setActivePhoto(null)} onChange={setActivePhoto} />
    </DetailShell>
  );
}
