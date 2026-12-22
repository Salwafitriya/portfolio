import React from 'react';
import { useParams } from 'react-router-dom';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import certifications from '../data/certificationsData';
import DetailShell from '../components/DetailShell';
import Reveal from '../components/ui/Reveal';
import OptimizedImage from '../components/ui/OptimizedImage';

export default function CertificationDetail() {
  const { slug } = useParams();
  const cert = certifications.find((c) => c.slug === slug || String(c.id) === slug);

  if (!cert) {
    return <DetailShell backLabel="Back to the surface" eyebrow="404" title="Certification not found" />;
  }

  return (
    <DetailShell
      backTo="/#deep"
      backLabel="Back to certifications"
      eyebrow={cert.category}
      title={cert.title}
      subtitle={[cert.issuer, cert.date].filter(Boolean).join(' · ')}
    >
      <Reveal className="glass-card detail-block">
        <OptimizedImage src={cert.image} alt={cert.title} className="w-full rounded-xl object-contain" />
        {cert.credentialUrl && (
          <a className="btn-primary !mt-6" href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
            Open official credential <FaArrowUpRightFromSquare size={12} />
          </a>
        )}
      </Reveal>
    </DetailShell>
  );
}
