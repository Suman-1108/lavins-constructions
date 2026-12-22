# LAVINS Constructions & Interiors

Official full-stack 3D architectural web platform for **LAVINS Constructions & Interiors** — established in 2015, delivering residential & commercial construction, interior design, architectural planning, and land surveying across **Tirunelveli, Thoothukudi, and Nagercoil**.

## Directory Structure

```
lavins-constructions/
├── frontend/                  # Next.js App Router + TypeScript + Tailwind + Three.js (R3F) + GSAP + Lenis
│   ├── public/
│   │   ├── images/            # Architectural concept visuals & before/after renders
│   │   ├── logo/              # Original unmodified LAVINS brand logo assets
│   │   ├── models/            # Optional external Draco-compressed .glb models
│   │   ├── textures/          # Optional custom PBR textures
│   │   └── videos/            # Optional project videos
│   └── src/
│       ├── animations/        # Lenis + GSAP ScrollTrigger integration
│       ├── app/               # App Router pages (Home, About, Services, Projects, Interiors, 3D, Gallery, Contact, Quote, Privacy, Admin)
│       ├── components/        # Reusable UI, 3D canvases, wizards, admin dashboard
│       ├── hooks/             # Viewport pause, WebGL detection, mobile & reduced-motion hooks
│       ├── lib/               # API client, brand constants, verified fallback datasets
│       ├── models/            # Procedural PBR textures, Hero Luxury Villa, 7-Stage Construction Sequence, 360° Interior Room
│       └── types/             # TypeScript domain definitions
└── backend/                   # Node.js + Express + MongoDB (Mongoose) + Nodemailer + Cloudinary
    ├── config/                # Database & Cloudinary configuration
    ├── controllers/           # Auth, Enquiries, Projects, Services, Interiors, Gallery, 3D Models, Settings, Uploads, Dashboard
    ├── middleware/            # HTTP-only JWT auth, rate limiters, multer file validation, error handling
    ├── models/                # Mongoose schemas
    ├── routes/                # Express REST endpoints
    ├── services/              # Nodemailer email service & Cloudinary/local upload service
    ├── utils/                 # Seed script & unique enquiry ID generator
    └── server.js              # Express entrypoint
```

## Installation & Local Setup

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB Atlas URI, JWT_SECRET, Admin seed credentials, SMTP & Cloudinary keys
npm install
npm run seed
npm run dev
```

For quick local development without an external MongoDB Atlas cluster, set `USE_IN_MEMORY_DB=true` in `backend/.env`.

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env.local
# Ensure NEXT_PUBLIC_API_URL points to http://localhost:5000/api
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Admin Setup

1. Configure `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env` before running `npm run seed` (or starting the server for the first time).
2. Navigate to `http://localhost:3000/admin` and sign in.
3. Update Company Statistics, Contact details (phone, WhatsApp, office address, Google Maps embed URL), Social links, SEO metadata, Projects, Services, Gallery, and `.glb` 3D models directly from the Admin Dashboard.
4. Change the default seeded admin password immediately in production.

## Replacing Procedural 3D Models with `.glb` Assets

- Upload Draco/Meshopt-compressed `.glb` models in `/admin` under **3D Models** or inside any **Project**.
- The `GlbModelWrapper` component automatically renders external `.glb` URLs when supplied, while keeping the procedural architectural villa as an instant fallback.

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for production hosting instructions (Vercel + Render/Railway + MongoDB Atlas + Cloudinary).
