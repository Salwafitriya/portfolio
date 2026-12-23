import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaExternalLinkAlt } from 'react-icons/fa';
import certifications from '../data/certificationsData';
import PhotoLightbox from '../components/PhotoLightbox';
import { PlayfulStyles, Sparkle, Cube, Tape, FilterBar } from '../components/Playful';

const TILT = [-1.6, 1.2, -0.8, 1.8, -1.2, 0.9];

function Certification() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState('All');
    const [active, setActive] = useState(null);

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, []);

    const categories = useMemo(
        () => ['All', ...Array.from(new Set(certifications.map((c) => c.category).filter(Boolean)))],
        []
    );
    const visible = filter === 'All' ? certifications : certifications.filter((c) => c.category === filter);

    const lightboxItems = visible.map((c) => ({
        image: c.image,
        title: c.title,
        caption: [c.issuer, c.date].filter(Boolean).join(' · '),
    }));

    return (
        <div id="certifications" className="min-h-screen pl-grid text-[#111] dark:text-[#E2E8F0] bg-[#F5F1E8] dark:bg-[#070D20] overflow-x-hidden transition-colors duration-300" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <PlayfulStyles />

            {/* ── Header ── */}
            <header className="pl-hero relative overflow-hidden border-b border-[#E8E2D5] dark:border-white/10">
                <Cube className="absolute top-8 left-[6%] opacity-60 pl-float" size={76} />
                <Sparkle className="absolute top-16 right-[24%] pl-float" size={24} color="#FFE34F" />

                <div className="relative max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 pt-12 pb-14 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55 }}
                        className="mt-8 relative"
                    >


                        <h2
                            className="mt-4 font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070D20] dark:text-white tracking-tight max-w-3xl mx-auto"
                        >
                            Certifications
                        </h2>
                    </motion.div>

                    <div className="mt-8 flex justify-center">
                        <FilterBar categories={categories} value={filter} onChange={setFilter} />
                    </div>
                </div>
            </header>

            {/* ── Sheets ── */}
            <main className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-10 pb-20">
                {visible.length === 0 ? (
                    <p className="pl-mono text-center py-20 text-[#60687E] dark:text-slate-400">Belum ada sertifikat.</p>
                ) : (
                    <div key={filter} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {visible.map((c, i) => (
                            <motion.article
                                key={c.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                whileHover={{ y: -4, zIndex: 10 }}
                                viewport={{ once: true, margin: '-40px' }}
                                transition={{ duration: 0.45, delay: (i % 4) * 0.05 }}
                                className="relative rounded-xl p-2.5 flex flex-col bg-white dark:bg-[#141B2D] border border-[#E8E2D5] dark:border-white/10 shadow-xs hover:shadow-md transition-shadow"
                            >
                                <Tape className="-top-2 left-1/2 -translate-x-1/2" />

                                <button
                                    type="button"
                                    onClick={() => setActive(i)}
                                    className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-[#F5F1E8] dark:bg-white/5 cursor-zoom-in"
                                    aria-label={`Perbesar ${c.title}`}
                                >
                                    <img
                                        src={c.image}
                                        alt={c.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover block"
                                    />
                                    {c.category && (
                                        <span className="absolute top-2 left-2 font-mono-tag text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#070D20] text-[#FFE34F]">
                                            {c.category}
                                        </span>
                                    )}
                                </button>

                                <div className="px-1 pt-2.5 pb-0.5 flex flex-col justify-between flex-1">
                                    <div>
                                        <h3 className="font-editorial font-bold text-sm sm:text-base text-[#070D20] dark:text-white leading-snug line-clamp-2">{c.title}</h3>
                                        <p className="pl-mono text-[10px] mt-1 text-[#60687E] dark:text-slate-400">
                                            {[c.issuer, c.date].filter(Boolean).join(' · ')}
                                        </p>
                                    </div>

                                    {c.credentialUrl && (
                                        <div className="mt-2.5 pt-2 border-t border-[#E8E2D5] dark:border-white/10">
                                            <a
                                                href={c.credentialUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="pl-mono inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#070D20] dark:text-[#FFE34F] hover:text-[#070D20]/60 transition-colors"
                                            >
                                                Details <FaExternalLinkAlt size={9} />
                                            </a>
                                        </div>
                                    )}
                                </div>
                            </motion.article>
                        ))}
                    </div>
                )}
            </main>

            <PhotoLightbox items={lightboxItems} index={active} onClose={() => setActive(null)} onChange={setActive} />
        </div>
    );
}

export default Certification;
