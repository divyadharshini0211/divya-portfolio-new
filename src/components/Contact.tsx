import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Sparkles, Copy, Check, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { LinkedInIcon } from './Icons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Trigger celestial celebration confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#7c3aed', '#f59e0b', '#ffffff', '#160b24'],
    });

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="badge-celestial mb-4 inline-flex">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            Let's Build Together
          </span>
          <h2 className="title-medium mt-2">
            Get In <span className="italic font-editorial text-purple-900 font-normal">Touch</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-700 mt-3 max-w-2xl mx-auto font-medium">
            Open for Full Stack Developer opportunities, Data Analytics roles, and technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 2xl:gap-14">
          
          {/* Left Column: Direct Contact Info Cards */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Email Card */}
            <div className="glass-panel p-8 sm:p-10 flex items-center justify-between group hover:border-purple-300 transition-all border-2 border-white/90 shadow-xl">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-purple-950 text-white flex items-center justify-center font-bold shadow-lg flex-shrink-0">
                  <Mail className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <span className="font-display text-xs font-extrabold uppercase tracking-widest text-slate-600 block mb-1">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${personal.email}`}
                    className="font-display text-base sm:text-lg font-extrabold text-slate-950 hover:text-purple-900 transition-colors"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                className="p-3 rounded-2xl bg-white/90 hover:bg-purple-950 hover:text-white text-slate-800 transition-all shadow-sm border border-slate-200/80"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-panel p-8 sm:p-10 flex items-center justify-between group hover:border-purple-300 transition-all border-2 border-white/90 shadow-xl">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center font-bold shadow-lg flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-display text-xs font-extrabold uppercase tracking-widest text-slate-600 block mb-1">
                    Phone & WhatsApp
                  </span>
                  <a
                    href={`tel:${personal.phone}`}
                    className="font-display text-base sm:text-lg font-extrabold text-slate-950 hover:text-purple-900 transition-colors"
                  >
                    {personal.phone}
                  </a>
                </div>
              </div>

              <button
                onClick={handleCopyPhone}
                className="p-3 rounded-2xl bg-white/90 hover:bg-purple-950 hover:text-white text-slate-800 transition-all shadow-sm border border-slate-200/80"
                title="Copy Phone"
              >
                {copiedPhone ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-panel p-8 sm:p-10 flex items-center justify-between group hover:border-purple-300 transition-all text-slate-900 text-decoration-none border-2 border-white/90 shadow-xl"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-blue-700 text-white flex items-center justify-center font-bold shadow-lg flex-shrink-0">
                  <LinkedInIcon className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-display text-xs font-extrabold uppercase tracking-widest text-slate-600 block mb-1">
                    LinkedIn Profile
                  </span>
                  <span className="font-display text-base sm:text-lg font-extrabold text-slate-950 group-hover:text-purple-900">
                    {personal.linkedinShort}
                  </span>
                </div>
              </div>

              <span className="font-display text-sm font-extrabold text-purple-900 underline group-hover:translate-x-1 transition-transform">
                Connect →
              </span>
            </a>

            {/* Location Card */}
            <div className="glass-panel p-8 sm:p-10 flex items-center gap-5 border-2 border-white/90 shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-slate-950 text-white flex items-center justify-center font-bold shadow-lg flex-shrink-0">
                <MapPin className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <span className="font-display text-xs font-extrabold uppercase tracking-widest text-slate-600 block mb-1">
                  Current Location
                </span>
                <p className="font-display text-base sm:text-lg font-extrabold text-slate-950">
                  {personal.location}
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 glass-panel p-10 sm:p-14 2xl:p-16 relative overflow-hidden border-2 border-white/90 shadow-xl">
            
            {submitted ? (
              <div className="text-center py-16 space-y-6 animate-fadeIn">
                <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-lg border-2 border-emerald-200">
                  <Heart className="w-10 h-10 fill-emerald-600 text-emerald-600" />
                </div>
                <h3 className="font-display text-4xl font-extrabold text-slate-950">
                  Message Received!
                </h3>
                <p className="font-sans text-base text-slate-700 max-w-lg mx-auto font-medium">
                  Thank you for connecting with Divya Dharshini. I will get back to your query as soon as possible.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="btn-pill-dark text-sm py-3 px-8 mt-4"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 mb-8">
                  Send a Direct Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Smith"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-5 py-4 rounded-2xl bg-white/90 border border-slate-300 text-base font-sans font-medium focus:outline-none focus:ring-2 focus:ring-purple-800 focus:border-purple-800 transition-all shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800 mb-2">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-5 py-4 rounded-2xl bg-white/90 border border-slate-300 text-base font-sans font-medium focus:outline-none focus:ring-2 focus:ring-purple-800 focus:border-purple-800 transition-all shadow-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Full Stack Developer Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-5 py-4 rounded-2xl bg-white/90 border border-slate-300 text-base font-sans font-medium focus:outline-none focus:ring-2 focus:ring-purple-800 focus:border-purple-800 transition-all shadow-xs"
                  />
                </div>

                <div>
                  <label className="block font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800 mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-5 py-4 rounded-2xl bg-white/90 border border-slate-300 text-base font-sans font-medium focus:outline-none focus:ring-2 focus:ring-purple-800 focus:border-purple-800 transition-all resize-none shadow-xs"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-pill-dark w-full justify-center py-4 text-base font-extrabold shadow-xl"
                >
                  <Send className="w-5 h-5 text-amber-300" />
                  <span>Send Message</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
