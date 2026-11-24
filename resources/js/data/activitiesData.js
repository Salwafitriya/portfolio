/**
 * Centralized activities data.
 * Categorized by: IISMA, Beasiswa Unggulan, GDSC, SXC, Campus, Competition, DIMS
 */
const activities = [
    // ─── IISMA (Exchange in Portugal) ───
    {
        id: 1,
        title: 'IISMA Awardee — Polytechnic University of Porto',
        caption: 'Photo with International Officer at Polytechnic University of Porto',
        date: 'Feb 2025',
        category: 'IISMA Exchange',
        image: '/assets/foto/activity/iisma/iisma 1.jpg',
    },
    {
        id: 2,
        title: 'Festival Indonesia in Portugal',
        caption: 'Promoting Indonesian rich cultural heritage on an international stage with KBRI indonesia',
        date: 'Nov 2024',
        category: 'IISMA Exchange',
        image: '/assets/foto/activity/iisma/iisma 2.jpg',
    },
    // {
    //     id: 3,
    //     title: 'International Student Gathering & Exploration',
    //     caption: 'Connecting with global scholars at the first day',
    //     date: '2024',
    //     category: 'IISMA Exchange',
    //     image: '/assets/foto/activity/iisma/iisma 4.jpg',
    // },
    {
        id: 4,
        title: 'With Data Communication Lecturer from Polytechnic University of Porto',
        caption: 'With Data Communication Lecturer from Polytechnic University of Porto',
        date: '2024',
        category: 'IISMA Exchange',
        image: '/assets/foto/activity/iisma/iisma 5.jpg',
    },
    // {
    //     id: 5,
    //     title: 'Me :)',
    //     caption: 'Just me in front of P.Porto',
    //     date: '2024',
    //     category: 'IISMA Exchange',
    //     image: '/assets/foto/activity/iisma/iisma 7.jpg',
    // },
    // {
    // id: 6,
    // title: 'CULTURISE Cultural Day Festival',
    // caption: 'Showcasing traditional attire, foods, and performance at P.Porto with 200+ attandance',
    // date: '2024',
    // category: 'IISMA Exchange',
    // image: '/assets/foto/activity/iisma/iisma 9.jpg',
    // },

    // ─── BEASISWA UNGGULAN ───
    {
        id: 7,
        title: 'Beasiswa Unggulan Awardee Contract Signing',
        caption: 'Beasiswa Unggulan Contract Signing with Kemdikbudristek',
        date: '2024',
        category: 'Beasiswa Unggulan',
        image: '/assets/foto/activity/beasiswa unggulan/bu 1.jpg',
    },
    // {
    //     id: 8,
    //     title: 'Speach from Beasiswa Unggulan Committee',
    //     caption: 'How to be a good and responsible awardee',
    //     date: '2024',
    //     category: 'Beasiswa Unggulan',
    //     image: '/assets/foto/activity/beasiswa unggulan/bu 2.jpg',
    // },

    // ─── GDSC (Google Developer Student Clubs) ───
    {
        id: 9,
        title: 'GDSC Core Team at ShareTech with Sandika Galih',
        caption: 'National workshop and sharing session in collaboration with Dicoding and HME Polines',
        date: '2024',
        category: 'GDSC',
        image: '/assets/foto/activity/gdsc/gdsc sharetech.jpg',
    },
    {
        id: 10,
        title: 'GDSC InfoSession Sessions',
        caption: 'First gathering to introduce Google Developer Students Club (GDSC) to campus students',
        date: '2023',
        category: 'GDSC',
        image: '/assets/foto/activity/gdsc/gdsc 2.jpg',
    },
    {
        id: 11,
        title: 'GDSC InfoSession Sessions',
        caption: '30+ Students attended the Info Session of Google Developer Students Club (GDSC)',
        date: '2023',
        category: 'GDSC',
        image: '/assets/foto/activity/gdsc/gdsc 4.jpg',
    },

    // ─── SXC (StudentsxCEOs) ───
    {
        id: 12,
        title: 'StudentsxCEOs Semarang Batch 6',
        caption: 'Committee of Meet The CEO project at Hetero Space Semarang',
        date: '2022',
        category: 'StudentsxCEOs',
        image: '/assets/foto/activity/sxc/sxc 2.jpg',
    },
    {
        id: 13,
        title: 'Reporter',
        caption: 'Live Report Wisuda Polines 2022',
        date: '2022',
        category: 'Dimensi',
        image: '/assets/foto/activity/dims/livereport.png',
    },
    // {
    //     id: 14,
    //     title: 'Marketing and Communication Division',
    //     caption: 'The core of SXC brand identity and media content',
    //     date: '2022',
    //     category: 'StudentsxCEOs',
    //     image: '/assets/foto/activity/sxc/sxc 6.jpg',
    // },

    // ─── COMPETITION ───
    {
        id: 15,
        title: 'Indonesia International Invention Expo (IIIEX) 2024',
        caption: 'Pitching digital solutions and product prototypes about IoT-based Vannamei Monitoring system at IIIEX 2024',
        date: '2024',
        category: 'Competition',
        image: '/assets/foto/activity/comp/comp 1.jpeg',
    },
    {
        id: 16,
        title: 'Presenting SIGASI at Final RISE Awards BRIDA Kota Semarang',
        caption: 'Presenting SIGASI at Final Research and Innovation for Semarang Excellence (RISE) Award 2026 at Balai Kota Semarang ',
        date: '2026',
        category: 'Competition',
        image: '/assets/foto/activity/comp/comp 2.jpeg',
    },
    {
        id: 17,
        title: 'Business Plan Competition Winner',
        caption: '1st Winner of Business Plan Competition with the idea of Build solutions for UMKM marketing in digital era with AI',
        date: '2025',
        category: 'Competition',
        image: '/assets/foto/activity/comp/comp 3.jpeg',
    },
    {
        id: 18,
        title: '1st Winner of Multimedia Essay Competition',
        caption: '1st Winner for the project "DESAGED for smart tourism village innovation" (Online)',
        date: '2023',
        category: 'Competition',
        image: '/assets/foto/activity/comp/comp 4.jpg',
    },

    // ─── CAMPUS & DIMS ───
    {
        id: 19,
        title: 'Empowering Local Businesses Through Technology',
        caption: 'Visited a local garment manufacturing MSME with my team to understand its business needs and develop an Odoo ERP-based website to improve operational efficiency.',
        date: '2025',
        category: 'Campus',
        image: '/assets/foto/activity/campuss/campuss 1.jpeg',
    },
    // {
    //     id: 20,
    //     title: 'Reporter LPM Dimensi',
    //     caption: 'Worked as a reporter for LPM Dimensi, covering campus stories, conducting interviews, and documenting events through journalistic writing.',
    //     date: '2024',
    //     category: 'Campus',
    //     image: '/assets/foto/activity/dims/dims 1.jpg',
    // },
    // {
    //     id: 21,
    //     title: 'Interview with Dewan Energi Mahasiswa (DEM) Jawa Tengah',
    //     caption: 'Met with DEM to discuss student energy initiatives and projects.',
    //     date: '2023',
    //     category: 'Dimensi',
    //     image: '/assets/foto/activity/dims/dims.jpg',
    // },
];

export default activities;
