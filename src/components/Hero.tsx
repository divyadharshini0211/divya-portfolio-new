import React from 'react';
import { Sparkles, ArrowRight, Mail, Phone, Code2, Database, Layout } from 'lucide-react';
import { LinkedInIcon } from './Icons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-8 pb-20 overflow-hidden">
      
      {/* Container */}
      <div className="max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-12 w-full relative z-10">
        
        {/* Main Grid: Widescreen Celestial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 2xl:gap-16 items-center">
          
          {/* Left Column: Big Celestial Editorial Headline & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            {/* Tagline Badge */}
            <div className="flex items-center gap-2">
              <span className="badge-celestial text-xs sm:text-sm px-5 py-2">
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
                {personal.headline}
              </span>
            </div>

            {/* Giant Title matching high-end editorial typography */}
            <div className="relative">
              {/* Sparkle Star Icons */}
              <span className="celestial-sparkle top-[-35px] right-[12%] text-3xl">✦</span>
              <span className="celestial-sparkle bottom-[10px] left-[-25px] text-2xl text-amber-500">✨</span>
              <span className="celestial-sparkle top-[45%] right-[-15px] text-xl text-purple-600">✧</span>

              <h1 className="title-giant tracking-tight text-slate-950">
                TAKE A <br />
                <span className="italic font-editorial font-normal text-purple-900 drop-shadow-xs">DEEP</span> <br />
                BREATH
              </h1>
              
              <p className="mt-5 text-xl sm:text-2xl font-semibold text-slate-800 tracking-wide font-editorial italic">
                “Building user-focused applications & visual data intelligence”
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#projects"
                className="btn-pill-dark text-base px-8 py-4 shadow-xl"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-5 h-5 text-amber-300" />
              </a>

              <a
                href="#contact"
                className="btn-pill-light text-base px-8 py-4 shadow-md"
              >
                <span>Contact Divya</span>
              </a>
            </div>

            {/* Social Icons Bar */}
            <div className="pt-8 flex items-center gap-4 border-t border-slate-300/70">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-2xl bg-white/90 border border-white hover:bg-purple-950 hover:text-white text-purple-950 flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110"
                title="LinkedIn Profile"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>

              <a
                href={`mailto:${personal.email}`}
                className="w-12 h-12 rounded-2xl bg-white/90 border border-white hover:bg-purple-950 hover:text-white text-purple-950 flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110"
                title="Email Me"
              >
                <Mail className="w-5 h-5" />
              </a>

              <a
                href={`tel:${personal.phone}`}
                className="w-12 h-12 rounded-2xl bg-white/90 border border-white hover:bg-purple-950 hover:text-white text-purple-950 flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110"
                title="Call Phone"
              >
                <Phone className="w-5 h-5" />
              </a>

              <div className="h-6 w-[1.5px] bg-slate-400/50 mx-2"></div>

              <span className="font-display text-xs sm:text-sm font-extrabold tracking-widest text-slate-800 uppercase">
                {personal.college.split(' ')[0]} {personal.college.split(' ')[1]}
              </span>
            </div>

          </div>

          {/* Center Column: Celestial Arch Frame with Profile Photo */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center relative">
            
            {/* Arch Frame Container */}
            <div className="relative group">
              
              {/* Arch Glow effect */}
              <div className="absolute -inset-6 bg-gradient-to-tr from-purple-400/40 via-amber-300/50 to-pink-400/40 rounded-[250px] blur-2xl opacity-85 group-hover:opacity-100 transition-opacity"></div>
              
              {/* Arch Image Container */}
              <div className="arch-frame border-2 border-white/90">
                <img
                  src={personal.profileImage}
                  alt={personal.name}
                  className="arch-image"
                />
              </div>

              {/* Floating Badges around Arch */}
              <div className="absolute -bottom-5 -left-8 glass-panel px-6 py-3 flex items-center gap-3 shadow-2xl animate-bounce duration-1000 border-2 border-white">
                <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-ping"></div>
                <span className="font-display text-sm sm:text-base font-extrabold text-slate-900">CGPA: {personal.cgpa}</span>
              </div>

              <div className="absolute top-14 -right-8 glass-panel px-5 py-2.5 flex items-center gap-3 shadow-2xl border-2 border-white">
                <Code2 className="w-5 h-5 text-purple-900" />
                <span className="font-display text-sm sm:text-base font-extrabold text-slate-900">Full Stack</span>
              </div>
            </div>

          </div>

          {/* Right Column: Celestial Card Summary & Tag */}
          <div className="lg:col-span-3 flex flex-col justify-between space-y-8">
            
            {/* Soft Glass Summary Box */}
            <div className="glass-panel p-8 2xl:p-10 relative overflow-hidden border-2 border-white/90 shadow-xl">
              <div className="text-amber-500/25 text-8xl font-serif absolute -top-4 -left-3 leading-none font-bold select-none pointer-events-none">
                “
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 mb-3 relative z-10">
                Divya Dharshini S
              </h3>
              <p className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed relative z-10 font-medium">
                Computer Science Engineering undergraduate with hands-on experience in building interactive dashboards, data visualization, and full-stack web applications.
              </p>
              
              <div className="mt-6 pt-5 border-t border-purple-200/80 flex items-center justify-between">
                <span className="font-display text-xs font-extrabold text-purple-950 uppercase tracking-widest">
                  Degree
                </span>
                <span className="font-display text-sm font-extrabold text-slate-900 bg-purple-100/80 px-3 py-1 rounded-full border border-purple-200">
                  B.E. CSE (2023–2027)
                </span>
              </div>
            </div>

            {/* Quick Tech Highlights Pills */}
            <div className="space-y-3">
              <span className="font-display text-xs font-extrabold text-slate-800 tracking-widest uppercase block">
                Core Focus Areas
              </span>
              <div className="flex flex-wrap gap-2.5">
                <span className="px-4 py-2 bg-white/90 border border-white rounded-full text-xs sm:text-sm font-bold text-purple-950 shadow-sm flex items-center gap-2 hover:shadow-md transition-all">
                  <Code2 className="w-4 h-4 text-purple-800" /> Java & SQL
                </span>
                <span className="px-4 py-2 bg-white/90 border border-white rounded-full text-xs sm:text-sm font-bold text-amber-950 shadow-sm flex items-center gap-2 hover:shadow-md transition-all">
                  <Database className="w-4 h-4 text-amber-700" /> Power BI & Excel
                </span>
                <span className="px-4 py-2 bg-white/90 border border-white rounded-full text-xs sm:text-sm font-bold text-purple-950 shadow-sm flex items-center gap-2 hover:shadow-md transition-all">
                  <Layout className="w-4 h-4 text-purple-800" /> Web Applications
                </span>
              </div>
            </div>

            {/* Celestial Encouraging Footer Tag */}
            <div className="pt-5 border-t border-slate-300/70 flex items-center justify-between">
              <span className="font-display text-sm font-black tracking-widest text-slate-950 uppercase">
                YOU CAN DO IT
              </span>
              <span className="text-amber-500 text-lg">✦</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
