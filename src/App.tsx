import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { ProjectsCarousel } from './components/ProjectsCarousel';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { ProjectCatalogPage } from './components/ProjectCatalogPage';
import { CVModal } from './components/CVModal';
import { ScrollReveal } from './components/ScrollReveal';
import { ProjectItem } from './types/portfolio';
import { PROJECTS_DATA } from './data/portfolioData';

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      if (hash.startsWith('#/project/')) {
        const id = hash.replace('#/project/', '');
        if (PROJECTS_DATA.some((p) => p.id === id)) {
          return id;
        }
      }
    }
    return null;
  });

  const [isCatalogOpen, setIsCatalogOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.location.hash === '#/catalog';
    }
    return false;
  });

  const [isCVOpen, setIsCVOpen] = useState(false);

  // Enforce pure permanent dark mode
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  // Sync hash changes (Browser Back / Forward buttons)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/project/')) {
        const id = hash.replace('#/project/', '');
        if (PROJECTS_DATA.some((p) => p.id === id)) {
          setActiveProjectId(id);
          setIsCatalogOpen(false);
          return;
        }
      } else if (hash === '#/catalog') {
        setIsCatalogOpen(true);
        setActiveProjectId(null);
        return;
      }
      setActiveProjectId(null);
      setIsCatalogOpen(false);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setActiveProjectId(project.id);
    window.location.hash = `#/project/${project.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectOtherProject = useCallback((projectId: string) => {
    setActiveProjectId(projectId);
    window.location.hash = `#/project/${projectId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenCatalog = useCallback(() => {
    setIsCatalogOpen(true);
    setActiveProjectId(null);
    window.location.hash = '#/catalog';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToPortfolio = useCallback(() => {
    setActiveProjectId(null);
    setIsCatalogOpen(false);
    window.location.hash = '#projects';
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  }, []);

  const handleNavigateSection = useCallback((href: string) => {
    setActiveProjectId(null);
    setIsCatalogOpen(false);
    window.location.hash = href;
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  }, []);

  const handleViewProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeProject = activeProjectId
    ? PROJECTS_DATA.find((p) => p.id === activeProjectId) || null
    : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300 font-sans antialiased">
      {/* 1. Full Dedicated Project Case Study Page */}
      {activeProject ? (
        <>
          <Navbar
            onOpenCV={() => setIsCVOpen(true)}
            onNavigateSection={handleNavigateSection}
          />
          <ProjectDetailPage
            project={activeProject}
            onBack={isCatalogOpen ? handleOpenCatalog : handleBackToPortfolio}
            onSelectOtherProject={handleSelectOtherProject}
          />
          <Footer />
        </>
      ) : isCatalogOpen ? (
        /* 2. Full Dedicated Project Catalog / Archive Page */
        <>
          <Navbar
            onOpenCV={() => setIsCVOpen(true)}
            onNavigateSection={handleNavigateSection}
          />
          <ProjectCatalogPage
            onBack={handleBackToPortfolio}
            onSelectProject={handleSelectProject}
          />
          <Footer />
        </>
      ) : (
        /* 3. Main Single-Page Portfolio */
        <>
          {/* Top Bar Contract (Permanent Dark Mode) */}
          <Navbar
            onOpenCV={() => setIsCVOpen(true)}
            onNavigateSection={handleNavigateSection}
          />

          {/* Main Content Sections */}
          <main className="flex-grow">
            {/* 1. Hero Section (Immediate Viewport Presence) */}
            <Hero
              onOpenCV={() => setIsCVOpen(true)}
              onViewProjects={handleViewProjects}
            />

            {/* 2. About Me (Fade-in on Scroll Reveal) */}
            <ScrollReveal delay={50}>
              <About />
            </ScrollReveal>

            {/* 3. Skills & Tools (Fade-in on Scroll Reveal) */}
            <ScrollReveal delay={50}>
              <Skills />
            </ScrollReveal>

            {/* 4. Projects Showcase (Infinite Auto-scroll & Drag Carousel + Show All Button) */}
            <ScrollReveal delay={50}>
              <ProjectsCarousel
                onSelectProject={handleSelectProject}
                onShowAll={handleOpenCatalog}
              />
            </ScrollReveal>

            {/* 5. Career / Experience (Vertical Timeline Milestone + Scroll Reveal) */}
            <ScrollReveal delay={50}>
              <ExperienceTimeline />
            </ScrollReveal>

            {/* 6. Reach Out (Let's Connect + Scroll Reveal) */}
            <ScrollReveal delay={50}>
              <ContactSection />
            </ScrollReveal>
          </main>

          {/* 7. Footer */}
          <Footer />
        </>
      )}

      {/* Interactive Curriculum Vitae Modal */}
      <CVModal
        isOpen={isCVOpen}
        onClose={() => setIsCVOpen(false)}
      />
    </div>
  );
}
