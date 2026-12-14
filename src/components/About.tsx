import React from 'react';
import { ABOUT_CONTENT } from '../data/portfolioData';
import { Zap, ShieldCheck, Layers, Terminal, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  const pillarIcons = [
    <Zap className="w-5 h-5 text-amber-400" />,
    <Layers className="w-5 h-5 text-cyan-400" />,
    <ShieldCheck className="w-5 h-5 text-emerald-400" />,
  ];

  return (
    <section id="about" className="py-20 md:py-28 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-cyan-400 mb-2 font-semibold">
            01. About
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            About Me
          </h2>
        </div>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Narrative - 7 cols */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 leading-relaxed text-base sm:text-lg">
            <p className="first-letter:text-4xl first-letter:font-bold first-letter:text-cyan-400 first-letter:mr-2 first-letter:float-left">
              {ABOUT_CONTENT.narrative1}
            </p>
            <p>{ABOUT_CONTENT.narrative2}</p>
            <p>{ABOUT_CONTENT.narrative3}</p>

            {/* Quick Principles Banner */}
            <div className="pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 transition-all hover:border-slate-700"
                  >
                    <div className="mb-2.5">{pillarIcons[idx]}</div>
                    <h3 className="text-sm font-semibold text-white mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-normal">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar / Quick Facts & Context - 5 cols */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Quick Facts Card */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                Quick Facts
              </h3>

              <dl className="space-y-4 text-sm divide-y divide-slate-800/80">
                {ABOUT_CONTENT.quickFacts.map((fact, index) => (
                  <div key={fact.label} className={index !== 0 ? 'pt-3.5' : ''}>
                    <dt className="text-xs text-slate-400 font-medium font-mono">
                      {fact.label}
                    </dt>
                    <dd className="text-slate-200 font-semibold mt-0.5">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Availability highlight */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-950/30 via-slate-900/60 to-slate-900 border border-cyan-500/30">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Collaboration Readiness
                  </h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {ABOUT_CONTENT.collaborationReadiness}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
