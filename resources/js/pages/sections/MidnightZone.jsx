import React, { useMemo, useState } from 'react';
import projects from '../../data/projectsData';
import { navItems } from '../../data/site';
import ZoneSection from '../../components/ocean/ZoneSection';
import Reveal from '../../components/ui/Reveal';
import CinematicText from '../../components/ui/CinematicText';
import ProjectCard from '../../components/ProjectCard';
import SkillExplorer from '../../components/SkillExplorer';

const zone = navItems[3];

export default function MidnightZone() {
  const [filter, setFilter] = useState('All');
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))],
    []
  );
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <ZoneSection id={zone.id} aliases={zone.aliases} index={3} label={zone.label}>
      <div className="zone-container">
        <div className="max-w-3xl">
          <Reveal as="p" className="section-eyebrow">Featured technical projects</Reveal>
          <CinematicText as="h2" id="midnight-title" className="section-title" lines={[
            'Built in the dark,',
            'tested in the real world.',
          ]} />
          <Reveal delay={100}>
            <p className="section-lede">
              Data analysis, geospatial systems, enterprise HR tooling, and product design — each project is a
              disciplined answer to a specific problem.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              className={`filter-pill ${filter === name ? 'is-active' : ''}`}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="mt-8"><SkillExplorer /></div>

        <div className="project-grid">
          {visible.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 80} className="glass-card !p-4">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </ZoneSection>
  );
}
