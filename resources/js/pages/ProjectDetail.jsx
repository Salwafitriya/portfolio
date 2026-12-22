import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FaGithub, FaYoutube, FaExternalLinkAlt, FaFigma } from 'react-icons/fa';
import projects from '../data/projectsData';
import DetailShell from '../components/DetailShell';
import Reveal from '../components/ui/Reveal';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import PhotoLightbox from '../components/PhotoLightbox';
import OptimizedImage from '../components/ui/OptimizedImage';

const linkConfig = [
  ['github', FaGithub, 'GitHub', '#1a1a2e'],
  ['demo', FaExternalLinkAlt, 'Live demo', '#0284C7'],
  ['youtube', FaYoutube, 'YouTube', '#CC0000'],
  ['figma', FaFigma, 'Figma', '#7B61FF'],
];

function Block({ title, children }) {
  return (
    <Reveal as="section" className="glass-card detail-block">
      <h2>{title}</h2>
      {children}
    </Reveal>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const [active, setActive] = useState(null);
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <DetailShell backLabel="Back to the surface" eyebrow="404" title="Project not found" />;
  }

  const { title, category, longDescription, description, tech = [], role, year, links = {}, documentation = [] } = project;

  return (
    <DetailShell
      backTo="/#midnight"
      backLabel="Back to projects"
      eyebrow={category}
      title={title}
      subtitle={role}
      meta={year ? [{ text: year }] : []}
    >
      <Block title="About the project">
        <p>{longDescription || description}</p>
      </Block>

      <div className="detail-grid">
        <Block title="Tech stack">
          <div className="tag-row !mt-0">
            {tech.map((t) => <span className="tag" key={t}>{t}</span>)}
          </div>
        </Block>

        <Block title="Explore the work">
          <div className="flex flex-wrap gap-2 !mt-0">
            {linkConfig.map(([key, Icon, label, color]) => (
              links[key] ? (
                <a key={key} className="btn-primary" style={{ backgroundColor: color, color: '#fff' }} href={links[key]} target="_blank" rel="noopener noreferrer">
                  <Icon size={13} /> {label}
                </a>
              ) : null
            ))}
          </div>
        </Block>
      </div>

      <Reveal><ArchitectureDiagram project={project} /></Reveal>

      {documentation.length > 0 && (
        <Block title="Documentation">
          <div className="detail-gallery">
            {documentation.map((src, i) => (
              <button key={src} type="button" className="cursor-zoom-in" onClick={() => setActive(i)}>
                <OptimizedImage src={src} alt={`${title} documentation ${i + 1}`} loading="lazy" />
              </button>
            ))}
          </div>
        </Block>
      )}

      <PhotoLightbox
        items={documentation.map((src, i) => ({ image: src, title, caption: `Documentation ${i + 1}` }))}
        index={active}
        onClose={() => setActive(null)}
        onChange={setActive}
      />
    </DetailShell>
  );
}
