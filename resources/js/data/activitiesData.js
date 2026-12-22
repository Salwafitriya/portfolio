/**
 * Centralized activities, achievements and global-journey stories.
 * Categorized by: IISMA, Beasiswa Unggulan, GDSC, SXC, Campus, Competition, DIMS.
 * `journey` groups related stories on the homepage and listing page:
 *   'iisma' | 'competitions' | 'scholarships' | 'organizations'
 * `homepageFeature` limits how many stories appear as editorial features on home.
 *
 * Each record drives a permanent, shareable detail page at /achievements/:slug
 * (also reachable via /activities/:slug).
 *
 * Optional fields you can add manually later to enrich any detail page —
 * empty fields are simply omitted, never invented:
 *   background:      string   — context / setting
 *   objectives:      string   — what the activity aimed to achieve
 *   role:            string   — your title or responsibility scope
 *   responsibilities:string[] — duties you held
 *   contributions:   string[] — your personal work and activities
 *   skills:          string[] — skills / tools / technologies applied
 *   challenges:      string[] — obstacles faced
 *   solutions:       string[] — how you addressed them
 *   deliverables:    string[] — concrete outputs / artefacts
 *   results:         string[] — results, impact and recognition
 *   learnings:       string[] — key takeaways
 *   gallery:         string[] — additional supporting evidence images
 */
