import React, { useState } from 'react';
import { Search, X, Code2, BarChart2, Award, ChevronRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const { projects, skillCategories, certifications } = PORTFOLIO_DATA;

  // Flatten searchable items
  const allSkills = skillCategories.flatMap(c => c.skills);

  const matchedProjects = query
    ? projects.filter(p => p.title.toLowerCase().includes(query.toLowerCase()) || p.tags.some(t => t.toLowerCase().includes(query.toLowerCase())))
    : projects;

  const matchedSkills = query
    ? allSkills.filter(s => s.name.toLowerCase().includes(query.toLowerCase()))
    : allSkills;

  const matchedCerts = query
    ? certifications.filter(c => c.title.toLowerCase().includes(query.toLowerCase()) || c.issuer.toLowerCase().includes(query.toLowerCase()))
    : certifications;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content glass-panel max-w-3xl w-full max-h-[85vh] overflow-hidden p-8 relative bg-white/95 shadow-2xl border-2 border-white/90 rounded-3xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center gap-4 pb-5 border-b border-slate-200">
          <Search className="w-6 h-6 text-purple-900" />
          <input
            type="text"
            autoFocus
            placeholder="Search skills, projects, certifications..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full font-display text-lg sm:text-xl font-bold text-slate-950 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 text-slate-700 hover:bg-purple-950 hover:text-white transition-all shadow-xs"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto pt-6 space-y-8">
          
          {/* Projects Results */}
          {matchedProjects.length > 0 && (
            <div>
              <span className="font-display text-xs font-extrabold uppercase tracking-widest text-purple-950 mb-3 block">
                Projects ({matchedProjects.length})
              </span>
              <div className="space-y-3">
                {matchedProjects.map((p) => (
                  <a
                    key={p.id}
                    href="#projects"
                    onClick={onClose}
                    className="p-4 rounded-2xl bg-purple-50/70 hover:bg-purple-100/90 flex items-center justify-between transition-all decoration-none border border-purple-100"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-purple-950 text-white flex items-center justify-center shadow-xs">
                        <BarChart2 className="w-5 h-5 text-amber-300" />
                      </div>
                      <div>
                        <p className="font-display text-base font-extrabold text-slate-950">{p.title}</p>
                        <span className="font-sans text-xs text-slate-600 font-medium">{p.tool} • {p.category}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Skills Results */}
          {matchedSkills.length > 0 && (
            <div>
              <span className="font-display text-xs font-extrabold uppercase tracking-widest text-purple-950 mb-3 block">
                Skills & Technologies ({matchedSkills.length})
              </span>
              <div className="flex flex-wrap gap-2.5">
                {matchedSkills.map((s) => (
                  <a
                    key={s.name}
                    href="#skills"
                    onClick={onClose}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-purple-950 hover:text-white text-slate-800 font-display text-xs sm:text-sm font-bold flex items-center gap-2 transition-all border border-slate-200"
                  >
                    <Code2 className="w-4 h-4 text-purple-700 hover:text-amber-300" />
                    <span>{s.name}</span>
                    <span className="font-mono text-xs opacity-75">({s.level}%)</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Certifications Results */}
          {matchedCerts.length > 0 && (
            <div>
              <span className="font-display text-xs font-extrabold uppercase tracking-widest text-purple-950 mb-3 block">
                Certifications & Achievements ({matchedCerts.length})
              </span>
              <div className="space-y-3">
                {matchedCerts.map((c, i) => (
                  <a
                    key={i}
                    href="#certifications"
                    onClick={onClose}
                    className="p-4 rounded-2xl bg-amber-50/70 hover:bg-amber-100/90 flex items-center justify-between transition-all decoration-none border border-amber-200/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display text-base font-extrabold text-slate-950">{c.title}</p>
                        <span className="font-sans text-xs text-slate-600 font-medium">{c.issuer}</span>
                      </div>
                    </div>
                    <span className="font-display text-xs font-extrabold text-amber-900 uppercase bg-amber-200/80 px-3 py-1 rounded-full">{c.badgeType}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer info */}
        <div className="pt-4 border-t border-slate-200 text-center mt-4">
          <span className="font-display text-xs text-slate-600 font-semibold">
            Press <kbd className="px-2 py-0.5 bg-slate-200 rounded font-mono text-xs text-slate-800 font-bold">ESC</kbd> to exit search
          </span>
        </div>
      </div>
    </div>
  );
};
