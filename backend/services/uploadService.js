import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const UPLOADS_DIR = path.join(__dirname, '..', 'uploads');

export async function saveUploadedFile(file, folder = 'lavins') {
  if (!file || !file.buffer) {
    throw new Error('Invalid file upload payload');
  }

  if (isCloudinaryConfigured()) {
    const resourceType = file.mimetype.startsWith('video/')
      ? 'video'
      : file.mimetype.startsWith('image/')
        ? 'image'
        : 'raw';

    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder, resource_type: resourceType },
        (error, result) => {
          if (error) return reject(error);
          return resolve({
            originalName: file.originalname,
            url: result.secure_url,
            mimeType: file.mimetype,
            size: file.size,
          });
        }
      );
      stream.end(file.buffer);
    });
  }

  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }

  const ext = path.extname(file.originalname).toLowerCase().replace(/[^a-z0-9.]/g, '');
  const safeName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
  const destPath = path.join(UPLOADS_DIR, safeName);
  await fs.promises.writeFile(destPath, file.buffer);

  return {
    originalName: file.originalname,
    url: `/uploads/${safeName}`,
    mimeType: file.mimetype,
    size: file.size,
  };
}
