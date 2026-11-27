import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Code,
  Terminal,
  Coffee,
  FileCode,
  Braces,
  Globe,
  Palette,
  Atom,
  Server,
  Database,
  Cpu,
  Zap,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import { usePhysics } from '../context/PhysicsContext.jsx';

// Icon resolver helper with emerald accent tones
const getSkillIcon = (name, iconName) => {
  const normalized = (name || '').toLowerCase();
  if (normalized.includes('react')) return <Atom size={18} className="text-emerald-400" />;
  if (normalized.includes('node')) return <Server size={18} className="text-emerald-400" />;
  if (normalized.includes('mongo')) return <Database size={18} className="text-emerald-400" />;
  if (normalized.includes('python')) return <FileCode size={18} className="text-teal-400" />;
  if (normalized.includes('javascript') || normalized === 'js')
    return <Braces size={18} className="text-emerald-300" />;
  if (normalized === 'java') return <Coffee size={18} className="text-emerald-400" />;
  if (normalized === 'c') return <Terminal size={18} className="text-teal-400" />;
  if (normalized.includes('html')) return <Globe size={18} className="text-emerald-400" />;
  if (normalized.includes('css')) return <Palette size={18} className="text-teal-300" />;

  switch (iconName) {
    case 'Terminal':
      return <Terminal size={18} className="text-teal-400" />;
    case 'Coffee':
      return <Coffee size={18} className="text-emerald-400" />;
    case 'FileCode':
      return <FileCode size={18} className="text-teal-400" />;
    case 'Braces':
      return <Braces size={18} className="text-emerald-300" />;
    case 'Globe':
      return <Globe size={18} className="text-emerald-400" />;
    case 'Palette':
      return <Palette size={18} className="text-teal-300" />;
    case 'Atom':
      return <Atom size={18} className="text-emerald-400" />;
    case 'Server':
      return <Server size={18} className="text-emerald-400" />;
    case 'Database':
      return <Database size={18} className="text-emerald-400" />;
    default:
      return <Code size={18} className="text-emerald-400" />;
  }
};

export const SkillsSection = () => {
  const { skills } = usePortfolio();
  const { registerElement, unregisterElement, isZeroG } = usePhysics();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const pillRefs = useRef({});

  const categories = useMemo(() => {
    const set = new Set(['All']);
    skills.forEach((s) => {
      if (s.category) set.add(s.category);
    });
    return Array.from(set);
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return skills;
    return skills.filter((s) => s.category === selectedCategory);
  }, [skills, selectedCategory]);

  useEffect(() => {
    filteredSkills.forEach((skill) => {
      const id = `skill-${skill._id || skill.name}`;
      const el = pillRefs.current[id];
      if (el) {
        registerElement(id, el, { mass: 0.8, maxDistance: 100, floatAmp: 8 });
      }
    });

    return () => {
      filteredSkills.forEach((skill) => {
        const id = `skill-${skill._id || skill.name}`;
        unregisterElement(id);
      });
    };
  }, [filteredSkills, registerElement, unregisterElement]);

  return (
    <section id="skills" className="section-spacing relative overflow-hidden bg-[#09090B]">
      <div className="page-container relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141418] border border-[#27272A] text-emerald-400 text-xs font-mono uppercase tracking-wider mb-2.5">
            <Cpu size={13} />
            <span>Interactive Tech Stack Matrix</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-extrabold text-[#F4F4F5] tracking-tight">
            Engineering & <span className="text-emerald-400">Technical Stack</span>
          </h2>
          <p className="mt-2 text-[#A1A1AA] text-sm leading-relaxed">
            All languages, frameworks, and database architectures deployed in production and academic engineering environments.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#1C1C22] text-[#F4F4F5] border border-emerald-500/40 font-semibold shadow-sm'
                  : 'bg-[#141418] text-[#A1A1AA] hover:text-[#F4F4F5] border border-[#27272A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Matrix of Rounded Skill Pills */}
        <div className="p-5 sm:p-7 rounded-2xl bg-[#141418] border border-[#27272A]">
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#27272A]">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
              {filteredSkills.length} Technologies in View
            </span>
            {isZeroG && (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                <Zap size={12} className="animate-pulse" />
                <span>Zero-G Active on Stack</span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {filteredSkills.map((skill) => {
              const pillId = `skill-${skill._id || skill.name}`;
              return (
                <div
                  key={pillId}
                  ref={(el) => (pillRefs.current[pillId] = el)}
                  className="floating-physics-element inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#09090B] border border-[#27272A] hover:border-emerald-500/50 hover:bg-[#1C1C22] transition-colors group shadow-sm select-none"
                  style={{ willChange: 'transform' }}
                >
                  <div className="p-1 rounded-md bg-[#141418] border border-[#27272A] group-hover:border-emerald-500/30 transition-colors">
                    {getSkillIcon(skill.name, skill.iconName)}
                  </div>
                  <div>
                    <span className="text-xs sm:text-sm font-mono font-medium text-[#F4F4F5] group-hover:text-emerald-400 transition-colors">
                      {skill.name}
                    </span>
                    {skill.category && (
                      <span className="hidden sm:inline-block ml-1.5 text-[10px] font-mono text-zinc-400">
                        • {skill.category}
                      </span>
                    )}
                  </div>
                  {skill.proficiency && (
                    <span className="text-[11px] font-mono text-emerald-400/90 font-semibold pl-1">
                      {skill.proficiency}%
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
