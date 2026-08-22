import React from 'react';
import { Moon, ArrowUp, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-20 pb-16 border-t border-slate-300/70 overflow-hidden">
      <div className="max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-12">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-16">
          
          {/* Logo & Headline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-purple-950 text-amber-300 flex items-center justify-center font-bold shadow-lg">
                <Moon className="w-6 h-6 fill-amber-300" />
              </div>
              <span className="font-display text-3xl font-extrabold text-slate-950">
                Divya Dharshini S
              </span>
            </div>
            <p className="font-sans text-sm text-slate-700 font-medium max-w-md">
              Computer Science Engineer • Aspiring Full Stack Developer & Data Visualization Specialist
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-8 font-display text-sm font-extrabold text-slate-900">
            <a href="#about" className="hover:text-purple-900 transition-colors">About</a>
            <a href="#skills" className="hover:text-purple-900 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-purple-900 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-purple-900 transition-colors">Experience</a>
            <a href="#certifications" className="hover:text-purple-900 transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-purple-900 transition-colors">Contact</a>
          </div>

          {/* Back to Top Pill */}
          <button
            onClick={scrollToTop}
            className="btn-pill-light text-sm py-3 px-7 shadow-md"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 text-purple-900" />
          </button>
        </div>

        {/* Bottom Strip */}
        <div className="pt-10 border-t border-slate-300/60 flex flex-col sm:flex-row items-center justify-between gap-4 font-display text-xs sm:text-sm font-extrabold text-slate-700">
          <p>© {new Date().getFullYear()} Divya Dharshini S. Crafted in Celestial Style ✨</p>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            <span>Mount Zion College of Engineering and Technology</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
