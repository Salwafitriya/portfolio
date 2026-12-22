import React, { useEffect, useRef, useState } from 'react';
import { useMotionPrefs } from '../../context/ModeContext';

/**
 * Line-by-line masked reveal — cinematic without a typewriter loop.
 * Pass `lines` as an array, or a string to split on newlines.
 */
export default function CinematicText({ lines, as: Tag = 'span', className = '', stagger = 90, children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const { reducedMotion } = useMotionPrefs();
  const content = Array.isArray(lines) ? lines : String(lines ?? '').split('\n');

  useEffect(() => {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      setShown(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <Tag ref={ref} className={`cinematic ${shown ? 'is-visible' : ''} ${className}`.trim()} {...rest}>
      {content.map((line, i) => (
        <span className="cinematic-line" key={`${line}-${i}`} style={{ transitionDelay: `${i * stagger}ms` }}>
          {line}
          {i < content.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
      {children}
    </Tag>
  );
}
