import React from 'react';
import { X, Sparkles, CheckCircle2, BarChart2, Layers } from 'lucide-react';
import type { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content glass-panel max-w-4xl w-full max-h-[92vh] overflow-y-auto p-8 sm:p-12 relative bg-white/95 shadow-2xl border-2 border-white/90 rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-3 rounded-full bg-slate-100 text-slate-800 hover:bg-purple-950 hover:text-white transition-all shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <span className="badge-celestial">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            {project.tool} Project
          </span>
          <span className="font-display text-xs sm:text-sm font-extrabold text-purple-950 uppercase tracking-wider">• {project.category}</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 mb-2">
          {project.title}
        </h2>
        
        <p className="font-editorial text-base sm:text-lg font-semibold text-purple-950 mb-8 italic">
          {project.subtitle}
        </p>

        {/* Project Preview Image */}
        <div className="w-full h-72 sm:h-96 rounded-3xl overflow-hidden mb-8 border border-slate-200 shadow-xl relative group">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-4 right-4 bg-slate-950/85 backdrop-blur-md px-4 py-2 rounded-full text-xs sm:text-sm text-white font-display font-bold flex items-center gap-2 border border-white/20">
            <BarChart2 className="w-4 h-4 text-amber-400" />
            Interactive Visualization
          </div>
        </div>

        {/* Key Metrics Row */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="bg-purple-50/90 p-4 sm:p-5 rounded-2xl border border-purple-200/80 text-center shadow-xs">
              <span className="font-display text-xs font-extrabold text-purple-950 uppercase tracking-wider block mb-1">
                {metric.label}
              </span>
              <span className="font-display text-sm sm:text-lg font-extrabold text-slate-950">
                {metric.value}
              </span>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="mb-8">
          <h3 className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-widest text-slate-700 mb-3">
            Overview & Objectives
          </h3>
          <p className="font-sans text-base sm:text-lg text-slate-800 leading-relaxed font-normal">
            {project.description}
          </p>
        </div>

        {/* Bullet Accomplishments */}
        <div className="mb-8">
          <h3 className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-widest text-slate-800 mb-4 flex items-center gap-2">
            <Layers className="w-4.5 h-4.5 text-purple-900" /> Key Features & Technical Highlights
          </h3>
          <ul className="space-y-3">
            {project.highlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-800 font-sans font-medium">
                <CheckCircle2 className="w-5 h-5 text-purple-800 flex-shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tags */}
        <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="px-4 py-1.5 bg-slate-100 rounded-full font-display text-xs font-bold text-slate-800 border border-slate-200">
                #{tag}
              </span>
            ))}
          </div>

          <button
            onClick={onClose}
            className="btn-pill-dark text-sm py-2.5 px-6"
          >
            Close Overview
          </button>
        </div>

      </div>
    </div>
  );
};
