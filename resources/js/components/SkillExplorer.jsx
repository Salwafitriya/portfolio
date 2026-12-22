import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCode, FaArrowRight, FaBriefcase, FaFolderOpen } from 'react-icons/fa';
import projects from '../data/projectsData';
import internships from '../data/internshipsData';

export default function SkillExplorer() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  const skillMap = useMemo(() => {
    const map = new Map();

    const addSkill = (skill, entry) => {
      if (!skill) return;
      const key = skill.trim();
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(entry);
    };

    projects.forEach((p) => {
      (p.tech || []).forEach((t) =>
        addSkill(t, {
          type: 'Project',
          title: p.title,
          subtitle: `${p.category} · ${p.year || ''}`,
          to: `/projects/${p.slug}`,
        })
      );
    });

    internships.forEach((exp) => {
      (exp.technologies || []).forEach((t) =>
        addSkill(t, {
          type: 'Experience',
          title: `${exp.company} — ${exp.role}`,
          subtitle: exp.period,
          to: `/experiences/${exp.slug || exp.id}`,
        })
      );
    });

    return Array.from(map.entries())
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, 14);
  }, []);

  const activeItems = useMemo(() => {
    if (!selectedSkill) return [];
    const found = skillMap.find(([k]) => k === selectedSkill);
    return found ? found[1] : [];
  }, [selectedSkill, skillMap]);

  return (
    <div className="mb-10 rounded-2xl bg-white/70 dark:bg-[#0F172A]/80 backdrop-blur-sm border border-sky-200/70 dark:border-sky-500/20 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <FaCode className="text-sky-600 dark:text-sky-400" size={14} />
          <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider font-mono-tag text-[#070D20] dark:text-white">
            Interactive Skill Explorer
          </h3>
        </div>
        <span className="text-[11px] font-mono-tag text-slate-500 dark:text-slate-400">
          Select a skill to trace applied projects &amp; experiences
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {skillMap.map(([skill, entries]) => {
          const active = selectedSkill === skill;
          return (
            <button
              key={skill}
              type="button"
              onClick={() => setSelectedSkill(active ? null : skill)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono-tag transition-all ${
                active
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-sky-500/15'
              }`}
            >
              {skill} <span className="opacity-65 ml-1">({entries.length})</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeItems.map((item, idx) => (
                <Link
                  key={`${item.to}-${idx}`}
                  to={item.to}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-[#070D20] border border-slate-200 dark:border-white/10 hover:border-sky-400 transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    {item.type === 'Experience' ? <FaBriefcase size={12} /> : <FaFolderOpen size={12} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#070D20] dark:text-white truncate">{item.title}</p>
                    <p className="text-[10px] font-mono-tag text-slate-500 dark:text-slate-400 truncate">
                      {item.type} · {item.subtitle}
                    </p>
                  </div>
                  <FaArrowRight size={10} className="text-slate-300 group-hover:text-sky-600 transition-colors shrink-0" />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
