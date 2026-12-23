import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft } from 'react-icons/fa';
import activities from '../data/activitiesData';
import PhotoLightbox from '../components/PhotoLightbox';
import { PlayfulStyles, Sparkle, Cube, FilterBar } from '../components/Playful';

const TILT = [-2.5, 1.8, -1.2, 2.4, -1.8, 1.2];

function Activity() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState('All');
    const [active, setActive] = useState(null);

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, []);

    const categories = useMemo(
        () => ['All', ...Array.from(new Set(activities.map((a) => a.category).filter(Boolean)))],
        []
    );
    const visible = filter === 'All' ? activities : activities.filter((a) => a.category === filter);

    return (
        <div id="activities" className="min-h-screen pl-grid text-[#111] dark:text-[#E2E8F0] bg-[#F5F1E8] dark:bg-[#070D20] overflow-x-hidden transition-colors duration-300" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <PlayfulStyles />

            {/* ── Header ── */}
            <header className="pl-hero relative overflow-hidden border-b border-[#E8E2D5] dark:border-white/10">
                <Cube className="absolute top-10 right-[8%] opacity-60 pl-float" size={80} />
                <Sparkle className="absolute top-20 left-[48%] pl-float" size={24} color="#FFE34F" />

                <div className="relative max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 pt-12 pb-14">

                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55 }}
                        className="mt-8 relative"
                    >
                        <div className="inline-flex items-center gap-2">
                            <span className="font-mono-tag text-xs uppercase tracking-widest font-bold text-[#070D20]/75 bg-[#FFE34F] px-2.5 py-0.5 rounded">
                                Photo Dump
                            </span>
                            <span className="text-xs font-mono-tag text-[#60687E] dark:text-slate-400">
                                Campus &amp; Events
                            </span>
                        </div>

                        <h2
                            className="mt-3 font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070D20] dark:text-white tracking-tight"
                        >
                            Activities &amp; Gallery
                        </h2>
                        <p className="mt-3 max-w-xl text-[#60687E] dark:text-slate-400 font-light text-base leading-relaxed">
                            A collection of moments from university activities, student organizations, and competitions I've been part of.
                        </p>
                    </motion.div>

                    <div className="mt-8">
                        <FilterBar categories={categories} value={filter} onChange={setFilter} />
                    </div>
                </div>
            </header>

            {/* ── Collage ── */}
            <main className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-10 pb-20">
                {visible.length === 0 ? (
                    <p className="pl-mono text-center py-16 text-[#60687E] dark:text-slate-400">Belum ada foto kegiatan.</p>
                ) : (
                    <div key={filter} className="columns-2 sm:columns-3 lg:columns-4 gap-4">
                        {visible.map((item, i) => {
                            const tilt = TILT[i % TILT.length];
                            return (
                                <motion.button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setActive(i)}
                                    initial={{ opacity: 0, y: 16, rotate: 0 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: tilt * 0.5 }}
                                    whileHover={{ rotate: 0, scale: 1.02, zIndex: 10 }}
                                    viewport={{ once: true, margin: '-30px' }}
                                    transition={{ duration: 0.35, delay: (i % 4) * 0.04 }}
                                    className="relative block w-full mb-4 break-inside-avoid rounded-xl p-2 text-left cursor-zoom-in bg-white dark:bg-[#141B2D] border border-[#E8E2D5] dark:border-white/10 shadow-xs hover:shadow-md transition-all"
                                >
                                    <div className="relative overflow-hidden rounded-lg bg-[#F5F1E8] dark:bg-white/5">
                                        <img src={item.image} loading="lazy" className="w-full h-auto block" />
                                        {item.category && (
                                            <span className="absolute top-2 left-2 font-mono-tag text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#070D20] text-[#FFE34F]">
                                                {item.category}
                                            </span>
                                        )}
                                    </div>
                                    <div className="px-0.5 pt-2 pb-0.5">
                                        <p className="pl-mono text-[10px] text-[#60687E] dark:text-slate-400 truncate">
                                            {[item.date, item.caption].filter(Boolean).join(' · ')}
                                        </p>
                                    </div>
                                </motion.button>
                            );
                        })}
                    </div>
                )}
            </main>

            <PhotoLightbox items={visible} index={active} onClose={() => setActive(null)} onChange={setActive} />
        </div>
    );
}

export default Activity;
