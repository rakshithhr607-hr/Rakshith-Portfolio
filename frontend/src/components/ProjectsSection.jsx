import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderGit2,
  ExternalLink,
  Github,
  Sparkles,
  Code2,
  CheckCircle,
  X,
  Cpu,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import api from '../services/api.js';

export const ProjectsSection = () => {
  const { projects } = usePortfolio();
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(() => {
    const set = new Set(['All']);
    projects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((p) => p.category === filter);
  }, [projects, filter]);

  return (
    <section id="projects" className="section-spacing relative overflow-hidden bg-[#09090B]">
      <div className="page-container relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141418] border border-[#27272A] text-emerald-400 text-xs font-mono uppercase tracking-wider mb-2.5">
            <FolderGit2 size={13} />
            <span>Selected Engineering Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-extrabold text-[#F4F4F5] tracking-tight">
            Production & Engineering <span className="text-emerald-400">Systems</span>
          </h2>
          <p className="mt-2 text-[#A1A1AA] text-sm leading-relaxed">
            Real full-stack web platforms and distributed applications engineered from concept to deployment.
          </p>
        </div>

        {/* Category Filter Tabs */}
        {categories.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors ${
                  filter === cat
                    ? 'bg-[#1C1C22] text-[#F4F4F5] border border-emerald-500/40 font-semibold shadow-sm'
                    : 'bg-[#141418] text-[#A1A1AA] hover:text-[#F4F4F5] border border-[#27272A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Responsive Grid: Two columns on desktop & tablet */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <AnimatePresence>
            {filteredProjects.map((project) => {
              const imageUrl = project.imageUrl
                ? api.getFileUrl(project.imageUrl)
                : null;

              return (
                <motion.div
                  key={project._id || project.title}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl bg-[#141418] border border-[#27272A] hover:border-emerald-500/40 transition-all duration-200 flex flex-col justify-between group overflow-hidden"
                >
                  {/* Compact Header / Visual Banner: height ~160px instead of oversized 240px */}
                  <div className="relative h-40 sm:h-44 w-full overflow-hidden bg-[#09090B] border-b border-[#27272A] shrink-0">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#141418] via-[#111115] to-[#09090B]">
                        <div className="w-10 h-10 rounded-xl bg-[#1C1C22] text-emerald-400 flex items-center justify-center mb-1.5 border border-[#27272A] group-hover:border-emerald-500/30 transition-colors">
                          <Code2 size={20} />
                        </div>
                        <h4 className="text-sm font-heading font-bold text-[#F4F4F5]">
                          {project.title}
                        </h4>
                        <p className="text-[10px] text-zinc-400 font-mono">
                          {project.category || 'Full-Stack Architecture'}
                        </p>
                      </div>
                    )}

                    {/* Featured & Category Badges */}
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#09090B]/90 backdrop-blur-md text-emerald-400 text-[10px] font-mono border border-emerald-500/30">
                          <Sparkles size={10} />
                          <span>Featured</span>
                        </span>
                      )}
                      {project.category && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#09090B]/90 backdrop-blur-md text-zinc-400 text-[10px] font-mono border border-[#27272A]">
                          {project.category}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-heading font-bold text-[#F4F4F5] group-hover:text-emerald-400 transition-colors">
                        {project.title}
                      </h3>

                      {project.tagline && (
                        <p className="text-xs font-mono text-emerald-400 mt-0.5">
                          {project.tagline}
                        </p>
                      )}

                      <p className="text-[#A1A1AA] text-xs sm:text-sm leading-relaxed mt-2 line-clamp-2">
                        {project.description}
                      </p>

                      {/* Tech stack tags */}
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {project.technologies.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#1C1C22] text-zinc-300 border border-[#27272A]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Card Actions: View Details & Links */}
                    <div className="pt-3 border-t border-[#27272A] flex items-center justify-between gap-2">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-emerald-400 hover:text-emerald-300 bg-[#1C1C22] hover:bg-[#27272A] transition-colors"
                      >
                        <Info size={13} />
                        <span>View Details</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-[#1C1C22] hover:bg-[#27272A] text-zinc-300 hover:text-white border border-[#27272A] transition-colors"
                            title="GitHub Repository"
                            aria-label="GitHub Repository"
                          >
                            <Github size={14} />
                          </a>
                        )}

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold text-black bg-emerald-500 hover:bg-emerald-400 transition-colors shadow-sm"
                            title="Live Demo"
                          >
                            <span>Live</span>
                            <ArrowUpRight size={12} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-xl bg-[#141418] border border-[#27272A] rounded-2xl shadow-2xl p-6 sm:p-7 overflow-y-auto max-h-[88vh]"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-1.5 rounded-lg bg-[#1C1C22] text-[#A1A1AA] hover:text-white border border-[#27272A] transition-colors"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>

              <div className="space-y-1 pr-8">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono border border-emerald-500/20">
                  <Cpu size={12} />
                  <span>Architecture & System Spec</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-[#F4F4F5] pt-1">
                  {selectedProject.title}
                </h3>
                {selectedProject.tagline && (
                  <p className="text-xs font-mono text-emerald-400">
                    {selectedProject.tagline}
                  </p>
                )}
              </div>

              <div className="mt-5 space-y-5 text-xs sm:text-sm text-[#A1A1AA]">
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Project Overview
                  </h4>
                  <p className="leading-relaxed text-[#F4F4F5]">
                    {selectedProject.description}
                  </p>
                </div>

                {selectedProject.technologies && selectedProject.technologies.length > 0 && (
                  <div>
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#1C1C22] text-emerald-300 border border-[#27272A]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-3.5 rounded-xl bg-[#09090B] border border-[#27272A] space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold">
                    <CheckCircle size={13} />
                    <span>Engineering Decisions</span>
                  </div>
                  <ul className="text-xs font-mono text-zinc-300 space-y-1 list-disc list-inside">
                    <li>Modular component structure with clear separation of UI and state.</li>
                    <li>Secure data access and API interaction backed by MongoDB Atlas.</li>
                    <li>Responsive layout optimized for performance and fast initial paint.</li>
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#27272A] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono text-white bg-[#1C1C22] hover:bg-[#27272A] border border-[#27272A] transition-colors"
                      >
                        <Github size={14} />
                        <span>Source Code</span>
                      </a>
                    )}
                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold text-black bg-emerald-500 hover:bg-emerald-400 transition-colors shadow-sm"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-3.5 py-2 rounded-xl text-xs font-mono text-zinc-400 hover:text-white bg-[#09090B] border border-[#27272A]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
