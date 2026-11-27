import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle, ExternalLink, Award } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import api from '../services/api.js';

export const ExperienceSection = () => {
  const { experience } = usePortfolio();

  return (
    <section id="experience" className="section-spacing relative overflow-hidden bg-[#09090B]">
      <div className="page-container relative z-10">
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141418] border border-[#27272A] text-emerald-400 text-xs font-mono uppercase tracking-wider mb-2.5">
            <Briefcase size={13} />
            <span>Practical Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-extrabold text-[#F4F4F5] tracking-tight">
            Work Experience & <span className="text-emerald-400">Internships</span>
          </h2>
          <p className="mt-2 text-[#A1A1AA] text-sm leading-relaxed">
            Hands-on software development engagements contributing to production systems.
          </p>
        </div>

        <div className="max-w-3xl space-y-5">
          {experience.map((item, idx) => {
            const certUrl = item.certificateUrl ? api.getFileUrl(item.certificateUrl) : null;

            return (
              <motion.div
                key={item._id || idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="rounded-2xl p-5 sm:p-6 bg-[#141418] border border-[#27272A] hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 mb-2.5">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono bg-[#09090B] text-emerald-400 border border-emerald-500/30 mb-1.5">
                      {item.company}
                    </span>
                    <h3 className="text-lg sm:text-xl font-heading font-bold text-[#F4F4F5]">
                      {item.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-1.5 text-xs font-mono text-zinc-400">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#09090B] border border-[#27272A]">
                      <Calendar size={11} className="text-emerald-400" />
                      <span>{item.duration}</span>
                    </div>
                    {item.location && (
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#09090B] border border-[#27272A]">
                        <MapPin size={11} className="text-zinc-400" />
                        <span>{item.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                {item.description && (
                  <p className="text-[#A1A1AA] text-xs sm:text-sm leading-relaxed mb-3">{item.description}</p>
                )}

                {item.achievements && item.achievements.length > 0 && (
                  <div className="space-y-1 mb-3">
                    <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                      Key Contributions:
                    </p>
                    <ul className="space-y-1">
                      {item.achievements.map((ach, aIdx) => (
                        <li key={aIdx} className="flex items-start gap-2 text-xs text-zinc-300 font-mono">
                          <CheckCircle size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-3 border-t border-[#27272A] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies &&
                      item.technologies.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#09090B] text-zinc-300 border border-[#27272A]"
                        >
                          {t}
                        </span>
                      ))}
                  </div>

                  {certUrl && (
                    <a
                      href={certUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <Award size={12} />
                      <span>Credential</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
