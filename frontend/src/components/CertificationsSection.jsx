import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar, ShieldCheck } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import api from '../services/api.js';

export const CertificationsSection = () => {
  const { certifications } = usePortfolio();

  return (
    <section id="certifications" className="section-spacing relative overflow-hidden bg-[#09090B]">
      <div className="page-container relative z-10">
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141418] border border-[#27272A] text-emerald-400 text-xs font-mono uppercase tracking-wider mb-2.5">
            <Award size={13} />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-extrabold text-[#F4F4F5] tracking-tight">
            Licenses & <span className="text-emerald-400">Certifications</span>
          </h2>
          <p className="mt-2 text-[#A1A1AA] text-sm leading-relaxed">
            Validated certifications from national hackathons, cloud providers, and verified development programs.
          </p>
        </div>

        {/* 3 equal-width columns on desktop, 2 on tablet, 1 on mobile with stretch alignment */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {certifications.map((cert, idx) => {
            const certImg = cert.certificateImage ? api.getFileUrl(cert.certificateImage) : null;

            return (
              <motion.div
                key={cert._id || idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                className="rounded-2xl p-6 bg-[#141418] border border-[#27272A] hover:border-emerald-500/40 transition-colors flex flex-col h-full group"
              >
                {/* 1. Top row: Icon on left, Date badge on right */}
                <div className="flex items-start justify-between gap-2 mb-3.5">
                  <div className="p-2.5 rounded-xl bg-[#09090B] text-emerald-400 border border-[#27272A] group-hover:border-emerald-500/30 transition-colors shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  {cert.issueDate ? (
                    <span className="flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#09090B] text-zinc-400 border border-[#27272A] shrink-0">
                      <Calendar size={11} className="text-emerald-400" />
                      <span>{cert.issueDate}</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#09090B] text-zinc-500 border border-[#27272A] shrink-0">
                      Verified
                    </span>
                  )}
                </div>

                {/* 2. Certification Title */}
                <h3 className="text-base sm:text-lg font-heading font-bold text-[#F4F4F5] group-hover:text-emerald-400 transition-colors min-h-[48px] line-clamp-2">
                  {cert.title}
                </h3>

                {/* 3. Issuing Organization */}
                <p className="text-xs font-mono text-emerald-400 mt-1 min-h-[20px] truncate">
                  {cert.issuer}
                </p>

                {/* 4. Certificate ID, if available (with fallback space to align cards) */}
                <p className="text-[11px] font-mono text-zinc-400 mt-1.5 min-h-[18px] truncate">
                  {cert.credentialId ? (
                    <>ID: <span className="text-zinc-300">{cert.credentialId}</span></>
                  ) : (
                    <span className="text-zinc-600">ID: Verified Certificate</span>
                  )}
                </p>

                {/* 5. Technology / Topic tags */}
                <div className="flex flex-wrap gap-1.5 mt-3 min-h-[32px] items-start">
                  {cert.skillsCovered && cert.skillsCovered.length > 0 ? (
                    cert.skillsCovered.map((s, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#09090B] text-zinc-300 border border-[#27272A]"
                      >
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#09090B] text-zinc-500 border border-[#27272A]">
                      Certification
                    </span>
                  )}
                </div>

                {/* 6. Certificate Image Preview: Strict 16:9 aspect ratio, object-fit: contain, centered */}
                <div className="mt-4 w-full aspect-video rounded-xl overflow-hidden border border-[#27272A] bg-[#09090B] relative group/certImg flex items-center justify-center p-2">
                  {certImg ? (
                    <>
                      <img
                        src={certImg}
                        alt={`${cert.title} Certificate`}
                        className="w-full h-full object-contain object-center transition-transform duration-300 group-hover/certImg:scale-102"
                        loading="lazy"
                      />
                      <a
                        href={certImg}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 bg-black/60 opacity-0 group-hover/certImg:opacity-100 flex items-center justify-center gap-1.5 text-xs font-mono text-white transition-opacity backdrop-blur-[2px]"
                      >
                        <span>View Full Certificate</span>
                        <ExternalLink size={12} />
                      </a>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-3">
                      <Award size={28} className="text-zinc-600 mb-1" />
                      <span className="text-[11px] font-mono text-zinc-500">Verified Certificate Document</span>
                    </div>
                  )}
                </div>

                {/* 7. Bottom divider and Preview button pinned with margin-top: auto */}
                <div className="mt-auto pt-4 border-t border-[#27272A] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    {certImg ? (
                      <a
                        href={certImg}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
                      >
                        <span>Preview Certificate</span>
                        <ExternalLink size={12} />
                      </a>
                    ) : (
                      <span className="text-xs font-mono text-zinc-500">Verified Issuer</span>
                    )}

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                      >
                        <span>Verify</span>
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
