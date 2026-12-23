import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft } from 'react-icons/fa';
import projects from '../data/projectsData';
import ProjectCard from '../components/ProjectCard';
import SkillExplorer from '../components/SkillExplorer';

function Projects() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState('All');

    const categories = useMemo(
        () => ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))],
        []
    );
    const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

    return (
        <section
            id="projects"
            className="min-h-screen bg-[#F5F1E8] dark:bg-[#070D20] text-[#141B2D] dark:text-[#E2E8F0] transition-colors duration-300"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-12 pb-24">

                {/* Header */}
                <motion.header
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className="mb-10"
                >
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-mono-tag text-[#60687E] dark:text-slate-400">
                            Here's some of my
                        </span>
                    </div>

                    <h2
                        className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070D20] dark:text-white tracking-tight"
                    >
                        Projects Portfolio
                    </h2>

                    {/* Filter Bar with Editorial styling */}
                    {categories.length > 2 && (
                        <div className="mt-8 flex flex-wrap gap-2">
                            {categories.map((c) => {
                                const on = c === filter;
                                return (
                                    <button
                                        key={c}
                                        onClick={() => setFilter(c)}
                                        className={`px-4 py-1.5 rounded-full text-xs font-mono-tag tracking-wider font-semibold transition-all duration-200 ${on
                                            ? 'bg-[#070D20] text-[#FFE34F] dark:bg-[#FFE34F] dark:text-[#070D20] shadow-sm'
                                            : 'bg-white dark:bg-[#141B2D] border border-[#E8E2D5] dark:border-white/10 text-[#141B2D]/70 dark:text-slate-300 hover:border-[#070D20]/40'
                                            }`}
                                    >
                                        {c}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </motion.header>

                {/* Interactive Skill Explorer */}
                <SkillExplorer />

                {/* Projects Grid Content */}
                {visible.length === 0 ? (
                    <p className="font-mono-tag text-slate-500 py-20 text-center">Belum ada proyek.</p>
                ) : (
                    <div key={filter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                        {visible.map((p, i) => (
                            <motion.div
                                key={p.slug}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-40px' }}
                                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                            >
                                <ProjectCard project={p} isFeatured={false} />
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default Projects;
