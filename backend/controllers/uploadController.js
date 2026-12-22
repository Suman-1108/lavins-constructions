import { saveUploadedFile } from '../services/uploadService.js';

export async function uploadMedia(req, res, next) {
  try {
    const files = req.files || (req.file ? [req.file] : []);
    if (!files.length) {
      return res.status(400).json({ error: 'No files provided.' });
    }
    const folder = req.body?.folder || 'lavins/media';
    const uploaded = [];
    for (const file of files) {
      const saved = await saveUploadedFile(file, folder);
      uploaded.push(saved);
    }
    return res.status(201).json({ files: uploaded });
  } catch (err) {
    return next(err);
  }
}
