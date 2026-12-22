import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import certifications from '../../data/certificationsData';
import activities from '../../data/activitiesData';
import { navItems, journeyGroups } from '../../data/site';
import ZoneSection from '../../components/ocean/ZoneSection';
import Reveal from '../../components/ui/Reveal';
import CinematicText from '../../components/ui/CinematicText';
import OptimizedImage from '../../components/ui/OptimizedImage';
import CredentialIndex from '../../components/credentials/CredentialIndex';
import EditorialFeature from '../../components/editorial/EditorialFeature';
import JourneyCluster from '../../components/editorial/JourneyCluster';

const zone = navItems[4];

export default function DeepZone() {
  const featuredCerts = certifications.filter((c) => c.featured);
  const iismaStory = activities.find((item) => item.featured);
  const iismaRelated = activities.filter((item) => item.journey === 'iisma' && !item.featured);
  const featuredCompetitions = activities.filter((item) => item.homepageFeature);
  const featuredIds = new Set([iismaStory?.id, ...iismaRelated.map((i) => i.id), ...featuredCompetitions.map((i) => i.id)]);
  const moreStories = activities.filter((item) => !featuredIds.has(item.id));
  const communityImage = activities.find((item) => item.slug === 'gdsc-sharetech-sandika-galih')?.image;

  return (
    <ZoneSection id={zone.id} aliases={zone.aliases} index={4} label={zone.label}>
      <div className="zone-container">
        <div className="max-w-3xl">
          <Reveal as="p" className="section-eyebrow">Achievements · Certifications · Global journey</Reveal>
          <CinematicText as="h2" id="deep-title" className="section-title" lines={[
            'The pressure makes',
            'the work clearer.',
          ]} />
          <Reveal delay={100}>
            <p className="section-lede">
              Verified credentials, international study, and moments of recognition — a record of showing up,
              preparing carefully, and going further than the brief.
            </p>
          </Reveal>
        </div>

        <div className="mt-16">
          <Reveal as="h3" className="editorial-section-title">Verified credentials</Reveal>
          <Reveal delay={80}>
            <p className="editorial-section-note">Selected credentials — hover, focus, or select a row to preview.</p>
          </Reveal>
          <div className="mt-8"><CredentialIndex items={featuredCerts} /></div>
          <Link className="editorial-all-link" to="/certifications">
            View All Credentials <FaArrowRight size={12} />
          </Link>
        </div>

        <div className="mt-24">
          <Reveal as="h3" className="editorial-section-title">Global journey &amp; achievements</Reveal>

          <div className="mt-12">
            <JourneyCluster
              index={journeyGroups.iisma.chapter}
              label="IISMA"
              title={journeyGroups.iisma.title}
              subtitle={journeyGroups.iisma.subtitle}
              story={iismaStory}
              related={iismaRelated}
            />
          </div>

          <div className="mt-24 space-y-24">
            {featuredCompetitions.map((item, i) => (
              <EditorialFeature
                key={item.id}
                index="02"
                label={journeyGroups.competitions.title}
                title={item.title}
                caption={item.caption}
                date={item.date}
                image={item.image}
                to={`/achievements/${item.slug || item.id}`}
                reverse={i % 2 === 1}
              />
            ))}
          </div>

          <Reveal delay={80} className="editorial-community !mt-24">
            <div className="editorial-community-head">
              <p className="editorial-index">03 / {journeyGroups.organizations.title}</p>
              <h4>Scholarships, competitions &amp; community</h4>
              <p>{journeyGroups.organizations.subtitle} — every moment has its own full story and supporting evidence.</p>
            </div>
            <div className="editorial-community-grid">
              {communityImage && (
                <Link className="editorial-community-media" to="/achievements">
                  <OptimizedImage src={communityImage} alt="GDSC community activity" loading="lazy" />
                </Link>
              )}
              <ul className="hairline-list is-compact">
                {moreStories.map((item) => (
                  <li key={item.id}>
                    <Link to={`/achievements/${item.slug || item.id}`}>
                      <span className="hairline-text">
                        <strong>{item.title}</strong>
                        <span>{item.category}{item.date ? ` · ${item.date}` : ''}</span>
                      </span>
                      <FaArrowUpRightFromSquare size={11} className="hairline-arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Link className="editorial-all-link" to="/achievements">
            View All Achievements &amp; Activities <FaArrowRight size={12} />
          </Link>
        </div>
      </div>
    </ZoneSection>
  );
}
