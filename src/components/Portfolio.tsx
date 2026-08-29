import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { ExternalLink, Info, ArrowUpRight } from 'lucide-react';

const categories = ['All', 'SaaS & B2B', 'Fintech', 'AI SaaS'] as const;

export const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeTab === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-b from-[#111113] via-[#16161a] to-[#111113] relative overflow-hidden">
      {/* Ambient gradient glow spots */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-l from-orange-500/10 via-[#fd6f00]/5 to-transparent rounded-full blur-3xl pointer-events-none -z-0"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-r from-amber-600/10 via-orange-600/5 to-transparent rounded-full blur-3xl pointer-events-none -z-0"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-orange-500/15 to-transparent border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Selected Works
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-neutral-100 to-neutral-300 bg-clip-text text-transparent tracking-tight mb-3">
            Portfolio
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Featured client websites and production platforms. Click any project card to open its live website.
          </p>
        </motion.div>

        {/* Filter Category Tabs (Pills) with gradient active state */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              id={`portfolio-tab-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2 rounded-md text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeTab === cat
                  ? 'bg-gradient-to-r from-[#fd6f00] via-[#ff7811] to-[#ea6200] text-white shadow-lg shadow-orange-950/50 ring-1 ring-orange-400/40'
                  : 'bg-[#1a1a1d] text-neutral-300 hover:bg-[#252529] hover:text-white border border-neutral-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* 3x2 Project Grid with Gradient Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 25 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative group flex flex-col justify-between bg-gradient-to-b from-[#1c1c20] via-[#161619] to-[#121214] hover:from-[#232328] hover:to-[#17171a] border border-neutral-800/90 hover:border-orange-500/40 rounded-2xl overflow-hidden p-3.5 sm:p-4 transition-all duration-300 shadow-xl hover:shadow-[0_10px_30px_-10px_rgba(253,111,0,0.25)] hover:-translate-y-1.5"
              >
                {/* Main Card Anchor (Clicking anywhere opens live project website) */}
                <a
                  id={`portfolio-card-${project.id}`}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex flex-col focus:outline-none"
                  title={`Open ${project.title} live website (${project.link})`}
                >
                  {/* Mockup Preview Container */}
                  <div className="w-full h-52 sm:h-56 rounded-xl overflow-hidden bg-[#121212] relative mb-4 border border-neutral-800/80">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95 group-hover:brightness-105"
                      referrerPolicy="no-referrer"
                    />

                    {/* Subtle dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-85 group-hover:opacity-60 transition-opacity"></div>

                    {/* Top Corner Badge */}
                    <div className="absolute top-3 left-3 bg-[#18181b]/90 backdrop-blur-md border border-neutral-700/60 px-2.5 py-1 rounded-md text-[11px] font-semibold text-neutral-200">
                      {project.techStack[0]}
                    </div>

                    {/* Live Link Badge (Top Right) */}
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-[#fd6f00] to-[#ea6200] text-white px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 shadow-lg group-hover:scale-105 transition-transform">
                      <span>Live Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>

                    {/* URL preview pill at bottom of image */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-neutral-300">
                      <span className="truncate text-[11px] font-mono text-neutral-400 group-hover:text-white transition-colors bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded border border-neutral-800">
                        {project.link.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                      </span>
                    </div>
                  </div>

                  {/* Card Footer: Title & Subtitle */}
                  <div className="px-1.5 pb-2 flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-white font-bold text-base sm:text-lg group-hover:text-[#fd6f00] transition-colors leading-tight flex items-center gap-1.5">
                        <span>{project.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#fd6f00]" />
                      </h3>
                      <p className="text-xs text-neutral-400 font-normal mt-0.5 line-clamp-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-medium text-neutral-400 group-hover:text-neutral-300 transition-colors">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </a>

                {/* Card Action Sub-bar */}
                <div className="pt-2 mt-1 border-t border-neutral-800/80 flex items-center justify-between px-1.5">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#fd6f00] hover:text-[#ff8826] font-medium flex items-center gap-1 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Visit {project.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
                  </a>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="text-xs text-neutral-400 hover:text-white flex items-center gap-1 px-2.5 py-1 rounded-md bg-neutral-800/80 hover:bg-neutral-700/80 transition cursor-pointer border border-neutral-700/50"
                    title="View project scope details"
                  >
                    <Info className="w-3 h-3 text-[#fd6f00]" />
                    <span>Details</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};


