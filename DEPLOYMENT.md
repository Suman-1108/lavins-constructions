# Deployment Guide — LAVINS Constructions & Interiors

## Recommended: Unified Vercel Services Deployment (Beta)

This repository is configured in [vercel.json](./vercel.json) as a **Vercel Services** multi-service project (`frontend` Next.js + `backend` Express) sharing one domain, atomic deployments, and private service-to-service bindings.

### 1. Database (MongoDB Atlas) & Media (Cloudinary)
1. Create a MongoDB Atlas cluster and copy the connection string into `MONGODB_URI` (`MONGODB_DB_NAME=lavins_constructions`).
2. Allow access from Vercel's serverless IPs (or configure network access in Atlas).
3. Configure `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` so uploaded files persist in Cloudinary.

### 2. Email Notifications (Nodemailer SMTP)
Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `ADMIN_NOTIFICATION_EMAIL=Lavinsconstruction@gmail.com`.

### 3. Local Multi-Service Testing
Run both services together with binding injection via Vercel CLI:
```bash
vercel dev
# Or without cloud auth:
vercel dev --local
```

### 4. Vercel Project Environment Variables
In your Vercel Project Settings (shared across services), configure:
- `MONGODB_URI`, `MONGODB_DB_NAME=lavins_constructions`, `USE_IN_MEMORY_DB=false`
- `JWT_SECRET` (64-char random secret)
- `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `ADMIN_NOTIFICATION_EMAIL`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_URL`
- `PH_NUMBER`, `WHATSAPP_NUMBER`
- `NEXT_PUBLIC_API_URL=/api` (client-side calls share the same Vercel domain; server-side SSR automatically uses Vercel's injected `BACKEND_INTERNAL_URL` binding)

> Do **not** set `BACKEND_INTERNAL_URL` manually — Vercel injects it automatically at runtime via the binding in `vercel.json`.
