import React from 'react';
import internships from '../../data/internshipsData';
import { navItems } from '../../data/site';
import ZoneSection from '../../components/ocean/ZoneSection';
import Reveal from '../../components/ui/Reveal';
import ExperienceExplorer from '../../components/experience/ExperienceExplorer';

const zone = navItems[2];

export default function TwilightZone() {
  return (
    <ZoneSection id={zone.id} aliases={zone.aliases} index={2} label={zone.label}>
      <div className="zone-container">
        <Reveal>
          <p className="zone-stamp" aria-hidden="true"><span>02 / Twilight</span><em>dive log</em></p>
          <h2 id="twilight-title" className="section-title">Experience</h2>
          {/* <p className="section-lede">
            Data analytics at PT Phapros Tbk, SAP consulting at Accenture Indonesia, and full-stack development at PT NGI.
          </p> */}
        </Reveal>

        <Reveal delay={80} className="experience-explorer-reveal">
          <ExperienceExplorer items={internships} />
        </Reveal>
      </div>
    </ZoneSection>
  );
}
