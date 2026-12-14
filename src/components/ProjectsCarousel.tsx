import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ProjectItem } from '../types/portfolio';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ChevronLeft, ChevronRight, Github, ExternalLink, LayoutGrid, Eye, Sparkles } from 'lucide-react';

interface ProjectsCarouselProps {
  onSelectProject: (project: ProjectItem) => void;
  onShowAll: () => void;
}

export const ProjectsCarousel: React.FC<ProjectsCarouselProps> = ({ onSelectProject, onShowAll }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);
  const isMouseDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollStartRef = useRef(0);
  const hasDraggedRef = useRef(false);
  const animationFrameIdRef = useRef<number | null>(null);
  const singleSetWidthRef = useRef<number>(0);

  // Triple set for seamless infinite looping
  const triplicatedProjects = [
    ...PROJECTS_DATA.map((p) => ({ ...p, uniqueKey: `${p.id}-set0` })),
    ...PROJECTS_DATA.map((p) => ({ ...p, uniqueKey: `${p.id}-set1` })),
    ...PROJECTS_DATA.map((p) => ({ ...p, uniqueKey: `${p.id}-set2` })),
  ];

  // Measure one full set of items
  const measureSetWidth = useCallback(() => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const cards = container.querySelectorAll<HTMLElement>('.project-card');
    if (cards.length >= PROJECTS_DATA.length * 2 && cards[0] && cards[PROJECTS_DATA.length]) {
      const setWidth = cards[PROJECTS_DATA.length].offsetLeft - cards[0].offsetLeft;
      if (setWidth > 0) {
        singleSetWidthRef.current = setWidth;
      }
    }
  }, []);

  useEffect(() => {
    measureSetWidth();
    // Start somewhere in the middle set for bidirectional smoothness
    if (carouselRef.current && singleSetWidthRef.current > 0) {
      carouselRef.current.scrollLeft = singleSetWidthRef.current;
    }
    const handleResize = () => measureSetWidth();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [measureSetWidth]);

  // Continuous infinite auto-scroll animation loop (moving towards the left)
  useEffect(() => {
    const scrollStep = () => {
      if (carouselRef.current && singleSetWidthRef.current > 0) {
        const container = carouselRef.current;

        // Auto-scroll continuously, pause automatically when hovered or dragging
        if (!isHovered && !isMouseDownRef.current) {
          container.scrollLeft += 0.9; // Smooth 60fps velocity

          // Infinite loop boundary check
          if (container.scrollLeft >= singleSetWidthRef.current * 2) {
            container.scrollLeft -= singleSetWidthRef.current;
          }
        }
      }
      animationFrameIdRef.current = requestAnimationFrame(scrollStep);
    };

    animationFrameIdRef.current = requestAnimationFrame(scrollStep);
    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [isHovered]);

  // Mouse Drag Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return;
    isMouseDownRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = e.pageX;
    scrollStartRef.current = carouselRef.current.scrollLeft;
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDownRef.current || !carouselRef.current) return;
    const deltaX = e.pageX - startXRef.current;
    if (Math.abs(deltaX) > 6) {
      hasDraggedRef.current = true;
    }
    carouselRef.current.scrollLeft = scrollStartRef.current - deltaX;

    // Check wrapping boundaries during drag
    if (singleSetWidthRef.current > 0) {
      if (carouselRef.current.scrollLeft >= singleSetWidthRef.current * 2) {
        carouselRef.current.scrollLeft -= singleSetWidthRef.current;
        scrollStartRef.current -= singleSetWidthRef.current;
      } else if (carouselRef.current.scrollLeft <= singleSetWidthRef.current * 0.2) {
        carouselRef.current.scrollLeft += singleSetWidthRef.current;
        scrollStartRef.current += singleSetWidthRef.current;
      }
    }
  };

  const handleMouseUp = () => {
    isMouseDownRef.current = false;
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    if (isMouseDownRef.current) {
      isMouseDownRef.current = false;
      setIsDragging(false);
    }
    setIsHovered(false);
  };

  // Touch Swipe Handlers (Mobile)
  const touchStartXRef = useRef(0);
  const touchScrollStartRef = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!carouselRef.current) return;
    isMouseDownRef.current = true;
    hasDraggedRef.current = false;
    touchStartXRef.current = e.touches[0].pageX;
    touchScrollStartRef.current = carouselRef.current.scrollLeft;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isMouseDownRef.current || !carouselRef.current) return;
    const deltaX = e.touches[0].pageX - touchStartXRef.current;
    if (Math.abs(deltaX) > 6) {
      hasDraggedRef.current = true;
    }
    carouselRef.current.scrollLeft = touchScrollStartRef.current - deltaX;
  };

  const handleTouchEnd = () => {
    isMouseDownRef.current = false;
  };

  // Nudge Left / Right Buttons
  const handleNudge = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const card = carouselRef.current.querySelector<HTMLElement>('.project-card');
    const step = (card?.offsetWidth || 480) + 24;
    carouselRef.current.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="projects" className="py-20 md:py-28 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-cyan-400 mb-2 font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              03. Project
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Projects Showcase
            </h2>
          </div>

          {/* Carousel Controls with Show All Button */}
          <div className="flex items-center gap-2.5">
            {/* Show All / Katalog Button */}
            <button
              type="button"
              onClick={onShowAll}
              className="inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl border border-cyan-500/40 bg-cyan-950/40 hover:bg-cyan-500/20 text-cyan-300 hover:text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-sm active:scale-95 whitespace-nowrap"
            >
              <LayoutGrid className="w-4 h-4 text-cyan-400" />
              <span>Show All</span>
            </button>

            {/* Prev button */}
            <button
              type="button"
              onClick={() => handleNudge('left')}
              aria-label="Scroll left"
              className="p-2.5 rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Next button */}
            <button
              type="button"
              onClick={() => handleNudge('right')}
              aria-label="Scroll right"
              className="p-2.5 rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Infinite Carousel Strip (Edge to Edge or Max-Width with gradient masks) */}
      <div className="relative w-full overflow-hidden">
        {/* Left & Right Subtle Fade Scrims for polished infinite illusion */}
        <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none z-10" />
        <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none z-10" />

        <div
          ref={carouselRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className={`flex gap-6 overflow-x-auto no-scrollbar py-4 px-4 sm:px-8 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {triplicatedProjects.map((project) => (
            <div
              key={project.uniqueKey}
              onClick={() => {
                if (!hasDraggedRef.current) {
                  onSelectProject(project);
                }
              }}
              className="project-card flex-none w-[85vw] sm:w-[460px] lg:w-[500px] rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:border-cyan-500/50 hover:shadow-cyan-950/20 cursor-pointer"
            >
              {/* Media Slot */}
              <div className="relative aspect-[16/9] w-full bg-slate-950 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-500 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />

                {/* Top overlay metadata */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-start">
                  <span className="text-xs font-mono font-medium text-white/90 bg-slate-950/85 backdrop-blur-sm px-2.5 py-1 rounded-md border border-slate-700/60">
                    {project.category}
                  </span>
                </div>

                {/* Inspect button overlay */}
                <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900/90 text-white text-xs font-semibold backdrop-blur-sm border border-slate-700">
                    <Eye className="w-3.5 h-3.5 text-cyan-400" />
                    View Project Details
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech stack */}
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

                  {/* Actions / Card Footer */}
                  {(() => {
                    const githubLink = (project.githubUrl || '').trim();
                    const isGithubAvailable = Boolean(githubLink && githubLink !== '#');
                    const demoLink = (project.demoUrl ?? project.liveUrl ?? '').trim();
                    const isDemoAvailable = Boolean(demoLink && demoLink !== '#');
                    const demoDisabledTooltip =
                      project.demoDisabledReason || 'Demo unavailable (company privacy)';

                    return (
                      <div
                        className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 pt-4 border-t border-slate-800"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* LEFT - "Detail" button (secondary) */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!hasDraggedRef.current) {
                              onSelectProject(project);
                            }
                          }}
                          className="h-11 sm:h-10 px-4 rounded-lg inline-flex items-center justify-center gap-2 text-sm font-medium border border-cyan-400/40 text-cyan-300 bg-cyan-400/5 hover:bg-cyan-400/15 hover:border-cyan-300 transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 active:scale-[0.98] cursor-pointer w-full sm:w-auto"
                        >
                          <Eye className="w-4 h-4 shrink-0" />
                          <span>Detail</span>
                        </button>

                        {/* RIGHT - two buttons with gap-2 */}
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          {/* 1. GitHub (tertiary) */}
                          {isGithubAvailable ? (
                            <a
                              href={githubLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (hasDraggedRef.current) e.preventDefault();
                              }}
                              className="w-11 h-11 sm:w-10 sm:h-10 shrink-0 rounded-lg inline-flex items-center justify-center border border-white/15 text-slate-300 hover:text-white hover:bg-white/10 transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 active:scale-[0.98]"
                              title={`View source code for ${project.title} on GitHub`}
                              aria-label={`View source code for ${project.title} on GitHub`}
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              disabled
                              aria-disabled="true"
                              title="Private repo"
                              aria-label={`View source code for ${project.title} on GitHub (Private repo)`}
                              onClick={(e) => e.stopPropagation()}
                              className="w-11 h-11 sm:w-10 sm:h-10 shrink-0 rounded-lg inline-flex items-center justify-center border border-white/15 text-slate-300 opacity-40 cursor-not-allowed transition duration-200"
                            >
                              <Github className="w-4 h-4" />
                            </button>
                          )}

                          {/* 2. Demo (primary) */}
                          {isDemoAvailable ? (
                            <a
                              href={demoLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (hasDraggedRef.current) e.preventDefault();
                              }}
                              className="h-11 sm:h-10 px-4 rounded-lg inline-flex items-center justify-center gap-2 text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-500 hover:brightness-110 transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 active:scale-[0.98] flex-1 sm:flex-initial"
                              title={`Open live demo for ${project.title}`}
                            >
                              <span>Demo</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              disabled
                              aria-disabled="true"
                              title={demoDisabledTooltip}
                              aria-label={`${project.title}: ${demoDisabledTooltip}`}
                              onClick={(e) => e.stopPropagation()}
                              className="h-11 sm:h-10 px-4 rounded-lg inline-flex items-center justify-center gap-2 text-sm font-medium text-white bg-cyan-600 opacity-40 cursor-not-allowed transition duration-200 flex-1 sm:flex-initial"
                            >
                              <span>Demo</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
