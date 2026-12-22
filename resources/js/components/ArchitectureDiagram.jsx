import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLayerGroup, FaDatabase, FaServer, FaDesktop, FaBrain } from 'react-icons/fa';

/**
 * Interactive System Architecture Diagram
 * Dynamically builds a layered interactive flow from project metadata (tech stack & category).
 */
export default function ArchitectureDiagram({ project }) {
  const { tech = [], category = '', title = '' } = project;
  const [activeLayer, setActiveLayer] = useState(0);

  const isDataAI = category.toLowerCase().includes('data') || tech.some((t) => ['Python', 'Pandas', 'Scikit-learn', 'HuggingFace', 'Streamlit'].includes(t));

  const layers = isDataAI
    ? [
        {
          id: 'ingestion',
          label: 'Data Ingestion & Preprocessing',
          icon: FaDatabase,
          tools: tech.filter((t) => ['Pandas', 'Numpy', 'Python'].includes(t)),
          summary: `Raw dataset collection, cleaning, tokenization, and feature engineering for ${title}.`,
        },
        {
          id: 'model',
          label: 'ML / NLP Modeling Engine',
          icon: FaBrain,
          tools: tech.filter((t) => ['Scikit-learn', 'HuggingFace', 'PyTorch', 'TensorFlow'].includes(t)),
          summary: 'Model training, hyperparameter tuning, and inference pipeline.',
        },
        {
          id: 'presentation',
          label: 'Interactive Analytics UI',
          icon: FaDesktop,
          tools: tech.filter((t) => ['Streamlit', 'React', 'Tailwind'].includes(t)),
          summary: 'Real-time interactive dashboard for exploring predictions and topic clusters.',
        },
      ]
    : [
        {
          id: 'client',
          label: 'Client & Presentation Layer',
          icon: FaDesktop,
          tools: tech.filter((t) => ['React', 'JavaScript', 'Tailwind', 'HTML', 'CSS', 'Bootstrap'].includes(t)),
          summary: `Responsive user interface and interactive workflows for ${title}.`,
        },
        {
          id: 'app',
          label: 'Application & Business Logic',
          icon: FaServer,
          tools: tech.filter((t) => ['Laravel', 'CodeIgniter 4', 'PHP', 'Python', 'Node.js'].includes(t)),
          summary: 'RESTful routing, role-based access control, validation, and core domain logic.',
        },
        {
          id: 'data',
          label: 'Data & Persistence Layer',
          icon: FaDatabase,
          tools: tech.filter((t) => ['MySQL', 'PostgreSQL', 'DBeaver', 'Leaflet', 'Git'].includes(t)),
          summary: 'Relational schema, spatial/transactional queries, and versioned migrations.',
        },
      ];

  return (
    <div className="rounded-3xl bg-white dark:bg-[#0F172A] border border-sky-200/80 dark:border-sky-500/20 p-6 sm:p-8 shadow-sm">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="font-sans text-lg sm:text-xl font-bold text-[#070D20] dark:text-white flex items-center gap-2.5">
          <FaLayerGroup className="text-sky-600 dark:text-sky-400" size={16} />
          Interactive System Architecture
        </h2>
        <span className="text-[11px] font-mono-tag text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-500/10 px-2.5 py-1 rounded-full">
          Click a layer to inspect
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {layers.map((layer, idx) => {
          const Icon = layer.icon;
          const isActive = activeLayer === idx;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setActiveLayer(idx)}
              className={`text-left rounded-2xl p-4 border transition-all duration-200 ${
                isActive
                  ? 'bg-sky-50/90 dark:bg-sky-500/15 border-sky-500 shadow-sm'
                  : 'bg-slate-50/70 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-sky-300'
              }`}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isActive
                      ? 'bg-sky-600 text-white'
                      : 'bg-white dark:bg-[#070D20] text-sky-600 dark:text-sky-400 border border-slate-200 dark:border-white/10'
                  }`}
                >
                  <Icon size={14} />
                </span>
                <span className="text-xs font-mono-tag font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  Layer 0{idx + 1}
                </span>
              </div>
              <h3 className="text-sm font-bold text-[#070D20] dark:text-white">{layer.label}</h3>
              <div className="mt-2.5 flex flex-wrap gap-1">
                {(layer.tools.length > 0 ? layer.tools : tech.slice(0, 2)).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-[10px] font-mono-tag bg-white dark:bg-[#070D20] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeLayer}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
      >
        <strong className="text-[#070D20] dark:text-white">{layers[activeLayer].label}:</strong>{' '}
        {layers[activeLayer].summary}
      </motion.div>
    </div>
  );
}
