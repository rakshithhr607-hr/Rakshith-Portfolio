import fs from 'fs';
import mongoose from 'mongoose';
import Certification from '../models/Certification.js';
import cloudinary, { configureCloudinary } from '../config/cloudinary.js';
import { getStore, saveStore, generateId } from '../config/fallbackStore.js';

const isMongoActive = () => mongoose.connection.readyState === 1;

export const getCloudinaryPublicId = (imageUrl) => {
  if (!imageUrl || typeof imageUrl !== 'string') return null;
  if (!imageUrl.includes('res.cloudinary.com')) return null;

  try {
    const uploadIndex = imageUrl.indexOf('/upload/');
    if (uploadIndex === -1) return null;
    let pathAfterUpload = imageUrl.substring(uploadIndex + 8);
    // Strip version prefix (e.g. v1234567890/)
    pathAfterUpload = pathAfterUpload.replace(/^v\d+\//, '');
    // Strip query parameters
    const queryIndex = pathAfterUpload.indexOf('?');
    if (queryIndex !== -1) {
      pathAfterUpload = pathAfterUpload.substring(0, queryIndex);
    }
    // Strip file extension
    const lastDotIndex = pathAfterUpload.lastIndexOf('.');
    if (lastDotIndex !== -1) {
      pathAfterUpload = pathAfterUpload.substring(0, lastDotIndex);
    }
    return decodeURIComponent(pathAfterUpload);
  } catch (err) {
    return null;
  }
};

export const defaultCertificationsList = [
  {
    title: 'Full Stack Web Development Professional',
    issuer: 'Meta / Coursera',
    issueDate: '2024',
    expiryDate: 'No Expiration',
    credentialId: 'META-FSWD-92837',
    credentialUrl: 'https://coursera.org/verify/example',
    certificateImage: '',
    skillsCovered: ['React.js', 'Node.js', 'REST APIs', 'Database Architecture', 'Version Control'],
    order: 1,
  },
  {
    title: 'Python for Data Science & Machine Learning',
    issuer: 'IBM',
    issueDate: '2023',
    expiryDate: 'No Expiration',
    credentialId: 'IBM-PYDS-83719',
    credentialUrl: 'https://coursera.org/verify/example2',
    certificateImage: '',
    skillsCovered: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Data Visualization'],
    order: 2,
  },
  {
    title: 'MongoDB Certified Associate Developer',
    issuer: 'MongoDB University',
    issueDate: '2024',
    expiryDate: 'No Expiration',
    credentialId: 'MDB-DEV-49201',
    credentialUrl: 'https://university.mongodb.com/certificates/example3',
    certificateImage: '',
    skillsCovered: ['MongoDB Atlas', 'Aggregation Framework', 'Indexing', 'Mongoose ODM'],
    order: 3,
  },
];

export const getCertifications = async (req, res) => {
  try {
    if (isMongoActive()) {
      let list = await Certification.find().sort({ order: 1, createdAt: -1 });
      if (list.length === 0) {
        list = await Certification.insertMany(defaultCertificationsList);
      }
      return res.status(200).json({ success: true, count: list.length, data: list });
    } else {
      const store = getStore();
      return res.status(200).json({ success: true, count: store.certifications.length, data: store.certifications });
    }
  } catch (error) {
    const store = getStore();
    res.status(200).json({ success: true, count: store.certifications.length, data: store.certifications });
  }
};

export const createCertification = async (req, res) => {
  try {
    const {
      title,
      issuer,
      issueDate,
      expiryDate,
      credentialId,
      credentialUrl,
      certificateImage,
      certificateImagePublicId,
      skillsCovered,
      order,
    } = req.body;

    if (!title || !issuer) {
      return res.status(400).json({ success: false, message: 'Title and issuer are required' });
    }

    const skillsArr = Array.isArray(skillsCovered)
      ? skillsCovered
      : typeof skillsCovered === 'string'
      ? skillsCovered.split(',').map((s) => s.trim()).filter(Boolean)
      : [];

    const publicId = certificateImagePublicId || getCloudinaryPublicId(certificateImage) || '';

    if (isMongoActive()) {
      const item = await Certification.create({
        title,
        issuer,
        issueDate: issueDate || '',
        expiryDate: expiryDate || 'No Expiration',
        credentialId: credentialId || '',
        credentialUrl: credentialUrl || '',
        certificateImage: certificateImage || '',
        certificateImagePublicId: publicId,
        skillsCovered: skillsArr,
        order: Number(order) || 0,
      });
      return res.status(201).json({ success: true, message: 'Certification added successfully', data: item });
    } else {
      const store = getStore();
      const newItem = {
        _id: generateId(),
        title,
        issuer,
        issueDate: issueDate || '',
        expiryDate: expiryDate || 'No Expiration',
        credentialId: credentialId || '',
        credentialUrl: credentialUrl || '',
        certificateImage: certificateImage || '',
        certificateImagePublicId: publicId,
        skillsCovered: skillsArr,
        order: Number(order) || store.certifications.length + 1,
        createdAt: new Date().toISOString(),
      };
      store.certifications.push(newItem);
      saveStore(store);
      return res.status(201).json({ success: true, message: 'Certification added successfully', data: newItem });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCertification = async (req, res) => {
  try {
    const payload = { ...req.body };
    if (payload.skillsCovered && typeof payload.skillsCovered === 'string') {
      payload.skillsCovered = payload.skillsCovered.split(',').map((s) => s.trim()).filter(Boolean);
    }

    if (payload.certificateImage && !payload.certificateImagePublicId) {
      payload.certificateImagePublicId = getCloudinaryPublicId(payload.certificateImage) || '';
    }

    if (isMongoActive()) {
      const existing = await Certification.findById(req.params.id);
      if (!existing) return res.status(404).json({ success: false, message: 'Certification not found' });

      // If certificateImage changed and old image was on Cloudinary, remove old asset
      if (
        payload.certificateImage !== undefined &&
        payload.certificateImage !== existing.certificateImage
      ) {
        const oldPublicId = existing.certificateImagePublicId || getCloudinaryPublicId(existing.certificateImage);
        if (oldPublicId) {
          try {
            await cloudinary.uploader.destroy(oldPublicId);
          } catch (cldErr) {
            console.warn('Failed to delete old Cloudinary image on update:', cldErr.message);
          }
        }
      }

      const updated = await Certification.findByIdAndUpdate(req.params.id, payload, { new: true });
      return res.status(200).json({ success: true, message: 'Certification updated successfully', data: updated });
    } else {
      const store = getStore();
      const idx = store.certifications.findIndex((c) => c._id === req.params.id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Certification not found' });

      const existing = store.certifications[idx];
      if (
        payload.certificateImage !== undefined &&
        payload.certificateImage !== existing.certificateImage
      ) {
        const oldPublicId = existing.certificateImagePublicId || getCloudinaryPublicId(existing.certificateImage);
        if (oldPublicId) {
          try {
            await cloudinary.uploader.destroy(oldPublicId);
          } catch (cldErr) {
            console.warn('Failed to delete old Cloudinary image on update:', cldErr.message);
          }
        }
      }

      store.certifications[idx] = { ...store.certifications[idx], ...payload };
      saveStore(store);
      return res.status(200).json({
        success: true,
        message: 'Certification updated successfully',
        data: store.certifications[idx],
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCertification = async (req, res) => {
  try {
    let certToDelete = null;

    if (isMongoActive()) {
      certToDelete = await Certification.findById(req.params.id);
      if (!certToDelete) return res.status(404).json({ success: false, message: 'Certification not found' });
      await Certification.findByIdAndDelete(req.params.id);
    } else {
      const store = getStore();
      const idx = store.certifications.findIndex((c) => c._id === req.params.id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Certification not found' });
      certToDelete = store.certifications[idx];
      store.certifications.splice(idx, 1);
      saveStore(store);
    }

    // Safely delete associated image from Cloudinary if present
    if (certToDelete) {
      const publicId =
        certToDelete.certificateImagePublicId || getCloudinaryPublicId(certToDelete.certificateImage);
      if (publicId) {
        try {
          await cloudinary.uploader.destroy(publicId);
          console.log(`Successfully destroyed Cloudinary image for deleted cert: ${publicId}`);
        } catch (cldErr) {
          console.warn('Failed to delete image from Cloudinary during certificate deletion:', cldErr.message);
        }
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Certification and associated assets deleted successfully',
      id: req.params.id,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const uploadCertificateImage = async (req, res) => {
  let tempFilePath = null;
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file uploaded' });
    }
    tempFilePath = req.file.path;

    const hasCloudinary = Boolean(
      (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) ||
      process.env.CLOUDINARY_URL
    );

    if (hasCloudinary) {
      configureCloudinary();
      // Upload directly to Cloudinary under 'certificates' directory
      const uploadResult = await cloudinary.uploader.upload(tempFilePath, {
        folder: 'certificates',
        resource_type: 'image',
      });

      // Clean up temporary local file so Render's local uploads directory is not depended on
      if (tempFilePath && fs.existsSync(tempFilePath)) {
        try {
          fs.unlinkSync(tempFilePath);
        } catch (err) {
          console.warn('Failed to clean up temporary upload file:', err.message);
        }
      }

      return res.status(200).json({
        success: true,
        message: 'Certificate image uploaded successfully to Cloudinary',
        imageUrl: uploadResult.secure_url,
        publicId: uploadResult.public_id,
      });
    }

    // In production, require Cloudinary so permanent storage is guaranteed
    if (process.env.NODE_ENV === 'production') {
      if (tempFilePath && fs.existsSync(tempFilePath)) {
        try { fs.unlinkSync(tempFilePath); } catch (e) {}
      }
      return res.status(500).json({
        success: false,
        message:
          'Cloudinary is not configured in production. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.',
      });
    }

    // In local development, if Cloudinary API credentials are not yet configured in backend/.env,
    // preserve the file in local uploads/ so local development and testing proceed seamlessly
    const relativeUrl = `/uploads/${req.file.filename}`;
    console.log(`[DEV NOTICE] Cloudinary credentials not detected in .env; saving image locally for dev: ${relativeUrl}`);
    return res.status(200).json({
      success: true,
      message: 'Certificate image uploaded locally for development (Configure CLOUDINARY_API_KEY & CLOUDINARY_API_SECRET in backend/.env for Cloudinary storage)',
      imageUrl: relativeUrl,
      publicId: '',
    });
  } catch (error) {
    console.error('Error uploading certificate image:', error);
    if (tempFilePath && fs.existsSync(tempFilePath)) {
      try {
        fs.unlinkSync(tempFilePath);
      } catch (err) {}
    }
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to upload certificate image',
    });
  }
};
