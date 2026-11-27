import React, { useState } from 'react';
import {
  Award,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Loader2,
  Upload,
  ExternalLink,
  Calendar,
  ShieldCheck,
  Image as ImageIcon,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import api from '../services/api.js';

export const CertificationsManager = ({ triggerToast }) => {
  const { certifications, refreshData } = usePortfolio();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    issuer: '',
    issueDate: '',
    expiryDate: 'No Expiration',
    credentialId: '',
    credentialUrl: '',
    certificateImage: '',
    skillsCovered: '',
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const openAddModal = () => {
    setEditingCert(null);
    setFormData({
      title: '',
      issuer: '',
      issueDate: '',
      expiryDate: 'No Expiration',
      credentialId: '',
      credentialUrl: '',
      certificateImage: '',
      skillsCovered: '',
    });
    setImageFile(null);
    setImagePreview('');
    setIsModalOpen(true);
  };

  const openEditModal = (cert) => {
    setEditingCert(cert);
    setFormData({
      title: cert.title,
      issuer: cert.issuer,
      issueDate: cert.issueDate || '',
      expiryDate: cert.expiryDate || 'No Expiration',
      credentialId: cert.credentialId || '',
      credentialUrl: cert.credentialUrl || '',
      certificateImage: cert.certificateImage || '',
      skillsCovered: Array.isArray(cert.skillsCovered)
        ? cert.skillsCovered.join(', ')
        : cert.skillsCovered || '',
    });
    setImageFile(null);
    setImagePreview(cert.certificateImage ? api.getFileUrl(cert.certificateImage) : '');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCert(null);
    setImageFile(null);
    setImagePreview('');
    setUploadingImage(false);
  };

  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview('');
    setFormData((prev) => ({ ...prev, certificateImage: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.issuer.trim()) {
      triggerToast('Title and issuer are required', 'error');
      return;
    }

    try {
      setLoading(true);

      let finalImageUrl = formData.certificateImage;
      let finalPublicId = editingCert?.certificateImagePublicId || '';

      if (imageFile) {
        setUploadingImage(true);
        const imgData = new FormData();
        imgData.append('image', imageFile);
        const uploadRes = await api.certifications.uploadImage(imgData);
        if (uploadRes && uploadRes.success && uploadRes.imageUrl) {
          finalImageUrl = uploadRes.imageUrl;
          finalPublicId = uploadRes.publicId || '';
        } else {
          throw new Error(uploadRes?.message || 'Failed to upload certificate image to Cloudinary');
        }
      }

      const payload = {
        title: formData.title,
        issuer: formData.issuer,
        issueDate: formData.issueDate,
        expiryDate: formData.expiryDate,
        credentialId: formData.credentialId,
        credentialUrl: formData.credentialUrl,
        certificateImage: finalImageUrl,
        certificateImagePublicId: finalPublicId,
        skillsCovered: formData.skillsCovered
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };

      if (editingCert) {
        await api.certifications.update(editingCert._id, payload);
        triggerToast(`Certification "${formData.title}" updated successfully!`);
      } else {
        await api.certifications.create(payload);
        triggerToast(`Certification "${formData.title}" added successfully!`);
      }

      closeModal();
      await refreshData();
    } catch (err) {
      triggerToast('Operation failed: ' + err.message, 'error');
    } finally {
      setLoading(false);
      setUploadingImage(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete the certification "${title}"?`)) {
      return;
    }

    try {
      setDeletingId(id);
      await api.certifications.delete(id);
      triggerToast(`Certification "${title}" removed.`);
      await refreshData();
    } catch (err) {
      triggerToast('Failed to delete certification: ' + err.message, 'error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white">Certifications Management</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage industry certifications, verification URLs, and credential badges.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-black bg-emerald-500 hover:bg-emerald-400 font-semibold shadow-md shadow-emerald-500/20 transition-all hover:scale-[1.02]"
        >
          <Plus size={16} />
          <span>Add New Certification</span>
        </button>
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert) => {
          const imgUrl = cert.certificateImage ? api.getFileUrl(cert.certificateImage) : null;

          return (
            <div
              key={cert._id || cert.title}
              className="bg-[#141418] border border-[#27272A] p-6 rounded-2xl flex flex-col justify-between border border-[#27272A] space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <ShieldCheck size={22} />
                  </div>
                  {cert.issueDate && (
                    <span className="flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#141418] text-slate-300 border border-[#27272A]">
                      <Calendar size={11} className="text-emerald-400" />
                      <span>{cert.issueDate}</span>
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-white">{cert.title}</h3>
                <p className="text-xs font-semibold text-emerald-300 mt-0.5">{cert.issuer}</p>

                {cert.credentialId && (
                  <p className="text-[11px] font-mono text-slate-400 mt-2 truncate">
                    ID: <span className="text-slate-300">{cert.credentialId}</span>
                  </p>
                )}

                {/* Storage Status Badge */}
                {cert.certificateImage && (
                  <div className="mt-1">
                    {cert.certificateImage.startsWith('http') ? (
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                        Cloudinary Stored
                      </span>
                    ) : (
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20">
                        Legacy storage — edit to upload to Cloudinary
                      </span>
                    )}
                  </div>
                )}

                {/* Covered Skills */}
                {cert.skillsCovered && cert.skillsCovered.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {cert.skillsCovered.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#141418] text-slate-300 border border-[#27272A]/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}

                {/* Certificate Image Preview */}
                {imgUrl && (
                  <div className="mt-3 rounded-lg overflow-hidden border border-[#27272A]/80 bg-[#09090B]/60 aspect-video max-h-36 relative group/adminImg">
                    <img
                      src={imgUrl}
                      alt={cert.title}
                      className="w-full h-full object-cover group-hover/adminImg:scale-105 transition-transform"
                      onError={(e) => {
                        e.currentTarget.parentElement.style.display = 'none';
                      }}
                    />
                    <a
                      href={imgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover/adminImg:opacity-100 flex items-center justify-center gap-1 text-xs text-white transition-opacity"
                    >
                      <span>View Full Image</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                )}
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-[#27272A] flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 flex-wrap">
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-emerald-400 hover:underline flex items-center gap-1 font-mono"
                    >
                      <span>Verify Link</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                  {imgUrl && (
                    <a
                      href={imgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-emerald-300 hover:underline flex items-center gap-1 font-mono"
                    >
                      <span>Certificate File</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                  {!cert.credentialUrl && !imgUrl && (
                    <span className="text-[11px] text-slate-500 font-mono">No link set</span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openEditModal(cert)}
                    className="p-1.5 rounded-lg bg-[#141418] hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                    title="Edit certification"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(cert._id, cert.title)}
                    disabled={deletingId === cert._id}
                    className="p-1.5 rounded-lg bg-[#141418] hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors disabled:opacity-50"
                    title="Delete certification"
                  >
                    {deletingId === cert._id ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <Trash2 size={15} />
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
          <div className="bg-[#141418] border border-[#27272A] w-full max-w-xl p-6 sm:p-8 rounded-3xl border border-[#27272A] shadow-2xl relative my-8">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold text-white">
                {editingCert ? `Edit: ${editingCert.title}` : 'Add New Certification'}
              </h3>
              <button
                onClick={closeModal}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#141418]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Certification Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Meta Full Stack Developer"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-[#27272A] text-zinc-100 focus:border-emerald-500 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Issuing Organization *
                  </label>
                  <input
                    type="text"
                    value={formData.issuer}
                    onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                    placeholder="e.g. Meta / Coursera, MongoDB University"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-[#27272A] text-zinc-100 focus:border-emerald-500 text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Issue Date / Year
                  </label>
                  <input
                    type="text"
                    value={formData.issueDate}
                    onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                    placeholder="e.g. 2024"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-[#27272A] text-zinc-100 focus:border-emerald-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Credential ID
                  </label>
                  <input
                    type="text"
                    value={formData.credentialId}
                    onChange={(e) => setFormData({ ...formData, credentialId: e.target.value })}
                    placeholder="e.g. META-FSWD-92837"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-[#27272A] text-zinc-100 focus:border-emerald-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  Verification / Credential URL
                </label>
                <input
                  type="url"
                  value={formData.credentialUrl}
                  onChange={(e) => setFormData({ ...formData, credentialUrl: e.target.value })}
                  placeholder="https://coursera.org/verify/..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-[#27272A] text-zinc-100 focus:border-emerald-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  Skills Covered (Comma separated)
                </label>
                <input
                  type="text"
                  value={formData.skillsCovered}
                  onChange={(e) => setFormData({ ...formData, skillsCovered: e.target.value })}
                  placeholder="React.js, Node.js, REST APIs, Databases"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-[#27272A] text-zinc-100 focus:border-emerald-500 text-sm"
                />
              </div>

              {/* Certificate Image Upload */}
              <div className="p-4 rounded-2xl bg-[#09090B]/60 border border-[#27272A] space-y-3">
                <label className="block text-xs font-mono text-slate-300">
                  Certificate Image (Optional)
                </label>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-20 h-16 rounded-xl bg-[#141418] overflow-hidden border border-[#27272A] flex items-center justify-center shrink-0">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon size={24} className="text-slate-500" />
                    )}
                  </div>

                  <div className="flex-1 space-y-2 w-full">
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        accept="image/*"
                        id="cert-img-input"
                        onChange={handleImageFileChange}
                        className="hidden"
                      />
                      <label
                        htmlFor="cert-img-input"
                        className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#141418] hover:bg-slate-700 text-slate-200 border border-[#27272A] cursor-pointer"
                      >
                        Select Image File
                      </label>
                      {imagePreview && (
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-colors"
                        >
                          Remove Image
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={formData.certificateImage}
                      onChange={(e) => {
                        setFormData({ ...formData, certificateImage: e.target.value });
                        setImagePreview(e.target.value);
                      }}
                      placeholder="Or enter permanent certificate image URL (Cloudinary)"
                      className="w-full px-3 py-1.5 rounded-lg bg-[#09090B] border border-[#27272A] text-zinc-100 focus:border-emerald-500 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#27272A] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold text-black bg-emerald-500 hover:bg-emerald-400 font-semibold shadow-md transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>{uploadingImage ? 'Uploading to Cloudinary...' : 'Saving...'}</span>
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      <span>Save Certification</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
