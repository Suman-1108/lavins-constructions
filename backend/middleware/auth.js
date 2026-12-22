import jwt from 'jsonwebtoken';
import AdminUser from '../models/AdminUser.js';

export const COOKIE_NAME = 'lavins_admin_token';

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('JWT_SECRET must be set in production.');
    }
    return 'lavins-dev-fallback-secret-change-in-prod';
  }
  return secret;
}

export async function requireAdmin(req, res, next) {
  try {
    const token = req.cookies?.[COOKIE_NAME];
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    const decoded = jwt.verify(token, getJwtSecret());
    const admin = await AdminUser.findById(decoded.id).select('-passwordHash');
    if (!admin) {
      return res.status(401).json({ error: 'Invalid session' });
    }
    req.admin = admin;
    return next();
  } catch {
    return res.status(401).json({ error: 'Session expired or invalid' });
  }
}
