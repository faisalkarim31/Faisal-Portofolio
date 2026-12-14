import React, { useState, useMemo, useEffect } from 'react';
import { ProjectItem } from '../types/portfolio';
import { PROJECTS_DATA } from '../data/portfolioData';
import {
  ArrowLeft,
  Search,
  ExternalLink,
  Github,
  Eye,
  Layers,
  Sparkles,
  ArrowRight,
  Filter,
} from 'lucide-react';

interface ProjectCatalogPageProps {
  onBack: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectCatalogPage: React.FC<ProjectCatalogPageProps> = ({
  onBack,
  onSelectProject,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Scroll to top upon opening catalog
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Distinct categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    PROJECTS_DATA.forEach((p) => set.add(p.category));
    return ['All', ...Array.from(set)];
  }, []);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        (project.tagline?.toLowerCase().includes(q) ?? false) ||
        project.description.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-24 selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Sticky Top Bar */}
      <nav
        aria-label="Catalog Navigation"
        className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-6 lg:px-8 py-3.5"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 text-cyan-400" />
              <span>Back to Home</span>
            </button>

            <span className="hidden sm:inline-block text-xs font-mono text-slate-600">/</span>
            <span className="hidden sm:inline-block text-xs font-mono text-slate-400">
              Project Catalog
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span className="hidden md:inline">Total:</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400 font-semibold">
              {filteredProjects.length} / {PROJECTS_DATA.length} Projects
            </span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {/* Catalog Hero Title */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-cyan-400 mb-2 font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Project Archive & Catalog
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Complete Project Catalog
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Explore all the web applications and digital products I have built—ranging from AI-powered SaaS platforms and fintech dashboards to DevOps observability consoles and responsive e-commerce storefronts.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="mb-10 p-4 sm:p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project name, feature, or tech stack (e.g. React, TypeScript, WebSocket)..."
                className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-950 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
              />
            </div>

            {/* Quick Count Badge */}
            <div className="flex items-center gap-2 shrink-0 text-xs font-mono text-slate-400">
              <Filter className="w-3.5 h-3.5 text-cyan-400" />
              <span>Category:</span>
            </div>
          </div>

          {/* Category Chips / Segmented Control */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-950/30'
                    : 'bg-slate-950/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat === 'All' ? 'All Categories' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 shadow-xl overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:shadow-cyan-950/20"
              >
                {/* Media Container */}
                <div
                  className="relative aspect-video w-full bg-slate-950 overflow-hidden cursor-pointer"
                  onClick={() => onSelectProject(project)}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />

                  {/* Header badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-start">
                    <span className="text-xs font-mono font-medium text-white/90 bg-slate-950/85 backdrop-blur-sm px-2.5 py-1 rounded-md border border-slate-700/60">
                      {project.category}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900/90 text-white text-xs font-semibold backdrop-blur-sm border border-slate-700">
                      <Eye className="w-3.5 h-3.5 text-cyan-400" />
                      View Project Details
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between">
                  <div>
                    <h2
                      onClick={() => onSelectProject(project)}
                      className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors cursor-pointer mb-3"
                    >
                      {project.title}
                    </h2>
                    <p className="text-sm text-slate-300 leading-relaxed mb-5 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 text-xs font-mono text-slate-300 bg-slate-800/80 rounded-md border border-slate-700/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions Row */}
                    {(() => {
                      const githubLink = (project.githubUrl || '').trim();
                      const isGithubAvailable = Boolean(githubLink && githubLink !== '#');
                      const demoLink = (project.demoUrl ?? project.liveUrl ?? '').trim();
                      const isDemoAvailable = Boolean(demoLink && demoLink !== '#');
                      const demoDisabledTooltip =
                        project.demoDisabledReason || 'Demo unavailable (company privacy)';

                      return (
                        <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-800">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                          >
                            <span>View Details</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>

                          <div className="flex items-center gap-2">
                            {isGithubAvailable ? (
                              <a
                                href={githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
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
                                className="p-2 rounded-lg text-slate-300 bg-slate-800 border border-slate-700 opacity-40 cursor-not-allowed"
                              >
                                <Github className="w-4 h-4" />
                              </button>
                            )}

                            {isDemoAvailable ? (
                              <a
                                href={demoLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg text-white bg-cyan-600 hover:bg-cyan-500 transition-colors shadow-sm"
                              >
                                <span>Live Demo</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            ) : (
                              <button
                                type="button"
                                disabled
                                aria-disabled="true"
                                title={demoDisabledTooltip}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg text-white bg-cyan-600 opacity-40 cursor-not-allowed shadow-sm"
                              >
                                <span>Live Demo</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty Search / Filter State */
          <div className="text-center py-20 p-8 rounded-2xl bg-slate-900/40 border border-dashed border-slate-800">
            <Layers className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-white mb-1">
              No matching projects found
            </h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto mb-4">
              No projects found matching "{searchQuery}" in category "{selectedCategory}".
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white transition-colors cursor-pointer"
            >
              Reset Search Filter
            </button>
          </div>
        )}

        {/* Bottom Banner */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-cyan-950/20 to-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">
              Interested in Collaborating on a New Project?
            </h3>
            <p className="text-sm text-slate-400">
              I'm always open to discussing web app ideas, career opportunities, or technical collaborations.
            </p>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer shadow-md"
          >
            Contact Me on Home
          </button>
        </div>
      </main>
    </div>
  );
};
