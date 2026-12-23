import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import certifications from '../../data/certificationsData';
import activities from '../../data/activitiesData';
import { navItems, journeyGroups } from '../../data/site';
import ZoneSection from '../../components/ocean/ZoneSection';
import Reveal from '../../components/ui/Reveal';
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
      <h2 id="deep-title" className="sr-only">Credentials, global journey and achievements</h2>
      <div className="zone-container">
        <section className="deep-credentials" aria-label="Credentials">
          <div className="deep-section-head">
            <h3>Credentials</h3>
            <Link to="/certifications">All credentials</Link>
          </div>
          <CredentialIndex items={featuredCerts} />
        </section>

        <section className="deep-journeys" aria-label="Global journey and achievements">
          {iismaStory && (
            <div className="deep-block">
              <JourneyCluster
                index={journeyGroups.iisma.chapter}
                label={journeyGroups.iisma.subtitle}
                title={journeyGroups.iisma.title}
                subtitle={null}
                story={iismaStory}
                related={iismaRelated}
              />
            </div>
          )}

          {featuredCompetitions.length > 0 && (
            <div className="deep-block">
              <h3 className="deep-subhead">{journeyGroups.competitions.subtitle}</h3>
              <div className="deep-editorial-features">
                {featuredCompetitions.map((item, i) => (
                  <EditorialFeature
                    key={item.id}
                    index={String(i + 2).padStart(2, '0')}
                    label={null}
                    title={item.title}
                    caption={item.caption}
                    date={item.date}
                    image={item.image}
                    to={`/achievements/${item.slug || item.id}`}
                    reverse={i % 2 === 1}
                  />
                ))}
              </div>
            </div>
          )}

          <Reveal className="deep-community">
            <div className="deep-community-head">
              <h3>{journeyGroups.organizations.subtitle}</h3>
              <Link to="/achievements">All achievements &amp; activities</Link>
            </div>
            <div className="editorial-community-grid">
              {communityImage && (
                <Reveal className="editorial-community-media media-reveal">
                  <Link to="/achievements">
                    <OptimizedImage src={communityImage} alt="GDSC community activity" loading="lazy" />
                  </Link>
                </Reveal>
              )}
              <ul className="hairline-list is-compact">
                {moreStories.map((item) => (
                  <li key={item.id}>
                    <Link to={`/achievements/${item.slug || item.id}`}>
                      <span className="hairline-text">
                        <strong>{item.title}</strong>
                        <span>{item.category}{item.date ? ` · ${item.date}` : ''}</span>
                      </span>
                      <FaArrowUpRightFromSquare size={11} className="hairline-arrow" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>
      </div>
    </ZoneSection>
  );
}
