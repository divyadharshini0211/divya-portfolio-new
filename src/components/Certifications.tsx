import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  const { certifications } = PORTFOLIO_DATA;
  const [filter, setFilter] = useState<'all' | 'data' | 'programming'>('all');

  const filtered = filter === 'all'
    ? certifications
    : certifications.filter((c) => c.category === filter);

  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-12">

        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="badge-celestial mb-4 inline-flex">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            Accomplishments & Badges
          </span>

          <h2 className="title-medium mt-2">
            Certifications{' '}
            <span className="italic font-editorial text-purple-900 font-normal">
              & Achievements
            </span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-slate-700 mt-3 max-w-2xl mx-auto font-medium">
            Industry-recognized credentials in Data Analytics, Databases, Java, and Professional Development.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-16">
          {[
            { id: 'all', label: 'All Credentials' },
            { id: 'data', label: 'Data Analytics' },
            { id: 'programming', label: 'Programming & DB' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id as 'all' | 'data' | 'programming')}
              className={`px-6 py-2.5 rounded-full font-display text-xs sm:text-sm font-extrabold transition-all duration-300 ${
                filter === btn.id
                  ? 'bg-purple-950 text-white shadow-xl scale-105 border-2 border-purple-800'
                  : 'bg-white/80 text-slate-800 hover:bg-white border border-white shadow-sm'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Grid of Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 2xl:gap-12">
          {filtered.map((cert, idx) => (
            <div
              key={idx}
              className="glass-panel p-8 sm:p-10 flex flex-col justify-between group hover:translate-y-[-6px] transition-all duration-300 border-2 border-white/90 shadow-xl"
            >
              <div>

                {/* Badge top row */}
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="px-4 py-1.5 bg-purple-100 text-purple-950 font-display text-xs font-extrabold uppercase rounded-full tracking-wider border border-purple-200">
                    {cert.badgeType}
                  </span>

                  <ShieldCheck className="w-5 h-5 text-amber-600" />
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 mb-3 group-hover:text-purple-900 transition-colors">
                  {cert.title}
                </h3>

                <p className="font-sans text-sm sm:text-base font-semibold text-slate-700">
                  Issuer:{' '}
                  <strong className="text-purple-950 font-display font-extrabold">
                    {cert.issuer}
                  </strong>
                </p>
              </div>

              {/* Card Footer */}
              <div className="mt-8 pt-5 border-t border-slate-200/70 flex items-center justify-between">
                <span className="font-display text-xs sm:text-sm font-bold text-slate-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Verified Credential
                </span>

                <span className="text-amber-500 text-base">✦</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};