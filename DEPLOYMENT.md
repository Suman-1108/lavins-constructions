# Deployment Guide — LAVINS Constructions & Interiors

## 1. Database (MongoDB Atlas)
1. Create a MongoDB Atlas cluster and database user.
2. Allow network access from your backend hosting provider (or configured IP allowlist).
3. Copy the connection string into `MONGODB_URI` in the backend environment variables.

## 2. Media Storage (Cloudinary)
1. Create a Cloudinary account and copy `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.
2. Add them to your backend environment variables so all uploaded images, videos, PDFs, and `.glb` models persist in Cloudinary rather than ephemeral server disk.

## 3. Email Notifications (Nodemailer SMTP)
1. Generate an App Password (if using Gmail) or configure an enterprise SMTP relay.
2. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `ADMIN_NOTIFICATION_EMAIL=Lavinsconstruction@gmail.com`.

## 4. Backend Hosting (Render / Railway / VPS)
1. Deploy the `backend/` directory as a Node.js service (`npm start`).
2. Set environment variables:
   - `NODE_ENV=production`
   - `PORT=5000`
   - `FRONTEND_URL=https://your-production-domain.com`
   - `MONGODB_URI=...`
   - `JWT_SECRET=<64-char random secret>`
   - `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`
   - SMTP & Cloudinary variables
3. Ensure `USE_IN_MEMORY_DB=false` in production.

## 5. Frontend Hosting (Vercel)
1. Import the repository and set the **Root Directory** to `frontend`.
2. Configure environment variables:
   - `NEXT_PUBLIC_API_URL=https://api.your-production-domain.com/api`
   - `NEXT_PUBLIC_SITE_URL=https://your-production-domain.com`
3. Run `npm run build` / deploy via Vercel.
4. Note on Cross-Origin Cookies: Because admin authentication uses `httpOnly` cookies (`sameSite: 'none'`, `secure: true` in production), ensure both frontend and backend use HTTPS and `FRONTEND_URL` matches the exact frontend origin.
