import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import projects from '../../data/projectsData';
import internships from '../../data/internshipsData';
import certifications from '../../data/certificationsData';
import activities from '../../data/activitiesData';
import { profile, contact } from '../../data/site';

const SITE = 'Beyond the Surface — Salwa Fitriya';

function resolveEntry(pathname) {
  const slug = pathname.split('/').filter(Boolean).pop();
  if (!slug) return null;
  return (
    projects.find((p) => p.slug === slug) ||
    internships.find((i) => i.slug === slug || String(i.id) === slug) ||
    certifications.find((c) => c.slug === slug || String(c.id) === slug) ||
    activities.find((a) => a.slug === slug || String(a.id) === slug) ||
    null
  );
}

function entryMeta(pathname) {
  const base = { title: SITE, description: 'An immersive portfolio journey through software development, enterprise systems, business analysis and data analytics.' };

  if (pathname.startsWith('/projects/')) {
    const item = resolveEntry(pathname);
    if (item) return { title: `${item.title} — ${SITE}`, description: item.description || item.longDescription || base.description };
  }
  if (pathname.startsWith('/experiences/')) {
    const item = resolveEntry(pathname);
    if (item) return { title: `${item.company} — ${item.role} | ${SITE}`, description: item.description || base.description };
  }
  if (pathname.startsWith('/certifications/')) {
    const item = resolveEntry(pathname);
    if (item) return { title: `${item.title} — ${SITE}`, description: `${item.title} · ${item.issuer} · ${item.date}` };
  }
  if (pathname.startsWith('/activities/') || pathname.startsWith('/achievements/')) {
    const item = resolveEntry(pathname);
    if (item) return { title: `${item.title} — ${SITE}`, description: item.caption || base.description };
  }
  if (pathname === '/library') return { title: `Portfolio Library — ${SITE}`, description: 'Structured access to projects, experiences and verified credentials.' };
  if (pathname === '/achievements' || pathname === '/activities') return { title: `Achievements & Activities — ${SITE}`, description: 'IISMA global journey, competitions, scholarships and organizational activities with individual shareable stories.' };
  if (pathname === '/certifications') return { title: `Verified Credentials — ${SITE}`, description: 'Interactive index of verified certifications with previews, issuers and credential verification links.' };
  return base;
}

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/** Route-aware head tags. Keeps a SPA shareable without changing the stack. */
export default function DocumentMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description } = entryMeta(pathname);
    const url = `${window.location.origin}${pathname}`;

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    let jsonLd = document.getElementById('portfolio-jsonld');
    if (!jsonLd) {
      jsonLd = document.createElement('script');
      jsonLd.id = 'portfolio-jsonld';
      jsonLd.type = 'application/ld+json';
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.fullName,
      jobTitle: 'Data Analyst / Software Developer',
      email: contact.email,
      sameAs: [contact.linkedin.href, contact.github.href],
      description: profile.positioning,
    });
  }, [pathname]);

  return null;
}