const activities = [
    {
        id: 100,
        slug: 'iisma-porto-global-ict',
        title: 'IISMA at Polytechnic of Porto — Global ICT',
        caption: 'Indonesian International Student Mobility Awards (IISMA) awardee at P.PORTO, School of Engineering (ISEP), Portugal, September 2024 – February 2025.',
        date: 'September 2024 – February 2025',
        category: 'IISMA Exchange',
        journey: 'iisma',
        achievement: true,
        featured: true,
        image: '/assets/foto/bg-porto-1.jpg',
        gallery: [
            '/assets/foto/bg-porto-2.jpg',
            '/assets/foto/activity/iisma/iisma 1.jpg',
            '/assets/foto/activity/iisma/iisma 2.jpg',
        ],
    },

    // ─── IISMA (Exchange in Portugal) ───
    {
        id: 1,
        slug: 'iisma-porto-international-officer',
        title: 'IISMA Awardee — Polytechnic University of Porto',
        caption: 'Photo with International Officer at Polytechnic University of Porto',
        date: 'Feb 2025',
        category: 'IISMA Exchange',
        journey: 'iisma',
        achievement: true,
        image: '/assets/foto/activity/iisma/iisma 1.jpg',
    },
    {
        id: 2,
        slug: 'festival-indonesia-portugal',
        title: 'Festival Indonesia in Portugal',
        caption: 'Promoting Indonesian rich cultural heritage on an international stage with KBRI indonesia',
        date: 'Nov 2024',
        category: 'IISMA Exchange',
        journey: 'iisma',
        achievement: true,
        image: '/assets/foto/activity/iisma/iisma 2.jpg',
    },
    {
        id: 3,
        slug: 'porto-data-communication-lecturer',
        title: 'With Data Communication Lecturer from Polytechnic University of Porto',
        caption: 'With Data Communication Lecturer from Polytechnic University of Porto',
        date: '2024',
        category: 'IISMA Exchange',
        journey: 'iisma',
        image: '/assets/foto/activity/iisma/iisma 5.jpg',
    },
    {
        id: 4,
        slug: 'sigasi-rise-awards-semarang',
        title: 'Presenting SIGASI at Final RISE Awards BRIDA Kota Semarang',
        caption: 'Presenting SIGASI at Final Research and Innovation for Semarang Excellence (RISE) Award 2026 at Balai Kota Semarang',
        date: '2026',
        category: 'Competition',
        journey: 'competitions',
        achievement: true,
        image: '/assets/foto/activity/comp/comp 2.jpeg',
    },
    {
        id: 7,
        slug: 'beasiswa-unggulan-contract-signing',
        title: 'Beasiswa Unggulan Awardee Contract Signing',
        caption: 'Beasiswa Unggulan Contract Signing with Kemdikbudristek',
        date: '2024',
        category: 'Beasiswa Unggulan',
        journey: 'scholarships',
        achievement: true,
        image: '/assets/foto/activity/beasiswa unggulan/bu 1.jpg',
    },
    {
        id: 9,
        slug: 'gdsc-sharetech-sandika-galih',
        title: 'GDSC Core Team at ShareTech with Sandika Galih',
        caption: 'National workshop and sharing session in collaboration with Dicoding and HME Polines',
        date: '2024',
        category: 'GDSC',
        journey: 'organizations',
        image: '/assets/foto/activity/gdsc/gdsc sharetech.jpg',
    },
    {
        id: 10,
        slug: 'gdsc-infosession',
        title: 'GDSC InfoSession Sessions',
        caption: 'First gathering to introduce Google Developer Students Club (GDSC) to campus students',
        date: '2023',
        category: 'GDSC',
        journey: 'organizations',
        image: '/assets/foto/activity/gdsc/gdsc 2.jpg',
    },
    {
        id: 11,
        slug: 'gdsc-infosession-attendees',
        title: 'GDSC InfoSession Sessions',
        caption: '30+ Students attended the Info Session of Google Developer Students Club (GDSC)',
        date: '2023',
        category: 'GDSC',
        journey: 'organizations',
        image: '/assets/foto/activity/gdsc/gdsc 4.jpg',
    },
    {
        id: 12,
        slug: 'studentsxceos-semarang-batch-6',
        title: 'StudentsxCEOs Semarang Batch 6',
        caption: 'Committee of Meet The CEO project at Hetero Space Semarang',
        date: '2022',
        category: 'StudentsxCEOs',
        journey: 'organizations',
        image: '/assets/foto/activity/sxc/sxc 2.jpg',
    },
    {
        id: 13,
        slug: 'wisuda-polines-live-report',
        title: 'Reporter',
        caption: 'Live Report Wisuda Polines 2022',
        date: '2022',
        category: 'Dimensi',
        journey: 'organizations',
        image: '/assets/foto/activity/dims/livereport.png',
    },
    {
        id: 15,
        slug: 'iiiex-2024-vannamei-iot',
        title: 'Indonesia International Invention Expo (IIIEX) 2024',
        caption: 'Pitching digital solutions and product prototypes about IoT-based Vannamei Monitoring system at IIIEX 2024',
        date: '2024',
        category: 'Competition',
        journey: 'competitions',
        homepageFeature: true,
        achievement: true,
        image: '/assets/foto/activity/comp/comp 1.jpeg',
    },
    {
        id: 17,
        slug: 'business-plan-competition-winner',
        title: 'Business Plan Competition Winner',
        caption: '1st Winner of Business Plan Competition with the idea of Build solutions for UMKM marketing in digital era with AI',
        date: '2025',
        category: 'Competition',
        journey: 'competitions',
        homepageFeature: true,
        achievement: true,
        image: '/assets/foto/activity/comp/comp 3.jpeg',
    },
    {
        id: 18,
        slug: 'multimedia-essay-competition-winner',
        title: '1st Winner of Multimedia Essay Competition',
        caption: '1st Winner for the project "DESAGED for smart tourism village innovation" (Online)',
        date: '2023',
        category: 'Competition',
        journey: 'competitions',
        achievement: true,
        image: '/assets/foto/activity/comp/comp 4.jpg',
    },
    {
        id: 19,
        slug: 'odoo-erp-local-msme',
        title: 'Empowering Local Businesses Through Technology',
        caption: 'Visited a local garment manufacturing MSME with my team to understand its business needs and develop an Odoo ERP-based website to improve operational efficiency.',
        date: '2025',
        category: 'Campus',
        journey: 'organizations',
        image: '/assets/foto/activity/campuss/campuss 1.jpeg',
    },
];

export default activities;
