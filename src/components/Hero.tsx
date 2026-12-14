import React from 'react';
import { ArrowDown, FileText, Sparkles, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenCV: () => void;
  onViewProjects: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCV, onViewProjects }) => {
  return (
    <section id="hero" className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      {/* Subtle ambient lighting backdrop */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography, Narrative & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Unboxed Status & Location Header */}
            <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-400 mb-4 font-mono tracking-tight">
              <span className="flex items-center gap-1.5 text-emerald-400 font-sans font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for Projects
              </span>
              <span aria-hidden="true" className="text-slate-700">·</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Greeting & Name */}
            <div className="space-y-1 mb-4">
              <p className="text-base sm:text-lg font-medium text-cyan-400">
                Hello there, nice to meet you! I'm
              </p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] text-balance">
                {PERSONAL_INFO.name}
              </h1>
            </div>

            {/* Role Header */}
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-200">
                {PERSONAL_INFO.role}
              </h2>
            </div>

            {/* Concise Bio */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              {PERSONAL_INFO.bioShort}
            </p>

            {/* CTAs: 'View Projects' and 'Download CV' */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                type="button"
                onClick={onViewProjects}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-xl text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-lg shadow-cyan-950/40 hover:shadow-cyan-900/50 transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4 shrink-0 animate-bounce-center" />
              </button>

              <button
                type="button"
                onClick={onOpenCV}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 shadow-md transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-[0.98]"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Download CV</span>
              </button>
            </div>
          </div>

          {/* Right Column: Visual Portrait & Editorial Showcase */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Backing decorative geometric border */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-indigo-500/20 blur-md -z-10" />

              <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl aspect-square">
                <img
                  src={PERSONAL_INFO.avatar}
                  alt="Professional portrait of Faisal Karim"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[center_22%] grayscale-[10%] hover:grayscale-0 transition-all duration-500 hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLElement;
                    target.style.display = 'none';
                  }}
                />

                {/* Scrim overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />

                {/* Floating Micro-Card on bottom */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-800 text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">Full-Stack Capability</p>
                      <p className="text-[11px] text-slate-400">Golang · Laravel · React.js · PostgreSQL</p>
                    </div>
                    <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
