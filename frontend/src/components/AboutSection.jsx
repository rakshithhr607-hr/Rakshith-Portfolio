import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Compass,
  Code,
  MapPin,
  Mail,
  User,
  Sparkles,
  Award,
  Layers,
  FolderGit2,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';

export const AboutSection = () => {
  const { profile, education, projects, skills } = usePortfolio();

  const primaryEdu = education && education.length > 0 ? education[0] : null;

  const interests = profile?.careerInterests && profile.careerInterests.length > 0
    ? profile.careerInterests
    : [
        'Full Stack Web Development',
        'Distributed Systems & Cloud',
        'Artificial Intelligence & ML',
        'Modern Web Architecture',
      ];

  const stats = [
    {
      label: 'Projects Built',
      value: projects?.length ? `${projects.length}+` : '10+',
      icon: <FolderGit2 className="text-emerald-400" size={17} />,
    },
    {
      label: 'Technical Skills',
      value: skills?.length ? `${skills.length}+` : '15+',
      icon: <Code className="text-emerald-400" size={17} />,
    },
    {
      label: 'Years Coding',
      value: profile?.stats?.yearsExperience || '2+',
      icon: <Layers className="text-emerald-400" size={17} />,
    },
    {
      label: 'Git Contributions',
      value: profile?.stats?.contributions || '20',
      icon: <Award className="text-emerald-400" size={17} />,
    },
  ];

  return (
    <section id="about" className="section-spacing relative overflow-hidden bg-[#09090B]">
      <div className="page-container relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141418] border border-[#27272A] text-emerald-400 text-xs font-mono uppercase tracking-wider mb-2.5">
            <User size={13} />
            <span>Engineer Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-extrabold text-[#F4F4F5] tracking-tight">
            About <span className="text-emerald-400">Rakshith H R</span>
          </h2>
          <p className="mt-2 text-[#A1A1AA] text-sm leading-relaxed">
            Full-stack developer and engineering student focused on building reliable, human-centric software.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Bio & Story Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="rounded-2xl p-6 bg-[#141418] border border-[#27272A]">
              <h3 className="text-lg font-heading font-bold text-[#F4F4F5] mb-3 flex items-center gap-2">
                <Sparkles className="text-emerald-400" size={17} />
                <span>Background & Engineering Vision</span>
              </h3>
              <p className="text-[#A1A1AA] leading-relaxed text-xs sm:text-sm whitespace-pre-line">
                {profile?.about ||
                  'Hello! I am Rakshith H R, an engineering student at AJ Institute of Engineering and Technology, Mangalore, specializing in Information Science and Engineering. I thrive on architecting clean, responsive, and performance-optimized digital experiences. My journey involves crafting modern web applications with cutting-edge technologies like React, Node.js, and MongoDB, while constantly exploring AI integrations and developer tools.'}
              </p>

              {/* Personal Details Row */}
              <div className="mt-5 pt-4 border-t border-[#27272A] grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#09090B] border border-[#27272A] text-emerald-400">
                    <MapPin size={15} />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-400 font-mono">Location</p>
                    <p className="text-xs font-semibold text-[#F4F4F5]">
                      {profile?.location || 'Mangalore, Karnataka, India'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#09090B] border border-[#27272A] text-emerald-400">
                    <Mail size={15} />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-400 font-mono">Direct Email</p>
                    <p className="text-xs font-semibold text-[#F4F4F5] break-all">
                      {profile?.email || 'rakshithhr607@gmail.com'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Career Interests Card */}
            <div className="rounded-2xl p-5 bg-[#141418] border border-[#27272A]">
              <h3 className="text-base font-heading font-bold text-[#F4F4F5] mb-2.5 flex items-center gap-2">
                <Compass className="text-emerald-400" size={16} />
                <span>Core Engineering Focus</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xl text-xs font-mono bg-[#09090B] text-zinc-300 border border-[#27272A]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Education Highlight & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Education Highlight Card */}
            <div className="rounded-2xl p-5 sm:p-6 bg-[#141418] border border-[#27272A] border-l-4 border-l-emerald-500">
              <div className="flex items-center justify-between mb-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <GraduationCap size={18} />
                </div>
                <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-[#09090B] text-emerald-400 border border-emerald-500/30">
                  {primaryEdu?.grade || '8.8 CGPA'}
                </span>
              </div>
              <h4 className="text-base font-heading font-bold text-[#F4F4F5] leading-snug">
                {primaryEdu?.degree || 'Bachelor of Engineering (B.E.)'}
              </h4>
              <p className="text-xs font-mono text-emerald-400 mt-0.5">
                {primaryEdu?.department || 'Information Science and Engineering'}
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">
                {primaryEdu?.institution || 'AJ Institute of Engineering and Technology, Mangalore'}
              </p>
              <div className="mt-3.5 pt-2.5 border-t border-[#27272A] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>
                  {primaryEdu?.startYear || '2021'} – {primaryEdu?.endYear || '2025'}
                </span>
                <span>{primaryEdu?.location || 'Mangalore, India'}</span>
              </div>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map((s, idx) => (
                <div
                  key={idx}
                  className="rounded-xl p-3.5 bg-[#141418] border border-[#27272A] hover:border-emerald-500/30 transition-colors"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    {s.icon}
                    <span className="text-[10px] font-mono text-zinc-400">{s.label}</span>
                  </div>
                  <p className="text-xl font-mono font-bold text-[#F4F4F5]">
                    {s.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
