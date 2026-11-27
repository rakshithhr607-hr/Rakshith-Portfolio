import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, CheckCircle, BookOpen } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';

export const EducationSection = () => {
  const { education } = usePortfolio();

  return (
    <section id="education" className="section-spacing relative overflow-hidden bg-[#09090B]">
      <div className="page-container relative z-10">
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141418] border border-[#27272A] text-emerald-400 text-xs font-mono uppercase tracking-wider mb-2.5">
            <GraduationCap size={13} />
            <span>Academic Foundations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-extrabold text-[#F4F4F5] tracking-tight">
            Academic <span className="text-emerald-400">Background</span>
          </h2>
          <p className="mt-2 text-[#A1A1AA] text-sm leading-relaxed">
            Rigorous engineering education and computer science fundamentals driving analytical thinking.
          </p>
        </div>

        <div className="max-w-3xl space-y-5">
          {education.map((item, idx) => (
            <motion.div
              key={item._id || idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="rounded-2xl p-5 sm:p-6 bg-[#141418] border border-[#27272A] border-l-4 border-l-emerald-500 hover:border-emerald-500/40 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-2.5">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#09090B] text-emerald-400 border border-emerald-500/30 mb-1.5">
                    {item.grade || '8.8 CGPA'}
                  </span>
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-[#F4F4F5]">
                    {item.degree}
                  </h3>
                  <h4 className="text-xs sm:text-sm font-mono text-emerald-400 mt-0.5">
                    {item.department}
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {item.institution}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-1.5 text-xs font-mono text-zinc-400">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#09090B] border border-[#27272A]">
                    <Calendar size={11} className="text-emerald-400" />
                    <span>
                      {item.startYear} – {item.endYear || 'Present'}
                    </span>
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
                <p className="text-[#A1A1AA] text-xs sm:text-sm leading-relaxed mb-3">
                  {item.description}
                </p>
              )}

              {item.highlights && item.highlights.length > 0 && (
                <div className="pt-3 border-t border-[#27272A]">
                  <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <BookOpen size={11} className="text-emerald-400" />
                    <span>Highlights & Key Coursework:</span>
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {item.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-1.5 text-xs font-mono text-zinc-300">
                        <CheckCircle size={12} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
