import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import activities from '../data/activitiesData';
import { journeyGroups } from '../data/site';
import DetailShell from '../components/DetailShell';
import Reveal from '../components/ui/Reveal';
import EditorialFeature from '../components/editorial/EditorialFeature';

const GROUP_KEYS = ['iisma', 'competitions', 'scholarships', 'organizations'];

export default function Achievements() {
  const [group, setGroup] = useState('all');
  const keys = useMemo(() => (group === 'all' ? GROUP_KEYS : [group]), [group]);

  return (
    <DetailShell
      backTo="/#deep"
      backLabel="Back to the surface"
      eyebrow="Achievements & Activities"
      title="Every moment, its own story."
      subtitle="International exchange, competitions, scholarships and community work — each with a permanent, shareable page and supporting evidence."
      meta={[{ text: `${activities.length} stories` }]}
    >
      <div className="credential-filters" role="group" aria-label="Filter journeys">
        {[{ key: 'all', title: 'All journeys' }, ...GROUP_KEYS.map((key) => ({ key, title: journeyGroups[key].title }))].map((item) => (
          <button
            key={item.key}
            type="button"
            className={`credential-filter ${group === item.key ? 'is-active' : ''}`}
            aria-pressed={group === item.key}
            onClick={() => setGroup(item.key)}
          >
            {item.title}
          </button>
        ))}
      </div>

      {keys.map((key) => {
        const items = activities.filter((item) => item.journey === key);
        if (!items.length) return null;
        const meta = journeyGroups[key];
        const [lead, ...rest] = items;
        return (
          <section className="editorial-listing-group" key={key}>
            <Reveal className="editorial-journey-head">
              <p className="editorial-index">{meta.chapter} / {key.toUpperCase()}</p>
              <h2 className="editorial-chapter-title">{meta.title}</h2>
              <p className="editorial-chapter-subtitle">{meta.subtitle}</p>
            </Reveal>

            {lead && (
              <EditorialFeature
                index={String(items.length).padStart(2, '0')}
                label="stories"
                title={lead.title}
                caption={lead.caption}
                date={lead.date}
                image={lead.image}
                to={`/achievements/${lead.slug || lead.id}`}
              />
            )}

            {rest.length > 0 && (
              <ul className="hairline-list is-compact !mt-12">
                {rest.map((item) => (
                  <li key={item.id}>
                    <Link to={`/achievements/${item.slug || item.id}`}>
                      <span className="hairline-text">
                        <strong>{item.title}</strong>
                        <span>{item.caption}</span>
                      </span>
                      <span className="hairline-date">{item.date}</span>
                      <FaArrowUpRightFromSquare size={11} className="hairline-arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </DetailShell>
  );
}
