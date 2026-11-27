import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Github, Linkedin, ArrowUp } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';

export const Footer = () => {
  const { profile } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#27272A] bg-[#09090B] py-10 relative text-[#A1A1AA]">
      <div className="page-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Logo & Description */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="text-base sm:text-lg font-heading font-bold tracking-tight text-[#F4F4F5] flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{profile?.name || 'Rakshith H R'}</span>
            </a>
            <p className="text-xs font-mono text-zinc-400 mt-1 max-w-sm">
              Full Stack Developer & Information Science Engineering Student @ AJIET Mangalore.
            </p>
          </div>

          {/* Social Links, Admin, & Scroll to top */}
          <div className="flex items-center gap-2.5">
            {profile?.socialLinks?.github && (
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[#141418] hover:bg-[#1C1C22] text-zinc-400 hover:text-white border border-[#27272A] transition-colors"
                aria-label="GitHub"
              >
                <Github size={15} />
              </a>
            )}
            {profile?.socialLinks?.linkedin && (
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[#141418] hover:bg-[#1C1C22] text-zinc-400 hover:text-emerald-400 border border-[#27272A] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={15} />
              </a>
            )}

            {/* Admin Portal link */}
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono text-zinc-400 hover:text-white bg-[#141418] border border-[#27272A] hover:border-zinc-700 transition-colors"
              title="Admin Dashboard Portal"
            >
              <Shield size={12} />
              <span>Admin</span>
            </Link>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-[#141418] hover:bg-[#1C1C22] text-zinc-400 hover:text-white border border-[#27272A] transition-colors"
              aria-label="Scroll to Top"
              title="Back to Top"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-[#1C1C22] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-400 gap-3">
          <p>© {new Date().getFullYear()} Rakshith H R. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Signal Emerald Dark • Anti-Gravity Active</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
