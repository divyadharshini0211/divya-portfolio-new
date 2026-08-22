import React, { useState } from 'react';
import { Moon, Search, Menu, X, Mail, Phone, Sparkles } from 'lucide-react';
import { LinkedInIcon } from './Icons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface NavbarProps {
  onSearchClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearchClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Technical Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 pb-2">
        <nav className="glass-panel px-6 sm:px-10 py-4 flex items-center justify-between shadow-md border border-white/90">
          
          {/* Logo - Celestial Crescent & Name */}
          <a href="#" className="flex items-center gap-3.5 text-slate-900 group decoration-none">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-900 via-indigo-900 to-amber-500 text-white flex items-center justify-center shadow-lg group-hover:scale-105 group-hover:rotate-6 transition-all duration-300">
              <Moon className="w-6 h-6 text-amber-200 fill-amber-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 group-hover:text-purple-900 transition-colors">
                Divya Dharshini
              </span>
              <span className="text-[11px] tracking-widest uppercase font-bold text-purple-900/80 -mt-1 font-display">
                Full Stack & Analytics
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10 2xl:gap-14">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-display text-base font-bold text-slate-800 hover:text-purple-900 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2.5px] after:bg-gradient-to-r after:from-purple-800 after:to-amber-500 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Actions: Search & Contact Button */}
          <div className="hidden md:flex items-center gap-4">
            {/* Search Pill */}
            <button
              onClick={onSearchClick}
              className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-white/80 hover:bg-white border border-purple-200/60 text-sm font-bold text-slate-800 shadow-sm transition-all hover:border-purple-400 hover:shadow-md"
              title="Quick Search Skills & Projects"
            >
              <Search className="w-4 h-4 text-purple-900" />
              <span className="font-display">Search...</span>
              <kbd className="px-2 py-0.5 text-xs bg-purple-100/80 text-purple-950 rounded-md font-mono font-bold">⌘K</kbd>
            </button>

            {/* Quick Contact Button */}
            <a
              href="#contact"
              className="btn-pill-dark text-sm py-2.5 px-6 shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>Get In Touch</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onSearchClick}
              className="p-2.5 rounded-full bg-white/80 text-slate-800 hover:bg-white shadow-sm"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full bg-white/80 text-slate-900 hover:bg-white focus:outline-none shadow-sm"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 glass-panel p-6 shadow-2xl animate-fadeIn">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display text-lg font-bold text-slate-900 hover:text-purple-900 py-1"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                <a
                  href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                  className="p-3 rounded-full bg-purple-950 text-white shadow-md"
                  title="Email Divya"
                >
                  <Mail className="w-5 h-5 text-amber-300" />
                </a>
                <a
                  href={`tel:${PORTFOLIO_DATA.personal.phone}`}
                  className="p-3 rounded-full bg-purple-950 text-white shadow-md"
                  title="Call Divya"
                >
                  <Phone className="w-5 h-5 text-amber-300" />
                </a>
                <a
                  href={PORTFOLIO_DATA.personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-full bg-purple-950 text-white shadow-md"
                  title="LinkedIn"
                >
                  <LinkedInIcon className="w-5 h-5 text-amber-300" />
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-pill-dark text-xs py-2 px-4"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
