import jwt from 'jsonwebtoken';
import { z } from 'zod';
import AdminUser from '../models/AdminUser.js';
import { COOKIE_NAME, getJwtSecret } from '../middleware/auth.js';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function login(req, res, next) {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Valid email and password are required.' });
    }

    const { email, password } = parsed.data;
    const admin = await AdminUser.findOne({ email: email.toLowerCase() });
    if (!admin) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const isValid = await admin.comparePassword(password);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = jwt.sign(
      { id: admin._id.toString(), role: admin.role },
      getJwtSecret(),
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
    const crossOrigin = process.env.CROSS_ORIGIN_COOKIES === 'true';
    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: isProd,
      sameSite: crossOrigin && isProd ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function logout(req, res) {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  const crossOrigin = process.env.CROSS_ORIGIN_COOKIES === 'true';
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: isProd,
    sameSite: crossOrigin && isProd ? 'none' : 'lax',
  });
  return res.json({ message: 'Logged out successfully' });
}

export async function me(req, res) {
  return res.json({ admin: req.admin });
}
