import React from 'react';
import { Link } from 'react-router-dom';
import OptimizedImage from '../ui/OptimizedImage';

/** Authentic personal photograph in a floating expedition-frame, unaltered. */
export default function ExpeditionPolaroid({
  src,
  alt,
  caption,
  note,
  to,
  href,
  className = '',
  eager = false,
}) {
  const Tag = to ? Link : href ? 'a' : 'div';
  const linkProps = to
    ? { to }
    : href
      ? { href, target: '_blank', rel: 'noopener noreferrer' }
      : {};

  return (
    <Tag {...linkProps} className={`expedition-polaroid ${className}`.trim()}>
      <span className="polaroid-photo">
        <OptimizedImage
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={eager ? 'high' : undefined}
        />
      </span>
      {(caption || note) && (
        <span className="polaroid-caption">
          {caption && <strong>{caption}</strong>}
          {note && <em className="polaroid-note">{note}</em>}
        </span>
      )}
    </Tag>
  );
}
