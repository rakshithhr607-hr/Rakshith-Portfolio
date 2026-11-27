import React, { useState, useEffect } from 'react';
import {
  FolderGit2,
  Code2,
  Mail,
  Award,
  GraduationCap,
  Briefcase,
  FileText,
  Clock,
  ArrowUpRight,
  CheckCircle,
  Eye,
  Trash2,
  Sparkles,
  RefreshCw,
  Plus,
  Shield,
} from 'lucide-react';
import api from '../services/api.js';

export const DashboardOverview = ({ setActiveTab, triggerToast }) => {
  const [stats, setStats] = useState(null);
  const [recentMessages, setRecentMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await api.stats.get();
      if (res.success) {
        setStats(res.stats);
        setRecentMessages(res.recentMessages || []);
      }
    } catch (err) {
      console.error('Error fetching dashboard stats:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Projects',
      value: stats?.totalProjects ?? 0,
      icon: <FolderGit2 className="text-emerald-400" size={20} />,
      tab: 'projects',
    },
    {
      title: 'Total Skills',
      value: stats?.totalSkills ?? 0,
      icon: <Code2 className="text-teal-400" size={20} />,
      tab: 'skills',
    },
    {
      title: 'Messages Received',
      value: stats?.totalMessages ?? 0,
      badge: stats?.unreadMessages ? `${stats.unreadMessages} New` : null,
      icon: <Mail className="text-emerald-300" size={20} />,
      tab: 'messages',
    },
    {
      title: 'Certifications',
      value: stats?.totalCertifications ?? 0,
      icon: <Award className="text-emerald-400" size={20} />,
      tab: 'certifications',
    },
    {
      title: 'Internships & Roles',
      value: stats?.totalExperiences ?? 0,
      icon: <Briefcase className="text-teal-400" size={20} />,
      tab: 'experience',
    },
    {
      title: 'Resume Downloads',
      value: stats?.resumeDownloads ?? 0,
      badge: stats?.hasActiveResume ? 'Active' : 'Missing',
      icon: <FileText className="text-zinc-300" size={20} />,
      tab: 'resume',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Welcome Banner */}
      <div className="p-6 rounded-2xl bg-[#141418] border border-[#27272A] relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
            <Sparkles size={12} />
            <span>Real-time Dynamic Sync Active</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#F4F4F5]">
            Portfolio Command Center
          </h2>
          <p className="text-xs text-zinc-400 font-mono">
            Changes made in this console update your public portfolio in MongoDB Atlas immediately.
          </p>
        </div>

        <button
          onClick={fetchStats}
          className="px-3.5 py-2 rounded-xl bg-[#09090B] hover:bg-[#1C1C22] text-zinc-300 hover:text-white border border-[#27272A] transition-colors flex items-center gap-2 text-xs font-mono"
          title="Refresh statistics"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            onClick={() => setActiveTab(card.tab)}
            className="p-5 rounded-2xl bg-[#141418] border border-[#27272A] hover:border-emerald-500/40 cursor-pointer group transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 rounded-xl bg-[#09090B] border border-[#27272A] group-hover:border-emerald-500/30 transition-colors">
                {card.icon}
              </div>
              {card.badge && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  {card.badge}
                </span>
              )}
            </div>
            <p className="text-xs font-mono text-zinc-400">{card.title}</p>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-2xl font-mono font-bold text-[#F4F4F5]">
                {card.value}
              </span>
              <span className="text-xs font-mono text-emerald-400 group-hover:text-emerald-300 flex items-center gap-1">
                Manage <ArrowUpRight size={13} />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions & Recent Messages Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Quick Shortcuts */}
        <div className="lg:col-span-5 space-y-3.5">
          <h3 className="text-sm font-heading font-bold text-[#F4F4F5] uppercase tracking-wider text-zinc-400">
            Quick Shortcuts
          </h3>

          <div className="space-y-2">
            <button
              onClick={() => setActiveTab('projects')}
              className="w-full p-3.5 rounded-xl bg-[#141418] border border-[#27272A] hover:border-emerald-500/40 hover:bg-[#1C1C22] text-left transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-[#09090B] text-emerald-400 border border-[#27272A]">
                  <FolderGit2 size={16} />
                </div>
                <div>
                  <p className="text-xs font-mono font-semibold text-[#F4F4F5]">Add New Project</p>
                  <p className="text-[11px] text-zinc-400">Create production showcase entry</p>
                </div>
              </div>
              <Plus size={15} className="text-zinc-500 group-hover:text-emerald-400 transition-colors" />
            </button>

            <button
              onClick={() => setActiveTab('certifications')}
              className="w-full p-3.5 rounded-xl bg-[#141418] border border-[#27272A] hover:border-emerald-500/40 hover:bg-[#1C1C22] text-left transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-[#09090B] text-emerald-400 border border-[#27272A]">
                  <Award size={16} />
                </div>
                <div>
                  <p className="text-xs font-mono font-semibold text-[#F4F4F5]">Upload Certificate</p>
                  <p className="text-[11px] text-zinc-400">Direct Cloudinary upload & MongoDB sync</p>
                </div>
              </div>
              <Plus size={15} className="text-zinc-500 group-hover:text-emerald-400 transition-colors" />
            </button>

            <button
              onClick={() => setActiveTab('resume')}
              className="w-full p-3.5 rounded-xl bg-[#141418] border border-[#27272A] hover:border-emerald-500/40 hover:bg-[#1C1C22] text-left transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-[#09090B] text-emerald-400 border border-[#27272A]">
                  <FileText size={16} />
                </div>
                <div>
                  <p className="text-xs font-mono font-semibold text-[#F4F4F5]">Update Resume PDF</p>
                  <p className="text-[11px] text-zinc-400">Upload newest resume version</p>
                </div>
              </div>
              <Plus size={15} className="text-zinc-500 group-hover:text-emerald-400 transition-colors" />
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className="w-full p-3.5 rounded-xl bg-[#141418] border border-[#27272A] hover:border-emerald-500/40 hover:bg-[#1C1C22] text-left transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-[#09090B] text-emerald-400 border border-[#27272A]">
                  <Shield size={16} />
                </div>
                <div>
                  <p className="text-xs font-mono font-semibold text-[#F4F4F5]">Change Admin Password</p>
                  <p className="text-[11px] text-zinc-400">Update console credentials</p>
                </div>
              </div>
              <ArrowUpRight size={15} className="text-zinc-500 group-hover:text-emerald-400 transition-colors" />
            </button>
          </div>
        </div>

        {/* Recent Messages */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-heading font-bold text-[#F4F4F5] uppercase tracking-wider text-zinc-400">
              Recent Inquiries
            </h3>
            <button
              onClick={() => setActiveTab('messages')}
              className="text-xs font-mono text-emerald-400 hover:text-emerald-300"
            >
              View All
            </button>
          </div>

          <div className="rounded-2xl bg-[#141418] border border-[#27272A] overflow-hidden">
            {recentMessages.length === 0 ? (
              <div className="p-8 text-center text-zinc-500 text-xs font-mono">
                No inquiries received yet.
              </div>
            ) : (
              <div className="divide-y divide-[#27272A]">
                {recentMessages.slice(0, 4).map((msg) => (
                  <div key={msg._id} className="p-4 hover:bg-[#1C1C22]/40 transition-colors space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-semibold text-[#F4F4F5]">{msg.name}</span>
                      <span className="text-[11px] text-zinc-500">
                        {new Date(msg.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-emerald-400 truncate">{msg.subject}</p>
                    <p className="text-xs text-zinc-400 line-clamp-1">{msg.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
