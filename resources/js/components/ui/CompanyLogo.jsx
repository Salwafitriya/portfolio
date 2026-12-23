import React from 'react';
import OptimizedImage from './OptimizedImage';

/** Light neutral plate keeps dark brand wordmarks legible in both viewing modes. */
export default function CompanyLogo({ src, name, large = false, quiet = false }) {
  if (!src) return null;
  return (
    <span className={`company-logo ${large ? 'is-large' : ''} ${quiet ? 'is-quiet' : ''}`}>
      <OptimizedImage src={src} alt={`${name} logo`} loading="lazy" decoding="async" />
    </span>
  );
}
