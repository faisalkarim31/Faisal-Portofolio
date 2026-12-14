import React, { useEffect } from 'react';
import { ProjectItem } from '../types/portfolio';
import { PROJECTS_DATA } from '../data/portfolioData';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Calendar,
  UserCheck,
  Building,
  Cpu,
  Layers,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onBack: () => void;
  onSelectOtherProject: (projectId: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  onBack,
  onSelectOtherProject,
}) => {
  // Scroll to top upon mounting or when project changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id]);

  const currentIndex = PROJECTS_DATA.findIndex((p) => p.id === project.id);
  const prevProject =
    PROJECTS_DATA[(currentIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length];
  const nextProject =
    PROJECTS_DATA[(currentIndex + 1) % PROJECTS_DATA.length];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-24 selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Sticky Navigation Sub-Header */}
      <nav
        aria-label="Breadcrumb & Actions"
        className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-6 lg:px-8 py-3.5"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 text-cyan-400" />
              <span>All Projects</span>
            </button>

            <span className="hidden md:inline-block text-xs font-mono text-slate-600">/</span>
            <span className="hidden md:inline-block text-xs font-mono text-slate-400 truncate max-w-xs">
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {project.githubUrl && project.githubUrl.trim() !== '' && project.githubUrl.trim() !== '#' ? (
              <a
                href={project.githubUrl.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors"
                title="View GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                title="Private repo"
                className="p-2 rounded-lg text-slate-300 bg-slate-900 border border-slate-800 opacity-40 cursor-not-allowed"
              >
                <Github className="w-4 h-4" />
              </button>
            )}

            {(project.demoUrl ?? project.liveUrl ?? '').trim() &&
            (project.demoUrl ?? project.liveUrl ?? '').trim() !== '#' ? (
              <a
                href={(project.demoUrl ?? project.liveUrl ?? '').trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg text-white bg-cyan-600 hover:bg-cyan-500 transition-all shadow-sm active:scale-95"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                title={project.demoDisabledReason || 'Demo unavailable (company privacy)'}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg text-white bg-cyan-600 opacity-40 cursor-not-allowed shadow-sm"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        {/* Header Block */}
        <header className="mb-10 sm:mb-14">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>{project.category}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-8 text-balance">
            {project.title}
          </h1>

          {/* Metadata Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 sm:p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
            <div>
              <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-1">
                <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                Role
              </span>
              <p className="text-xs sm:text-sm font-semibold text-white">
                {project.roleInProject}
              </p>
            </div>

            <div>
              <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-1">
                <Building className="w-3.5 h-3.5 text-cyan-400" />
                Client / Context
              </span>
              <p className="text-xs sm:text-sm font-semibold text-white">
                {project.clientOrContext}
              </p>
            </div>

            <div>
              <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-1">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                Timeline & Duration
              </span>
              <p className="text-xs sm:text-sm font-semibold text-white">
                {project.timeline}
              </p>
            </div>
          </div>
        </header>

        {/* Hero Cover Media Slot */}
        <section aria-label="Cover Project" className="relative w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl mb-14">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-auto max-h-[680px] object-contain mx-auto block"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
        </section>

        {/* Project Overview & Sidebar (2-Column Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Main Column: Editorial Overview (8 cols) */}
          <section className="lg:col-span-8 space-y-6">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 font-medium">
              OVERVIEW
            </p>
            <p className="text-xl sm:text-2xl italic font-normal text-slate-100 leading-relaxed">
              {project.overviewLead || project.description}
            </p>
            {project.fullOverview && (
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                {project.fullOverview}
              </p>
            )}
          </section>

          {/* Right Sidebar: Tech Stack (4 cols) */}
          <div className="lg:col-span-4 space-y-8">
            {/* Tech Stack */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                Technologies Used
              </h3>

              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono rounded-lg bg-slate-800 text-slate-200 border border-slate-700/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Project Pagination & Navigation */}
        <footer className="pt-10 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectOtherProject(prevProject.id)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 text-cyan-400" />
            <span>Previous Project: {prevProject.title.split(/\s+[–-]\s+/)[0].trim()}</span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-cyan-400 hover:underline py-2"
          >
            ← Back to Home & Portfolio
          </button>

          <button
            type="button"
            onClick={() => onSelectOtherProject(nextProject.id)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          >
            <span>Next Project: {nextProject.title.split(/\s+[–-]\s+/)[0].trim()}</span>
            <ChevronRight className="w-4 h-4 text-cyan-400" />
          </button>
        </footer>
      </main>
    </div>
  );
};
