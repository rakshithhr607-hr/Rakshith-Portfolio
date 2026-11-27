import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  Download,
  RotateCcw,
  Magnet,
  Zap,
  Menu,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import { usePhysics } from '../context/PhysicsContext.jsx';
import api from '../services/api.js';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Stack', href: '#skills' },
  { name: 'Work', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const { profile } = usePortfolio();
  const {
    isZeroG,
    toggleZeroG,
    forceMode,
    setForceMode,
    resetLayout,
    triggerImpulse,
  } = usePhysics();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['about', 'skills', 'projects', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-250 h-[72px] flex items-center ${
        scrolled
          ? 'bg-[#09090B]/90 backdrop-blur-md border-b border-[#27272A] shadow-md shadow-black/50'
          : 'bg-[#09090B]/40 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="page-container flex items-center justify-between">
        {/* Brand Left: Rakshith with compact glowing emerald live indicator */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group text-base sm:text-lg font-heading font-bold tracking-tight shrink-0"
        >
          <div className="relative flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="absolute w-3.5 h-3.5 rounded-full bg-emerald-500/30 animate-ping" />
          </div>
          <span className="text-[#F4F4F5] group-hover:text-emerald-400 transition-colors">
            Rakshith
          </span>
        </a>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-1 bg-[#141418] px-2.5 py-1 rounded-full border border-[#27272A]">
          {navLinks.map((link) => {
            const targetId = link.href.substring(1);
            const isActive = activeSection === targetId;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3.5 py-1 rounded-full text-xs font-mono transition-all duration-150 ${
                  isActive
                    ? 'bg-[#1C1C22] text-white border border-emerald-500/40 font-semibold'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Right: Zero-G Controls & Compact Action Buttons */}
        <div className="hidden sm:flex items-center gap-2">
          {/* Zero-G Toggle Group */}
          <div className="flex items-center gap-1 bg-[#141418] border border-[#27272A] p-0.5 rounded-xl">
            <button
              onClick={toggleZeroG}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono transition-colors ${
                isZeroG
                  ? 'bg-emerald-500 text-black font-bold shadow-sm shadow-emerald-500/30'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
              title={isZeroG ? 'Disable Zero-G Mode' : 'Enable Zero-G Mode'}
            >
              <Zap size={12} className={isZeroG ? 'text-black fill-current' : 'text-emerald-400'} />
              <span>0-G {isZeroG ? 'ON' : 'OFF'}</span>
            </button>

            {isZeroG && (
              <>
                <button
                  onClick={() =>
                    setForceMode(forceMode === 'repulsor' ? 'attractor' : 'repulsor')
                  }
                  className="flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono text-[#A1A1AA] hover:text-white bg-[#1C1C22]"
                  title={`Mode: ${forceMode}. Click to switch.`}
                >
                  <Magnet size={11} className={forceMode === 'attractor' ? 'text-emerald-400' : 'text-zinc-400'} />
                  <span className="capitalize">{forceMode}</span>
                </button>

                <button
                  onClick={triggerImpulse}
                  className="px-2 py-1 rounded-lg text-[11px] font-mono text-emerald-400 hover:bg-[#1C1C22]"
                  title="Apply Zero-G Impulse"
                >
                  Impulse
                </button>
              </>
            )}

            <button
              onClick={resetLayout}
              className="p-1 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-[#1C1C22] transition-colors"
              title="Reset Layout"
              aria-label="Reset Layout"
            >
              <RotateCcw size={12} />
            </button>
          </div>

          {/* Compact Resume Button */}
          <a
            href={api.resume.getDownloadUrl()}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono text-[#F4F4F5] bg-[#141418] hover:bg-[#1C1C22] border border-[#27272A] hover:border-emerald-500/40 transition-colors"
          >
            <Download size={12} className="text-emerald-400" />
            <span>CV</span>
          </a>

          {/* Admin Entry */}
          <Link
            to="/admin"
            className="p-2 rounded-xl text-zinc-400 hover:text-white bg-[#141418] border border-[#27272A] hover:border-zinc-700 transition-colors"
            title="Admin Portal"
            aria-label="Admin Portal"
          >
            <Shield size={13} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleZeroG}
            className={`px-2 py-1 rounded-lg text-xs font-mono border ${
              isZeroG
                ? 'bg-emerald-500 text-black border-emerald-400 font-bold'
                : 'bg-[#141418] text-zinc-400 border-[#27272A]'
            }`}
          >
            0G {isZeroG ? 'ON' : 'OFF'}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl bg-[#141418] text-[#A1A1AA] hover:text-white border border-[#27272A]"
            aria-label="Toggle Navigation"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-[72px] left-0 right-0 bg-[#09090B]/98 border-b border-[#27272A] px-5 py-4 space-y-3 backdrop-blur-xl shadow-xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3 py-2 rounded-lg text-sm font-mono text-[#A1A1AA] hover:text-white hover:bg-[#141418]"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#27272A] flex items-center justify-between">
            <button
              onClick={resetLayout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#141418] text-zinc-300 border border-[#27272A]"
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
            <a
              href={api.resume.getDownloadUrl()}
              download
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#141418] text-emerald-400 border border-[#27272A]"
            >
              <Download size={12} />
              <span>Resume</span>
            </a>
            <Link
              to="/admin"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#141418] text-zinc-400 border border-[#27272A]"
            >
              <Shield size={12} />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
