import React from 'react';
import { Briefcase, Award, Sparkles, CheckCircle2, Building2, Trophy } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="badge-celestial mb-4 inline-flex">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            Track Record & Experience
          </span>
          <h2 className="title-medium mt-2">
            Internship <span className="italic font-editorial text-purple-900 font-normal">& Industry Exposure</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-700 mt-3 max-w-2xl mx-auto font-medium">
            Hands-on technology-oriented development activities and project workflows.
          </p>
        </div>

        {/* Experience Timeline Layout */}
        <div className="max-w-5xl 2xl:max-w-6xl mx-auto space-y-10">
          {experience.map((exp, idx) => (
            <div
              key={idx}
              className="glass-panel p-10 sm:p-14 2xl:p-16 relative overflow-hidden group hover:shadow-2xl transition-all duration-300 border-2 border-white/90"
            >
              {/* Top Accent Gradient Bar */}
              <div className="absolute top-0 left-0 right-0 h-2.5 bg-gradient-to-r from-purple-950 via-amber-500 to-purple-800"></div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-8 border-b border-slate-200/80">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-purple-950 text-white flex items-center justify-center font-bold shadow-lg flex-shrink-0">
                    <Briefcase className="w-7 h-7 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2.5 font-display text-sm sm:text-base font-extrabold text-purple-900 mt-1">
                      <Building2 className="w-4.5 h-4.5" />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                </div>

                {exp.award && (
                  <div className="px-5 py-2.5 bg-gradient-to-r from-amber-100 to-amber-200 border border-amber-300/80 rounded-full font-display text-amber-950 text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-sm">
                    <Trophy className="w-5 h-5 text-amber-700 fill-amber-500" />
                    <span>{exp.award}</span>
                  </div>
                )}
              </div>

              {/* Bullet Points */}
              <div className="space-y-4">
                {exp.points.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-4">
                    <CheckCircle2 className="w-5 h-5 text-purple-800 flex-shrink-0 mt-1" />
                    <p className="text-slate-800 text-base sm:text-lg leading-relaxed font-sans font-normal">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bottom Tag */}
              <div className="mt-10 pt-6 border-t border-slate-200/70 flex items-center justify-between">
                <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-600">
                  GB Tech Internship Program
                </span>
                <span className="px-4 py-1.5 bg-white/90 rounded-full font-display text-xs sm:text-sm font-bold text-slate-800 border border-slate-200 shadow-xs">
                  Verified Internship Record
                </span>
              </div>

            </div>
          ))}

          {/* Academic Journey Summary Card */}
          <div className="glass-panel p-10 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border-2 border-white/90 shadow-xl">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-bold shadow-lg flex-shrink-0">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
                  Best Paper Award Winner
                </h4>
                <p className="font-sans text-sm sm:text-base text-slate-700 mt-1 font-medium">
                  Mount Zion College of Engineering and Technology — Academic Research Recognition
                </p>
              </div>
            </div>

            <span className="px-6 py-2.5 bg-purple-950 text-amber-300 font-display text-xs sm:text-sm font-extrabold rounded-full flex-shrink-0 shadow-lg border border-purple-800">
              Academic Excellence
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
