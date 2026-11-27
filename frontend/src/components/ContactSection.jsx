import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  Copy,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import api from '../services/api.js';

export const ContactSection = () => {
  const { profile } = usePortfolio();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [serverError, setServerError] = useState('');
  const [copied, setCopied] = useState(false);

  const contactEmail = profile?.email || 'rakshithhr607@gmail.com';

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email format';
    }
    if (!formData.subject.trim()) errs.subject = 'Please specify a subject';
    if (!formData.message.trim()) errs.message = 'Please write your message';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setServerError('');

    if (!validate()) return;

    try {
      setSubmitting(true);
      const res = await api.messages.send(formData);

      if (res.success) {
        setSuccessMessage(
          res.message || 'Thank you! Your message has been sent successfully.'
        );
        setFormData({ name: '', email: '', subject: '', message: '' });

        try {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 },
          });
        } catch (e) {
          // ignore
        }
      }
    } catch (err) {
      setServerError(
        err.data?.message || err.message || 'Failed to submit message. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-spacing relative overflow-hidden bg-[#09090B]">
      <div className="page-container relative z-10">
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141418] border border-[#27272A] text-emerald-400 text-xs font-mono uppercase tracking-wider mb-2.5">
            <Mail size={13} />
            <span>Connect & Collaborate</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-extrabold text-[#F4F4F5] tracking-tight">
            Get In <span className="text-emerald-400">Touch</span>
          </h2>
          <p className="mt-2 text-[#A1A1AA] text-sm leading-relaxed">
            Interested in software engineering roles, internships, or technical collaborations? Drop a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Contact Info & Copy Button */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="p-5 sm:p-6 rounded-2xl bg-[#141418] border border-[#27272A] space-y-4">
              <h3 className="text-lg font-heading font-bold text-[#F4F4F5] flex items-center gap-2">
                <Sparkles size={17} className="text-emerald-400" />
                <span>Let's talk code & systems</span>
              </h3>
              <p className="text-[#A1A1AA] text-xs leading-relaxed">
                I am actively seeking software engineering roles, full-stack internships, and technical collaborations.
              </p>

              <div className="space-y-3 pt-1">
                <div className="p-3 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-2 rounded-lg bg-[#141418] text-emerald-400 border border-[#27272A] shrink-0">
                      <Mail size={15} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-zinc-400 font-mono">Email Address</p>
                      <p className="text-xs font-mono font-medium text-[#F4F4F5] truncate">
                        {contactEmail}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={copyEmailToClipboard}
                    className="p-1.5 rounded-lg bg-[#141418] hover:bg-[#1C1C22] text-zinc-300 hover:text-emerald-400 border border-[#27272A] transition-colors shrink-0"
                    title="Copy Email"
                    aria-label="Copy Email"
                  >
                    {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                  </button>
                </div>

                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-mono border border-emerald-500/30 flex items-center gap-1.5"
                  >
                    <Check size={12} />
                    <span>Email copied to clipboard!</span>
                  </motion.div>
                )}

                {profile?.phone && (
                  <div className="p-3 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-[#141418] text-emerald-400 border border-[#27272A]">
                      <Phone size={15} />
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-400 font-mono">Phone</p>
                      <a
                        href={`tel:${profile.phone}`}
                        className="text-xs font-mono font-medium text-[#F4F4F5] hover:text-emerald-400 transition-colors"
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="p-3 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-[#141418] text-emerald-400 border border-[#27272A]">
                    <MapPin size={15} />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-400 font-mono">Location</p>
                    <p className="text-xs font-semibold text-[#F4F4F5]">
                      {profile?.location || 'Mangalore, Karnataka, India'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#27272A]">
                <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2">
                  Profiles:
                </p>
                <div className="flex items-center gap-2">
                  {profile?.socialLinks?.github && (
                    <a
                      href={profile.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-[#09090B] hover:bg-[#1C1C22] text-zinc-300 hover:text-white border border-[#27272A] hover:border-emerald-500/40 transition-colors"
                      title="GitHub"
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
                      className="p-2 rounded-xl bg-[#09090B] hover:bg-[#1C1C22] text-zinc-300 hover:text-emerald-400 border border-[#27272A] hover:border-emerald-500/40 transition-colors"
                      title="LinkedIn"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={15} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="p-5 sm:p-7 rounded-2xl bg-[#141418] border border-[#27272A] space-y-3.5"
              noValidate
            >
              {successMessage && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono flex items-center gap-2">
                  <CheckCircle2 size={15} className="shrink-0" />
                  <span>{successMessage}</span>
                </div>
              )}

              {serverError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono flex items-center gap-2">
                  <AlertCircle size={15} className="shrink-0" />
                  <span>{serverError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ada Lovelace"
                    className="w-full px-3 py-2 rounded-xl bg-[#09090B] border border-[#27272A] text-xs font-mono text-[#F4F4F5] focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                  {errors.name && (
                    <p className="text-[11px] font-mono text-red-400 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="ada@example.com"
                    className="w-full px-3 py-2 rounded-xl bg-[#09090B] border border-[#27272A] text-xs font-mono text-[#F4F4F5] focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                  {errors.email && (
                    <p className="text-[11px] font-mono text-red-400 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Software Engineering Inquiry"
                  className="w-full px-3 py-2 rounded-xl bg-[#09090B] border border-[#27272A] text-xs font-mono text-[#F4F4F5] focus:outline-none focus:border-emerald-500 transition-colors"
                />
                {errors.subject && (
                  <p className="text-[11px] font-mono text-red-400 mt-1">{errors.subject}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">
                  Message *
                </label>
                <textarea
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your team or project..."
                  className="w-full px-3 py-2 rounded-xl bg-[#09090B] border border-[#27272A] text-xs font-mono text-[#F4F4F5] focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                />
                {errors.message && (
                  <p className="text-[11px] font-mono text-red-400 mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-xl text-xs font-mono font-semibold text-black bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-sm shadow-emerald-500/20"
              >
                {submitting ? (
                  <>
                    <Loader2 size={13} className="animate-spin" />
                    <span>TRANSMITTING...</span>
                  </>
                ) : (
                  <>
                    <Send size={13} />
                    <span>SEND MESSAGE</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
