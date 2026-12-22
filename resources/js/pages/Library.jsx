import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaDownload, FaExternalLinkAlt, FaBolt, FaLayerGroup } from 'react-icons/fa';
import projects from '../data/projectsData';
import internships from '../data/internshipsData';
import certifications from '../data/certificationsData';
import { cvUrl } from '../data/site';
import CompanyLogo from '../components/ui/CompanyLogo';

export default function Library() {
  const navigate = useNavigate();
  const [recruiterMode, setRecruiterMode] = useState(true);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#070D20] text-[#0F172A] dark:text-[#E2E8F0] bg-tech-grid transition-colors">
      <header className="border-b border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 text-xs font-mono-tag font-semibold hover:bg-sky-100 dark:hover:bg-sky-500/20 transition-colors"
            >
              <FaArrowLeft size={11} /> Home
            </button>
            <h1 className="text-base sm:text-lg font-extrabold text-[#070D20] dark:text-white">
              Portfolio Library
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setRecruiterMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono-tag font-semibold border transition-colors ${
                recruiterMode
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-white dark:bg-[#070D20] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/15'
              }`}
            >
              <FaBolt size={11} />
              Recruiter Mode: {recruiterMode ? 'ON' : 'OFF'}
            </button>

            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#070D20] dark:bg-[#FFE34F] text-white dark:text-[#070D20] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <FaDownload size={11} /> Download CV
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-10 space-y-12">
        {/* Experiences */}
        <section>
          <h2 className="text-xl font-extrabold text-[#070D20] dark:text-white mb-4 flex items-center gap-2">
            <FaLayerGroup className="text-sky-600 dark:text-sky-400" size={16} />
            Professional Experiences ({internships.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {internships.map((exp) => (
              <Link
                key={exp.id}
                to={`/experiences/${exp.slug || exp.id}`}
                className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-white/10 p-5 hover:border-sky-400 transition-colors"
              >
                <div className="mb-3"><CompanyLogo src={exp.logo} name={exp.company} /></div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-mono-tag text-sky-600 dark:text-sky-400 font-bold">{exp.badge}</span>
                  <span className="text-[11px] font-mono-tag text-slate-400">{exp.period}</span>
                </div>
                <h3 className="text-base font-bold text-[#070D20] dark:text-white">{exp.company}</h3>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">{exp.role}</p>
                {!recruiterMode && (
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{exp.description}</p>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section>
          <h2 className="text-xl font-extrabold text-[#070D20] dark:text-white mb-4">
            Selected Projects ({projects.length})
          </h2>
          <div className={`grid gap-4 ${recruiterMode ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
            {projects.map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-white/10 p-5 hover:border-sky-400 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-mono-tag uppercase tracking-wider text-sky-600 dark:text-sky-400 font-bold">
                      {p.category}
                    </span>
                    <span className="text-[11px] font-mono-tag text-slate-400">{p.year}</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#070D20] dark:text-white">{p.title}</h3>
                  {!recruiterMode && (
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{p.description}</p>
                  )}
                </div>
                <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-white/10 text-[10px] font-mono-tag text-slate-500 dark:text-slate-400">
                  {(p.tech || []).slice(0, 4).join(' · ')}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Certifications PDFs */}
        <section>
          <h2 className="text-xl font-extrabold text-[#070D20] dark:text-white mb-4">
            Verified Credentials &amp; PDFs ({certifications.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {certifications.map((c) => (
              <div
                key={c.id}
                className="rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-white/10 p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <Link
                    to={`/certifications/${c.slug || c.id}`}
                    className="text-xs sm:text-sm font-bold text-[#070D20] dark:text-white hover:text-sky-600 truncate block"
                  >
                    {c.title}
                  </Link>
                  <p className="text-[10px] font-mono-tag text-slate-400 truncate">
                    {[c.issuer, c.date].filter(Boolean).join(' · ')}
                  </p>
                </div>
                {c.credentialUrl && (
                  <a
                    href={c.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 hover:bg-sky-100 shrink-0"
                    aria-label={`Open ${c.title} PDF`}
                  >
                    <FaExternalLinkAlt size={11} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
