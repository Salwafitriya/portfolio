import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import Reveal from '../ui/Reveal';
import OptimizedImage from '../ui/OptimizedImage';

/** Open, asymmetric image-and-text feature — no card chrome. */
export default function EditorialFeature({
  index,
  label,
  title,
  caption,
  date,
  image,
  imageAlt,
  to,
  linkLabel = 'Read the story',
  reverse = false,
}) {
  return (
    <Reveal className={`editorial-feature ${reverse ? 'is-reversed' : ''}`}>
      <Link className="editorial-media media-reveal" to={to} aria-label={title}>
        <OptimizedImage src={image} alt={imageAlt || title} loading="lazy" />
      </Link>
      <div className="editorial-copy">
        {index && <p className="editorial-index">{index}{label ? ` / ${label}` : ''}</p>}
        <h3 className="editorial-title">{title}</h3>
        {date && <p className="editorial-date">{date}</p>}
        {caption && <p className="editorial-caption">{caption}</p>}
        <Link className="editorial-link" to={to}>
          {linkLabel} <FaArrowUpRightFromSquare size={11} />
        </Link>
      </div>
    </Reveal>
  );
}
