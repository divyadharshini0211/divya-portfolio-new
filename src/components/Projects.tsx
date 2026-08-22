import React, { useState } from 'react';
import { Sparkles, ArrowRight, BarChart2, Eye, FileSpreadsheet } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="badge-celestial mb-4 inline-flex">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            Practical Experience & Portfolio
          </span>
          <h2 className="title-medium mt-2">
            Featured <span className="italic font-editorial text-purple-900 font-normal">Analytics & Web Projects</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-700 mt-3 max-w-2xl mx-auto font-medium">
            Hands-on data intelligence systems and interactive visual reporting solutions.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 2xl:gap-14">
          {projects.map((project) => (
            <div
              key={project.id}
              className="glass-panel p-8 sm:p-10 2xl:p-12 flex flex-col justify-between group hover:translate-y-[-8px] transition-all duration-300 relative overflow-hidden border-2 border-white/90 shadow-xl"
            >
              {/* Image Preview Container */}
              <div className="w-full h-72 sm:h-80 lg:h-[360px] 2xl:h-[420px] rounded-3xl overflow-hidden mb-8 relative shadow-lg border border-slate-200/80">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full font-display text-xs sm:text-sm font-extrabold text-slate-900 shadow-md flex items-center gap-2 border border-white">
                  {project.tool === 'Power BI' ? (
                    <BarChart2 className="w-4 h-4 text-amber-600" />
                  ) : (
                    <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                  )}
                  {project.tool}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="absolute inset-0 bg-purple-950/45 backdrop-blur-xs opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 text-white font-medium gap-2"
                >
                  <span className="bg-white text-purple-950 font-display font-extrabold px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-2 text-sm sm:text-base hover:scale-105 transition-transform">
                    <Eye className="w-5 h-5 text-purple-900" /> View Full Case Study
                  </span>
                </button>
              </div>

              {/* Title & Subtitle */}
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-widest text-purple-950 bg-purple-100/90 px-3.5 py-1 rounded-full border border-purple-200">
                    {project.category}
                  </span>
                  <span className="font-display text-xs sm:text-sm text-slate-600 font-bold">
                    {project.tool}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 mb-3 group-hover:text-purple-900 transition-colors">
                  {project.title}
                </h3>
                
                <p className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed font-normal mb-8">
                  {project.description}
                </p>
              </div>

              {/* Tags & Action Button */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 bg-white/90 border border-slate-200/80 rounded-xl font-display text-xs font-bold text-slate-800 shadow-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="btn-pill-dark text-sm py-2.5 px-6 flex-shrink-0 shadow-md"
                >
                  <span>Details</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Modal View */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
