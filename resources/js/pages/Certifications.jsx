import React from 'react';
import certifications from '../data/certificationsData';
import DetailShell from '../components/DetailShell';
import CredentialIndex from '../components/credentials/CredentialIndex';

export default function Certifications() {
  return (
    <DetailShell
      backTo="/#deep"
      backLabel="Back to the surface"
      eyebrow="Verified Credentials"
      title="Certified, verifiable, applied."
      subtitle="Hover, focus, or select any credential to preview the certificate, verify the original document, or open its detail page."
      meta={[{ text: `${certifications.length} credentials` }]}
    >
      <CredentialIndex items={certifications} />
    </DetailShell>
  );
}
