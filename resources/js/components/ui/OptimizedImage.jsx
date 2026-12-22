import React, { useEffect, useState } from 'react';

/** Uses the generated WebP sibling when present, falls back to the original. */
export default function OptimizedImage({ src, ...rest }) {
  const webp = typeof src === 'string' ? src.replace(/\.(png|jpe?g)$/i, '.webp') : src;
  const [current, setCurrent] = useState(webp);

  useEffect(() => setCurrent(webp), [webp]);

  return (
    <img
      {...rest}
      src={current}
      onError={() => {
        if (current !== src) setCurrent(src);
      }}
    />
  );
}
