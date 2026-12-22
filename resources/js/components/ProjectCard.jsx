import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import OptimizedImage from './ui/OptimizedImage';

/**
 * Modern Minimalist Project Card:
 * Seamless background (no boxy white background), subtle hairline border on hover,
 * refined typography, and sleek interactive transitions.
 */
export default function ProjectCard({ project }) {
    const { slug, title, category, description, mockup, image, tech = [], year } = project;

    return (
        <Link
            id={`project-${slug}`}
            to={`/projects/${slug}`}
            className="group relative flex flex-col h-full rounded-2xl p-4 sm:p-5 transition-all duration-300 focus-visible:outline-none border border-transparent hover:border-[#070D20]/15 dark:hover:border-white/20 hover:bg-[#070D20]/[0.025] dark:hover:bg-white/[0.03]"
        >
            {/* Mockup Showcase Area (Transparent & Seamless) */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl flex items-center justify-center p-2">
                <OptimizedImage
                    src={mockup || image}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(7,13,32,0.12)] dark:drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-out group-hover:scale-[1.04] group-hover:-translate-y-1"
                />
            </div>

            {/* Content Details */}
            <div className="mt-4 flex flex-col flex-1 justify-between">
                <div>
                    {/* Meta: Category & Year */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                        {category && (
                            <span className="font-mono-tag text-[10px] uppercase tracking-wider font-semibold text-[#070D20]/70 dark:text-[#FFE34F]">
                                {category}
                            </span>
                        )}
                        {year && (
                            <span className="font-mono-tag text-[11px] text-[#60687E] dark:text-slate-400">
                                {year}
                            </span>
                        )}
                    </div>

                    {/* Title with hover accent */}
                    <h3 className="font-sans text-base sm:text-lg font-bold leading-snug text-[#070D20] dark:text-white group-hover:text-[#070D20] dark:group-hover:text-[#FFE34F] transition-colors flex items-center justify-between gap-2">
                        <span>{title}</span>
                        <FaArrowUpRightFromSquare 
                            size={12} 
                            className="opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 text-[#070D20] dark:text-[#FFE34F] shrink-0" 
                        />
                    </h3>

                    {/* Description */}
                    {description && (
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#60687E] dark:text-slate-300 font-light">
                            {description}
                        </p>
                    )}
                </div>

                {/* Tech Stack subtle tags */}
                {tech.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-[#E8E2D5]/50 dark:border-white/10 flex flex-wrap gap-1.5 items-center">
                        {tech.slice(0, 4).map((t) => (
                            <span
                                key={t}
                                className="px-2 py-0.5 rounded text-[10px] font-mono-tag bg-[#070D20]/5 dark:bg-white/10 text-[#070D20]/80 dark:text-slate-300"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </Link>
    );
}

