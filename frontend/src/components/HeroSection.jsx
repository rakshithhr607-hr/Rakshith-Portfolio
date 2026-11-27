import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Zap,
  Github,
  Linkedin,
  Terminal,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import { usePhysics } from '../context/PhysicsContext.jsx';
import api from '../services/api.js';

// Floating tech badges config for hero right side
const heroFloatingTech = [
  { id: 'tech-react', label: 'React', color: '#61DAFB', pos: '-top-3 left-4', mass: 1 },
  { id: 'tech-node', label: 'Node.js', color: '#68A063', pos: 'top-12 -right-4', mass: 1.1 },
  { id: 'tech-python', label: 'Python', color: '#3776AB', pos: 'bottom-20 -left-6', mass: 1.2 },
  { id: 'tech-java', label: 'Java', color: '#ED8B00', pos: 'bottom-4 -right-2', mass: 1.3 },
  { id: 'tech-mongo', label: 'MongoDB', color: '#13AA52', pos: '-bottom-4 left-16', mass: 0.9 },
];

const ROLES = [
  'Engineering Student',
  'Problem Solver',
  'Full Stack Developer',
  'AI Enthusiast',
];

export const HeroSection = () => {
  const { profile, projects, skills } = usePortfolio();
  const { registerElement, unregisterElement, isZeroG, toggleZeroG, triggerImpulse } = usePhysics();

  // Typewriter effect state
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Check prefers-reduced-motion
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCurrentText(ROLES[roleIndex]);
      return;
    }

    const targetRole = ROLES[roleIndex];
    let timeout;

    if (!isDeleting) {
      if (currentText === targetRole) {
        // Completed typing: pause before starting to delete
        timeout = setTimeout(() => setIsDeleting(true), 1800);
      } else {
        // Typing forward character by character
        timeout = setTimeout(() => {
          setCurrentText(targetRole.slice(0, currentText.length + 1));
        }, 75);
      }
    } else {
      if (currentText === '') {
        // Completed deleting: advance to next role
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      } else {
        // Deleting backward character by character
        timeout = setTimeout(() => {
          setCurrentText(targetRole.slice(0, currentText.length - 1));
        }, 40);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, roleIndex, prefersReducedMotion]);

  const profileImageUrl = profile?.profileImage
    ? api.getFileUrl(profile.profileImage)
    : 'https://res.cloudinary.com/rjlmjbek/image/upload/v1795789108/profile_pics/thvkmocqv7gfq7l0ptxf.jpg';

  const badgeRefs = useRef({});

  useEffect(() => {
    heroFloatingTech.forEach((tech) => {
      const el = badgeRefs.current[tech.id];
      if (el) {
        registerElement(tech.id, el, { mass: tech.mass, maxDistance: 110 });
      }
    });

    return () => {
      heroFloatingTech.forEach((tech) => unregisterElement(tech.id));
    };
  }, [registerElement, unregisterElement]);

  const projectCount = projects?.length || 10;
  const skillCount = skills?.length || 20;

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-[#09090B]"
    >
      {/* Background emerald radial blur */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-emerald-500/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(244, 244, 245, 0.4) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="page-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: 58% on Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5 text-center lg:text-left"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141418] border border-[#27272A] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-mono text-[#F4F4F5]">
                Available for Software Engineering Roles & Internships
              </span>
            </div>

            {/* Greeting & Name Heading */}
            <div className="space-y-1">
              <p className="text-sm sm:text-base font-mono font-medium text-emerald-400 tracking-wide">
                Hi there, I am
              </p>
              <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-heading font-extrabold tracking-tight text-[#F4F4F5] leading-[1.08]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4F4F5] via-emerald-200 to-emerald-400">
                  Rakshith H R
                </span>
              </h1>
            </div>

            {/* Animated Professional Introduction: Build as [animated role] */}
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xl sm:text-2xl lg:text-3xl font-heading font-semibold text-[#F4F4F5] min-h-[40px]">
              <span className="text-[#A1A1AA] shrink-0">Build as</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 font-mono font-bold tracking-tight inline-flex items-center">
                {currentText}
                <span className="inline-block w-[2.5px] h-6 sm:h-7 lg:h-8 bg-cyan-400 ml-1 animate-pulse" />
              </span>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl leading-relaxed mx-auto lg:mx-0">
              Full-stack developer and engineering student passionate about building modern web applications, reliable APIs, and clean user interfaces.
            </p>

            {/* Hero CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-black bg-emerald-500 hover:bg-emerald-400 shadow-md shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore Projects</span>
                <ArrowRight size={15} />
              </a>

              <button
                onClick={() => {
                  if (!isZeroG) {
                    toggleZeroG();
                  } else {
                    triggerImpulse();
                  }
                }}
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-mono font-medium border transition-all duration-150 hover:scale-[1.02] active:scale-[0.98] ${
                  isZeroG
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40 shadow-sm'
                    : 'bg-[#141418] text-[#F4F4F5] border-[#27272A] hover:border-emerald-500/30 hover:bg-[#1C1C22]'
                }`}
              >
                <Zap size={15} className={isZeroG ? 'text-emerald-400 fill-current' : 'text-zinc-400'} />
                <span>{isZeroG ? 'Floating Impulse' : 'Activate Floating Mode'}</span>
              </button>

              {/* Social Icons */}
              <div className="flex items-center gap-2 pl-1">
                {profile?.socialLinks?.github && (
                  <a
                    href={profile.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-[#141418] hover:bg-[#1C1C22] text-[#A1A1AA] hover:text-[#F4F4F5] border border-[#27272A] hover:border-emerald-500/40 transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <Github size={17} />
                  </a>
                )}
                {profile?.socialLinks?.linkedin && (
                  <a
                    href={profile.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-[#141418] hover:bg-[#1C1C22] text-[#A1A1AA] hover:text-[#F4F4F5] border border-[#27272A] hover:border-emerald-500/40 transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin size={17} />
                  </a>
                )}
              </div>
            </div>

            {/* Compact Terminal Status Bar */}
            <div className="pt-2 max-w-lg mx-auto lg:mx-0">
              <div className="bg-[#141418] rounded-xl border border-[#27272A] p-2.5 text-xs font-mono text-[#A1A1AA] flex flex-wrap items-center justify-between gap-2 shadow-inner">
                <div className="flex items-center gap-2 text-emerald-400">
                  <Terminal size={13} />
                  <span className="text-[#F4F4F5]">rakshith@portfolio:~$</span>
                  <span className="text-emerald-400">status --ready</span>
                </div>
                <div className="flex items-center gap-2.5 text-[11px] text-zinc-400">
                  <span>Projects: <strong className="text-zinc-200">{projectCount}+</strong></span>
                  <span className="text-zinc-600">|</span>
                  <span>Skills: <strong className="text-zinc-200">{skillCount}+</strong></span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 42% on Desktop — Prominent Portrait & Controlled Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center relative select-none"
          >
            <div className="relative w-72 sm:w-80 aspect-[4/5] rounded-3xl p-3 bg-[#141418] border border-[#27272A] shadow-2xl group">
              {/* Radial emerald glow behind card */}
              <div className="absolute inset-0 bg-emerald-500/15 rounded-3xl blur-2xl -z-10 group-hover:bg-emerald-500/25 transition-all duration-300" />

              {/* Inner frame containing real profile picture */}
              <div className="w-full h-full rounded-2xl overflow-hidden bg-[#09090B] relative">
                <img
                  src={profileImageUrl}
                  alt={profile?.name || 'Rakshith H R'}
                  className="w-full h-full object-cover object-top contrast-105 group-hover:contrast-110 transition-all duration-300"
                  onError={(e) => {
                    e.currentTarget.src = 'https://res.cloudinary.com/rjlmjbek/image/upload/v1795789108/profile_pics/thvkmocqv7gfq7l0ptxf.jpg';
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-50" />

                <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2 rounded-xl bg-[#09090B]/85 backdrop-blur-md border border-[#27272A]">
                  <p className="text-xs font-mono font-bold text-[#F4F4F5] truncate">
                    {profile?.name || 'Rakshith H R'}
                  </p>
                  <p className="text-[10px] font-mono text-emerald-400">
                    B.E. Information Science • AJIET
                  </p>
                </div>
              </div>

              {/* Floating Technology Badges */}
              {heroFloatingTech.map((tech) => (
                <div
                  key={tech.id}
                  ref={(el) => (badgeRefs.current[tech.id] = el)}
                  className={`absolute ${tech.pos} floating-physics-element z-20 hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#141418]/95 border border-[#27272A] shadow-md backdrop-blur-md hover:border-emerald-500/40 transition-colors`}
                  style={{ willChange: 'transform' }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: tech.color }}
                  />
                  <span className="text-[11px] font-mono font-medium text-[#F4F4F5]">
                    {tech.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
