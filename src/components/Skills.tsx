import React, { useState, useMemo } from 'react';
import { SKILLS_DATA } from '../data/portfolioData';
import { SkillCategory } from '../types/portfolio';
import { Code2, Layout, Wrench, Bot, Search } from 'lucide-react';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { label: SkillCategory; icon: React.ReactNode }[] = [
    { label: 'All', icon: null },
    { label: 'Languages', icon: <Code2 className="w-3.5 h-3.5" /> },
    { label: 'Frameworks', icon: <Layout className="w-3.5 h-3.5" /> },
    { label: 'Tools', icon: <Wrench className="w-3.5 h-3.5" /> },
    { label: 'AI Tools', icon: <Bot className="w-3.5 h-3.5" /> },
  ];

  const filteredSkills = useMemo(() => {
    return SKILLS_DATA.filter((skill) => {
      const matchesCategory =
        selectedCategory === 'All' || skill.category === selectedCategory;
      const matchesSearch =
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.highlight.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="skills" className="py-20 md:py-28 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-cyan-400 mb-2 font-semibold">
              02. Stack
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Skills & Tools
            </h2>
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g. React, TypeScript)..."
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-slate-900 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 p-1.5 bg-slate-900/90 rounded-xl border border-slate-800/80 max-w-full overflow-x-auto no-scrollbar mb-8">
          {categories.map((cat) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => setSelectedCategory(cat.label)}
              className={`flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.label
                  ? 'bg-slate-800 text-white shadow-sm font-semibold border border-slate-700/60'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat.icon}
              <span>{cat.label === 'All' ? 'All Categories' : cat.label}</span>
              {selectedCategory === cat.label && (
                <span className="text-[10px] text-cyan-400 ml-1 font-mono">
                  ({cat.label === 'All' ? SKILLS_DATA.length : SKILLS_DATA.filter((s) => s.category === cat.label).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="p-5 rounded-xl bg-slate-900/50 border border-slate-800/90 hover:border-cyan-500/50 transition-all duration-200 hover:-translate-y-0.5 group flex flex-col justify-between"
            >
              <div>
                <div className="mb-2">
                  <h3 className="text-base font-semibold text-white group-hover:text-cyan-400 transition-colors">
                    {skill.name}
                  </h3>
                </div>

                {/* Clean unboxed metadata */}
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                  <span className="font-medium text-cyan-400">
                    {skill.category}
                  </span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {skill.highlight}
                </p>
              </div>
            </div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-16 p-8 rounded-xl bg-slate-900/40 border border-dashed border-slate-800">
            <p className="text-sm text-slate-400">
              No skills matched the keyword "{searchQuery}".
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-3 text-xs font-semibold text-cyan-400 hover:underline"
            >
              Reset Search Filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
