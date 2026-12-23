/**
 * Single source of truth for profile, contact, education and zone metadata.
 * All content here is provided by the portfolio owner — nothing is invented.
 */

export const profile = {
  name: 'Salwa Fitriya',
  fullName: 'Salwa Fitriyatunnisa',
  title: 'Data Analyst · Software Development · Enterprise Systems',
  location: 'Semarang, Indonesia',
  intro:
    "I'm Salwa. I work across software engineering and data analysis, with experience in enterprise systems, SAP consulting, and full-stack development.",
  positioning: 'Computer Engineering Technology · Semarang, Indonesia',
};

export const contact = {
  email: 'salwafitriyatunnisa@gmail.com',
  linkedin: {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/salwafitriyatunnisa',
    href: 'https://www.linkedin.com/in/salwafitriyatunnisa/',
  },
  github: {
    label: 'GitHub',
    handle: 'github.com/Salwafitriya',
    href: 'https://github.com/Salwafitriya/',
  },
};

export const education = [
  {
    id: 'polines',
    type: 'primary',
    shortName: 'POLINES',
    institution: 'Politeknik Negeri Semarang',
    degree: "Applied Bachelor's Degree (D4) in Computer Engineering Technology",
    department: 'Electrical Engineering',
    period: '2022–2026',
    gpa: '3.96/4.00',
    honors: ['Cum Laude', 'Best Graduate of the Computer Engineering Technology Study Program'],
  },
  {
    id: 'iisma-porto',
    type: 'international',
    shortName: 'P.PORTO',
    institution: 'Polytechnic of Porto (P.PORTO), School of Engineering (ISEP), Portugal',
    program: 'Indonesian International Student Mobility Awards (IISMA)',
    field: 'Global ICT',
    period: 'September 2024 – February 2025',
    status: 'IISMA Awardee',
    storySlug: 'iisma-porto-global-ict',
  },
];

/**
 * Depth stops. `at` is scroll progress (0–1); `meters` is an illustrative
 * journey label used by the depth indicator — not a performance metric.
 * `ink` is the storytelling default; DepthContext adapts it to actual
 * backdrop luminance so text stays WCAG AA readable through every transition.
 */
export const zones = [
  {
    key: 'surface',
    label: 'The Surface',
    short: 'Surface',
    at: 0,
    meters: 0,
    top: '#DDF3FC',
    bottom: '#9DD9EF',
    glow: '#EAF7FD',
    ink: 'dark',
  },
  {
    key: 'sunlight',
    label: 'Sunlight Zone',
    short: 'Sunlight',
    at: 0.17,
    meters: 200,
    top: '#9DD9EF',
    bottom: '#479BC2',
    glow: '#DDF3FC',
    ink: 'dark',
  },
  {
    key: 'twilight',
    label: 'Twilight Zone',
    short: 'Twilight',
    at: 0.37,
    meters: 1000,
    top: '#479BC2',
    bottom: '#20577C',
    glow: '#9DD9EF',
    ink: 'light',
  },
  {
    key: 'midnight',
    label: 'Midnight Zone',
    short: 'Midnight',
    at: 0.57,
    meters: 4000,
    top: '#20577C',
    bottom: '#102B46',
    glow: '#479BC2',
    ink: 'light',
  },
  {
    key: 'deep',
    label: 'The Deep',
    short: 'The Deep',
    at: 0.77,
    meters: 6000,
    top: '#102B46',
    bottom: '#050F1D',
    glow: '#20577C',
    ink: 'light',
  },
  {
    key: 'abyss',
    label: 'The Abyss',
    short: 'The Abyss',
    at: 0.93,
    meters: 8000,
    top: '#050F1D',
    bottom: '#050F1D',
    glow: '#102B46',
    ink: 'light',
  },
];

/** Conventional navigation + legacy hash aliases keep existing links working. */
export const navItems = [
  { label: 'Home', href: '#home', id: 'home', aliases: [], zone: 'The Surface' },
  { label: 'About', href: '#sunlight', id: 'sunlight', aliases: ['about'], zone: 'Sunlight Zone' },
  { label: 'Experience', href: '#twilight', id: 'twilight', aliases: ['experience', 'internship'], zone: 'Twilight Zone' },
  { label: 'Projects', href: '#midnight', id: 'midnight', aliases: ['projects'], zone: 'Midnight Zone' },
  { label: 'Achievements', href: '#deep', id: 'deep', aliases: ['certifications', 'activities'], zone: 'The Deep' },
  { label: 'Contact', href: '#abyss', id: 'abyss', aliases: ['contact'], zone: 'The Abyss' },
];

/** Editorial groupings for achievements, competitions and activities. */
export const journeyGroups = {
  iisma: {
    title: 'IISMA — Global ICT in Porto',
    subtitle: 'Semester in Porto',
    chapter: '01',
  },
  competitions: {
    title: 'Competitions & Recognition',
    subtitle: 'Competitions',
    chapter: '02',
  },
  scholarships: {
    title: 'Scholarships',
    subtitle: 'Scholarships',
    chapter: '03',
  },
  organizations: {
    title: 'Organizations & Community',
    subtitle: 'Community',
    chapter: '03',
  },
};

export const cvUrl = '/assets/cv/IT_Data Analyst_SALWA FITRIYATUNNISA_CV.pdf';
