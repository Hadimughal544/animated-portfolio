# Muhammad Haider — Photographer Portfolio

Cinematic full-stack photographer portfolio built with Next.js 16, Prisma, Neon PostgreSQL, NextAuth, Cloudinary, Framer Motion, GSAP, and Lenis.

## Features

- Luxury animated public site (hero slideshow, custom cursor, preloader, smooth scroll)
- Portfolio masonry + lightbox + project detail pages
- Services, About, Testimonials, Blog CMS, Contact, Booking
- Admin dashboard with analytics, project/blog/media/testimonial/booking/message management
- Cloudinary media library, Nodemailer emails, SEO (sitemap, robots, JSON-LD)

## Quick start

```bash
cp .env.example .env
# fill DATABASE_URL, AUTH_SECRET, Cloudinary keys

npm install
npm run db:push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Admin

- URL: `/admin/login`
- Email: `admin@muhammadhaider.com`
- Password: `admin123`

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Generate Prisma client + production build |
| `npm run db:push` | Push schema to Neon |
| `npm run db:seed` | Seed demo content |
| `npm run db:studio` | Prisma Studio |

## Deploy (Vercel)

1. Push repo to GitHub
2. Import on Vercel
3. Set env vars from `.env.example`
4. Build command: `npm run build`
5. Leave `AUTH_URL` unset (or set to your production HTTPS origin)
