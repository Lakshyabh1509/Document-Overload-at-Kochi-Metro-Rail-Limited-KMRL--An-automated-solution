## KMRL DocFlow

An aesthetic Next.js (App Router) prototype for an intelligent document automation platform serving Kochi Metro Rail Limited. It demonstrates how multi-channel document inflow (emails, PDFs, scans, Maximo exports, WhatsApp shares) can be transformed into role-aligned, traceable summaries with a modern UI.

### Stack
- Next.js 15 (App Router, TypeScript, Turbopack)
- Tailwind CSS v4 (custom design tokens via CSS variables)
- Framer Motion (micro animations)
- Lucide Icons
- next-themes (dark / light / system)
- class-variance-authority + tailwind-merge (component variants)

### Features Implemented
- Responsive layout with glassy aesthetic + brand gradient accents
- Themed components (Button, Card, Navbar, Footer)
- Landing page with hero, problem snapshot, pipeline preview & CTA
- Problem deep-dive (grid + timeline)
- Solution architecture (stages + layered capability sections)
- Benefits (KPIs + strategic value pillars)
- About (mission, principles, scope & expansion)
- Contact (prototype form, non-persistent)
- Animated statistics & feature step components (extensible)

### Running Locally
Install dependencies (already installed if scaffolded here):
```
npm install
```
Start dev server:
```
npm run dev
```
Build production:
```
npm run build
```
Serve production build:
```
npm start
```

### Project Structure (key paths)
```
src/app/            # Route segments (App Router)
src/components/     # Reusable UI & animation helpers
src/app/(pages)     # page.tsx files for each route
```

### Customization
Brand colors & radii: edit CSS variables in `src/app/globals.css`.

Add new section: create a folder under `src/app/<route>/page.tsx`.

### Notes
This is a static front-end prototype (no backend, no persistence). Form submissions are mocked. Any production deployment would require authentication, RBAC, secure ingest endpoints, audit logging, and data governance controls.

### License
Prototype – no explicit license supplied. Add one if distributing.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
