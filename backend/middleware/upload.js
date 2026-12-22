import path from 'path';
import multer from 'multer';

const ALLOWED_DOCUMENT_EXTS = new Set(['.pdf', '.jpg', '.jpeg', '.png', '.webp']);
const ALLOWED_DOCUMENT_MIMES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const ALLOWED_MEDIA_EXTS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
  '.mp4',
  '.webm',
  '.glb',
  '.gltf',
]);

export const enquiryUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 5,
  },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_DOCUMENT_EXTS.has(ext) || !ALLOWED_DOCUMENT_MIMES.has(file.mimetype)) {
      return cb(new Error('Only PDF, JPG, PNG, and WEBP files are allowed for enquiry documents.'));
    }
    return cb(null, true);
  },
});

export const adminMediaUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024,
    files: 12,
  },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_MEDIA_EXTS.has(ext)) {
      return cb(
        new Error('Unsupported file format. Allowed: JPG, PNG, WEBP, AVIF, MP4, WEBM, GLB, GLTF.')
      );
    }
    return cb(null, true);
  },
});
