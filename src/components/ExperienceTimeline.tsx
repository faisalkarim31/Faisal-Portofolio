import React from 'react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-20 md:py-28 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-cyan-400 mb-2 font-semibold">
            04. Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            My Career & Experience
          </h2>
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative pl-6 sm:pl-10 md:pl-12">
          {/* Vertical Spine Line */}
          <div className="absolute left-[11px] sm:left-[19px] md:left-[23px] top-3 bottom-8 w-0.5 bg-gradient-to-b from-cyan-500 via-slate-700 to-slate-800" />

          <div className="space-y-12">
            {EXPERIENCE_DATA.map((exp, idx) => (
              <div key={exp.id} className="relative group">
                {/* Milestone Node Marker */}
                <div
                  className={`absolute -left-[30px] sm:-left-[38px] md:-left-[42px] top-1.5 w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                    idx === 0
                      ? 'bg-cyan-500 text-slate-950 ring-4 ring-cyan-500/20 shadow-md font-bold'
                      : 'bg-slate-900 border-2 border-slate-600 text-slate-400 group-hover:border-cyan-400 group-hover:text-cyan-400'
                  }`}
                >
                  <Briefcase className="w-3 h-3" />
                </div>

                {/* Milestone Content Card */}
                <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/50 border border-slate-800 transition-all duration-200 hover:border-slate-700">
                  {/* Top Bar: Period & Mode */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.companyLocation}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="text-slate-300 font-medium">
                        {exp.workMode}
                      </span>
                    </div>
                  </div>

                  {/* Role & Company */}
                  <div className="mb-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-slate-300 mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
                    {exp.summary}
                  </p>

                  {/* Accomplishments */}
                  <div className="space-y-2 mb-6">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Key Achievements & Contributions
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((item, aIdx) => (
                        <li key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-slate-400 mr-1">
                      Stack:
                    </span>
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 text-xs font-mono rounded bg-slate-800 text-slate-300 border border-slate-700/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
