import React from 'react';
import { GraduationCap, Languages, Sparkles, CheckCircle2, UserCheck, BookOpen } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const About: React.FC = () => {
  const { summary, strengths, personal, education } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="badge-celestial mb-4 inline-flex">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            Background & Foundation
          </span>
          <h2 className="title-medium mt-2">
            About <span className="italic font-editorial text-purple-900 font-normal">Divya Dharshini</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-700 mt-4 max-w-2xl mx-auto font-medium">
            Passionate Computer Science Engineer bridging software development, structured data modeling, and intuitive user experiences.
          </p>
        </div>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 2xl:gap-14">
          
          {/* Left Column: Summary Card */}
          <div className="lg:col-span-7 glass-panel p-10 sm:p-14 2xl:p-16 flex flex-col justify-between relative overflow-hidden border-2 border-white/90 shadow-xl">
            <div className="absolute top-0 right-0 w-44 h-44 bg-amber-200/35 rounded-bl-full blur-3xl pointer-events-none"></div>
            
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-purple-950 text-white flex items-center justify-center font-bold shadow-lg flex-shrink-0">
                  <UserCheck className="w-7 h-7 text-amber-300" />
                </div>
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950">
                    Professional Summary
                  </h3>
                  <span className="font-display text-xs sm:text-sm text-purple-900 font-extrabold uppercase tracking-widest bg-purple-100/90 px-3 py-1 rounded-full border border-purple-200 inline-block mt-1">
                    {personal.preferredRole}
                  </span>
                </div>
              </div>

              <p className="text-slate-800 text-lg sm:text-xl leading-relaxed font-sans mb-10 font-normal">
                {summary}
              </p>
            </div>

            {/* Core Strengths */}
            <div>
              <h4 className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-widest text-slate-800 mb-5 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" /> Core Strengths & Soft Skills
              </h4>
              <div className="flex flex-wrap gap-3">
                {strengths.map((strength) => (
                  <span
                    key={strength}
                    className="px-5 py-2.5 rounded-full bg-white/90 border border-purple-200 text-slate-900 font-display text-sm font-bold shadow-sm flex items-center gap-2.5 hover:bg-purple-950 hover:text-white transition-all duration-300 hover:scale-105"
                  >
                    <CheckCircle2 className="w-4 h-4 text-purple-700 hover:text-amber-300" />
                    {strength}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Education & Quick Info */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Education Card */}
            <div className="glass-panel p-10 2xl:p-12 relative overflow-hidden border-2 border-white/90 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center font-bold shadow-lg flex-shrink-0">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-display text-3xl font-extrabold text-slate-950">
                    Education
                  </h3>
                  <span className="font-sans text-xs sm:text-sm text-slate-600 font-semibold">
                    Academic Background
                  </span>
                </div>
              </div>

              <div className="space-y-4 mt-4">
                <div className="bg-white/85 p-6 rounded-2xl border border-purple-100 shadow-sm">
                  <span className="font-display text-xs sm:text-sm font-extrabold text-amber-700 uppercase tracking-wider block mb-1">
                    {education.degree}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-slate-950 font-display">
                    {education.department}
                  </h4>
                  <p className="text-sm text-slate-700 mt-1 font-semibold">
                    {education.institution}
                  </p>

                  <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between">
                    <span className="font-sans text-xs sm:text-sm font-semibold text-slate-700">
                      Timeline: <strong className="text-slate-950 font-display">{education.timeline}</strong>
                    </span>
                    <span className="px-4 py-1.5 bg-purple-950 text-amber-300 font-display text-xs sm:text-sm font-extrabold rounded-full shadow-md">
                      CGPA: {education.cgpa}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Info Grid */}
            <div className="grid grid-cols-2 gap-5">
              {/* Languages */}
              <div className="glass-panel p-6 sm:p-8 border-2 border-white/90 shadow-lg">
                <div className="flex items-center gap-2.5 text-purple-900 mb-3">
                  <Languages className="w-5 h-5" />
                  <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
                    Languages
                  </span>
                </div>
                <p className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                  {personal.languages.join(' & ')}
                </p>
                <span className="text-xs font-semibold text-slate-600">Fluent / Professional</span>
              </div>

              {/* Preferred Role */}
              <div className="glass-panel p-6 sm:p-8 border-2 border-white/90 shadow-lg">
                <div className="flex items-center gap-2.5 text-amber-700 mb-3">
                  <BookOpen className="w-5 h-5" />
                  <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
                    Target Role
                  </span>
                </div>
                <p className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                  {personal.preferredRole}
                </p>
                <span className="text-xs font-semibold text-slate-600">Available Immediately</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
