import React, { useState } from 'react';
import { Sparkles, Code2, BarChart3, Wrench, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const { skillCategories } = PORTFOLIO_DATA;
  const [activeTab, setActiveTab] = useState<number | 'all'>('all');

  const filteredCategories = activeTab === 'all' 
    ? skillCategories 
    : [skillCategories[activeTab]];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="badge-celestial mb-4 inline-flex">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            Technical Expertise
          </span>
          <h2 className="title-medium mt-2">
            Technical <span className="italic font-editorial text-purple-900 font-normal">Skills & Toolkit</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-700 mt-3 max-w-2xl mx-auto font-medium">
            Strong foundation in software programming, database architectures, and data visualization tools.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-16">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-7 py-3 rounded-full font-display text-sm font-extrabold transition-all duration-300 ${
              activeTab === 'all'
                ? 'bg-purple-950 text-white shadow-xl scale-105 border-2 border-purple-800'
                : 'bg-white/80 text-slate-800 hover:bg-white border border-white shadow-sm'
            }`}
          >
            All Competencies
          </button>

          {skillCategories.map((category, idx) => (
            <button
              key={category.title}
              onClick={() => setActiveTab(idx)}
              className={`px-7 py-3 rounded-full font-display text-sm font-extrabold transition-all duration-300 ${
                activeTab === idx
                  ? 'bg-purple-950 text-white shadow-xl scale-105 border-2 border-purple-800'
                  : 'bg-white/80 text-slate-800 hover:bg-white border border-white shadow-sm'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 2xl:gap-12">
          {filteredCategories.map((category) => {
            const getIcon = (title: string) => {
              if (title.includes('Programming')) return <Code2 className="w-6 h-6 text-purple-900" />;
              if (title.includes('Data')) return <BarChart3 className="w-6 h-6 text-amber-600" />;
              return <Wrench className="w-6 h-6 text-purple-800" />;
            };

            return (
              <div
                key={category.title}
                className="glass-panel p-8 sm:p-10 2xl:p-12 flex flex-col justify-between border-2 border-white/90 shadow-xl hover:translate-y-[-6px] transition-all duration-300"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-8 pb-5 border-b border-slate-200/80">
                    <div className="w-13 h-13 rounded-2xl bg-purple-100/90 border border-purple-200 flex items-center justify-center shadow-sm flex-shrink-0">
                      {getIcon(category.title)}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills List with Progress */}
                  <div className="space-y-6">
                    {category.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between items-center text-sm sm:text-base font-bold text-slate-800 mb-2">
                          <span className="flex items-center gap-2.5 font-sans font-bold">
                            <CheckCircle2 className="w-4.5 h-4.5 text-purple-700" />
                            {skill.name}
                          </span>
                          <span className="text-purple-950 font-mono font-extrabold bg-purple-100/80 px-2.5 py-0.5 rounded-md text-xs sm:text-sm">
                            {skill.level}%
                          </span>
                        </div>
                        
                        {/* Progress Bar Container */}
                        <div className="w-full h-3 bg-slate-200/80 rounded-full overflow-hidden p-0.5 shadow-inner border border-slate-300/40">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-purple-800 via-purple-600 to-amber-500 transition-all duration-1000 shadow-sm"
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Tag */}
                <div className="mt-10 pt-5 border-t border-slate-200/70 flex items-center justify-between font-display text-xs sm:text-sm text-slate-600 font-extrabold">
                  <span className="uppercase tracking-wider text-purple-950">Verified Competency</span>
                  <span className="text-amber-500 text-base">✦</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
