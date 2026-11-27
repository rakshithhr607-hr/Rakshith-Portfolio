import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Code2,
  FolderGit2,
  GraduationCap,
  Briefcase,
  Award,
  FileText,
  Share2,
  Mail,
  ShieldCheck,
  LogOut,
  ExternalLink,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext.jsx';
import { usePortfolio } from '../context/PortfolioContext.jsx';

// Admin Managers
import { DashboardOverview } from './DashboardOverview.jsx';
import { ProfileManager } from './ProfileManager.jsx';
import { SkillsManager } from './SkillsManager.jsx';
import { ProjectsManager } from './ProjectsManager.jsx';
import { EducationManager } from './EducationManager.jsx';
import { ExperienceManager } from './ExperienceManager.jsx';
import { CertificationsManager } from './CertificationsManager.jsx';
import { ResumeManager } from './ResumeManager.jsx';
import { SocialLinksManager } from './SocialLinksManager.jsx';
import { MessagesManager } from './MessagesManager.jsx';
import { SecurityManager } from './SecurityManager.jsx';

export const AdminLayout = () => {
  const navigate = useNavigate();
  const { admin, isAuthenticated, loading: authLoading, logout } = useAuth();
  const { profile } = usePortfolio();

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Protected route check
  React.useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [authLoading, isAuthenticated, navigate]);

  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
    { id: 'profile', label: 'Profile & Bio', icon: <User size={16} /> },
    { id: 'skills', label: 'Skills & Tech', icon: <Code2 size={16} /> },
    { id: 'projects', label: 'Projects', icon: <FolderGit2 size={16} /> },
    { id: 'education', label: 'Education', icon: <GraduationCap size={16} /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase size={16} /> },
    { id: 'certifications', label: 'Certifications', icon: <Award size={16} /> },
    { id: 'resume', label: 'Resume (PDF)', icon: <FileText size={16} /> },
    { id: 'socials', label: 'Social Media', icon: <Share2 size={16} /> },
    { id: 'messages', label: 'Inquiries & Inbox', icon: <Mail size={16} /> },
    { id: 'security', label: 'Security & Access', icon: <ShieldCheck size={16} /> },
  ];

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#09090B] text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
          <p className="text-xs font-mono text-zinc-400">Verifying Admin Session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] flex relative selection:bg-emerald-500/20 selection:text-emerald-300">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-2xl border backdrop-blur-xl ${
              toast.type === 'error'
                ? 'bg-red-500/15 border-red-500/40 text-red-200'
                : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle size={16} className="text-red-400 shrink-0" />
            ) : (
              <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            )}
            <span className="text-xs font-mono font-medium">{toast.message}</span>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-[#141418] border-r border-[#27272A] z-50 flex flex-col justify-between transition-transform duration-250 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Sidebar Header Brand */}
          <div className="p-5 border-b border-[#27272A] flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-[#09090B] border border-[#27272A] flex items-center justify-center text-emerald-400 font-mono font-bold text-xs group-hover:border-emerald-500/40 transition-colors">
                R
              </div>
              <div>
                <h1 className="text-xs font-heading font-bold text-[#F4F4F5] group-hover:text-emerald-400 transition-colors leading-tight">
                  {profile?.name || 'Rakshith H R'}
                </h1>
                <p className="text-[10px] text-emerald-400 font-mono tracking-wider">ADMIN CONSOLE</p>
              </div>
            </Link>

            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1 rounded-lg text-zinc-400 hover:text-white lg:hidden"
            >
              <X size={16} />
            </button>
          </div>

          {/* Navigation Items List */}
          <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-170px)]">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-mono transition-colors text-left ${
                    isActive
                      ? 'bg-[#1C1C22] text-[#F4F4F5] border border-emerald-500/40 font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#1C1C22]/50 border border-transparent'
                  }`}
                >
                  <span className={isActive ? 'text-emerald-400' : 'text-zinc-400'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer User Info & Logout */}
        <div className="p-4 border-t border-[#27272A] space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400 px-1">
            <span className="truncate max-w-[130px]">{admin?.email || 'admin@rakshith.dev'}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          </div>

          <div className="flex items-center gap-1.5">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-mono text-zinc-300 hover:text-white bg-[#09090B] border border-[#27272A] hover:border-zinc-600 transition-colors"
            >
              <ExternalLink size={12} />
              <span>Live Site</span>
            </a>

            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg text-red-400 hover:text-red-300 bg-[#09090B] border border-[#27272A] hover:border-red-500/40 transition-colors"
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-[64px] bg-[#141418] border-b border-[#27272A] px-5 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-1.5 rounded-lg bg-[#09090B] text-zinc-400 hover:text-white border border-[#27272A] lg:hidden"
              aria-label="Toggle menu"
            >
              <Menu size={16} />
            </button>
            <h2 className="text-sm sm:text-base font-heading font-bold text-[#F4F4F5] capitalize">
              {navItems.find((n) => n.id === activeTab)?.label || 'Dashboard'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-block text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              MongoDB Atlas Synced
            </span>
          </div>
        </header>

        {/* Dynamic Content Body */}
        <main className="p-5 sm:p-8 flex-1 overflow-y-auto max-w-7xl w-full">
          {activeTab === 'overview' && (
            <DashboardOverview setActiveTab={setActiveTab} triggerToast={triggerToast} />
          )}
          {activeTab === 'profile' && <ProfileManager triggerToast={triggerToast} />}
          {activeTab === 'skills' && <SkillsManager triggerToast={triggerToast} />}
          {activeTab === 'projects' && <ProjectsManager triggerToast={triggerToast} />}
          {activeTab === 'education' && <EducationManager triggerToast={triggerToast} />}
          {activeTab === 'experience' && <ExperienceManager triggerToast={triggerToast} />}
          {activeTab === 'certifications' && (
            <CertificationsManager triggerToast={triggerToast} />
          )}
          {activeTab === 'resume' && <ResumeManager triggerToast={triggerToast} />}
          {activeTab === 'socials' && <SocialLinksManager triggerToast={triggerToast} />}
          {activeTab === 'messages' && <MessagesManager triggerToast={triggerToast} />}
          {activeTab === 'security' && <SecurityManager triggerToast={triggerToast} />}
        </main>
      </div>
    </div>
  );
};
