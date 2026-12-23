import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import projects from '../../data/projectsData';
import { navItems } from '../../data/site';
import ZoneSection from '../../components/ocean/ZoneSection';
import Reveal from '../../components/ui/Reveal';
import OptimizedImage from '../../components/ui/OptimizedImage';

const zone = navItems[3];

function ProjectFeature({ project, reverse = false }) {
  const { slug, title, category, description, mockup, image, tech = [], year } = project;
  const media = mockup || image;
  return (
    <article className={`project-feature ${reverse ? 'is-reversed' : ''}`}>
      {media ? (
        <Reveal className="project-feature-media media-reveal">
          <Link to={`/projects/${slug}`} aria-label={title}>
            <OptimizedImage src={media} alt={title} loading="lazy" decoding="async" />
          </Link>
        </Reveal>
      ) : (
        <div className="project-feature-media project-feature-blank" aria-hidden="true">
          <span>{title}</span>
        </div>
      )}
      <Reveal className="project-feature-copy" delay={80}>
        <p className="project-feature-meta">{[category, year].filter(Boolean).join(' · ')}</p>
        <h3 className="project-feature-title">{title}</h3>
        {description && <p className="project-feature-desc">{description}</p>}
        {tech.length > 0 && <p className="project-feature-tech">{tech.slice(0, 5).join(' · ')}</p>}
        <Link className="editorial-link" to={`/projects/${slug}`}>
          View case study <FaArrowUpRightFromSquare size={11} aria-hidden="true" />
        </Link>
      </Reveal>
    </article>
  );
}

export default function MidnightZone() {
  const featuredProjects = projects.slice(0, 2);
  const indexProjects = projects.slice(2);

  return (
    <ZoneSection id={zone.id} aliases={zone.aliases} index={3} label={zone.label}>
      <div className="zone-container">
        <Reveal>
          <h2 id="midnight-title" className="section-title">Selected work</h2>
        </Reveal>

        <div className="project-features">
          {featuredProjects.map((project, i) => (
            <ProjectFeature key={project.slug} project={project} reverse={i % 2 === 1} />
          ))}
        </div>

        <Reveal className="project-index-wrap">
          <p className="project-index-label">More projects</p>
          <ol className="project-index">
            {indexProjects.map((project, i) => (
              <li key={project.slug}>
                <Link to={`/projects/${project.slug}`}>
                  <span className="project-index-number">{String(i + 3).padStart(2, '0')}</span>
                  <span className="project-index-title">{project.title}</span>
                  <span className="project-index-meta">{[project.category, project.year].filter(Boolean).join(' · ')}</span>
                  <FaArrowUpRightFromSquare size={11} className="project-index-arrow" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </ZoneSection>
  );
}
