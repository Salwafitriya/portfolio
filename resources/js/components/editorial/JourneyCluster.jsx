import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import Reveal from '../ui/Reveal';
import OptimizedImage from '../ui/OptimizedImage';

/**
 * Groups an overarching journey with its related moments so they read as one
 * chapter rather than separate homepage cards.
 */
export default function JourneyCluster({ index, label, title, subtitle, story, related = [] }) {
  return (
    <div className="editorial-journey">
      <Reveal className="editorial-journey-head">
        <p className="editorial-index">{index} / {label}</p>
        <h3 className="editorial-chapter-title">{title}</h3>
        {subtitle && <p className="editorial-chapter-subtitle">{subtitle}</p>}
      </Reveal>

      {story && (
        <Reveal delay={80} className="editorial-hero">
          <Link className="editorial-hero-media media-reveal" to={`/achievements/${story.slug || story.id}`} aria-label={story.title}>
            <OptimizedImage src={story.image} alt="Porto skyline along the Douro River during IISMA" loading="lazy" />
          </Link>
          <div className="editorial-hero-copy">
            <p className="editorial-date">{story.date}</p>
            <h4>{story.title}</h4>
            <p>{story.caption}</p>
            <Link className="editorial-link" to={`/achievements/${story.slug || story.id}`}>
              Explore the journey <FaArrowUpRightFromSquare size={11} />
            </Link>
          </div>
        </Reveal>
      )}

      {related.length > 0 && (
        <Reveal delay={120} className="editorial-cluster">
          <p className="editorial-cluster-label">Within this journey</p>
          <ul className="hairline-list">
            {related.map((item) => (
              <li key={item.id}>
                <Link to={`/achievements/${item.slug || item.id}`}>
                  <span className="hairline-thumb">
                    <OptimizedImage src={item.image} alt="" loading="lazy" />
                  </span>
                  <span className="hairline-text">
                    <strong>{item.title}</strong>
                    <span>{item.caption}</span>
                  </span>
                  <span className="hairline-date">{item.date}</span>
                  <FaArrowUpRightFromSquare size={12} className="hairline-arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </div>
  );
}
