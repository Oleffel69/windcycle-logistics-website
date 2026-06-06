# WindCycle Logistics Website

Production-ready marketing website for WindCycle Logistics, built with Next.js 15, React, TypeScript, Tailwind CSS, and Framer Motion.

## Pages

- Home
- Services
- ESG Impact
- About
- Contact

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Deployment to Vercel

1. Push this folder to a Git repository.
2. Import the repository in Vercel.
3. Use the default framework preset: Next.js.
4. Set `NEXT_PUBLIC_SITE_URL` to the production domain, for example `https://windcyclelogistics.com`.
5. Deploy.

## Performance and Accessibility Notes

- Uses `next/image` for optimized local imagery.
- Uses semantic headings, form labels, visible focus states, and a skip link.
- Keeps Framer Motion animation behind a reusable component that respects reduced-motion preferences.
- Avoids claims that WindCycle owns trucks, trailers, shredding equipment, or recycling facilities.

## Contact Form

The contact form posts to FormSubmit:

```text
https://formsubmit.co/windcyclelog@gmail.com
```

FormSubmit may send a first-use activation email to `windcyclelog@gmail.com`. Complete that email confirmation before relying on production submissions.

## SEO

The site includes:

- Root and page-level metadata
- Open Graph and Twitter image metadata
- Sitemap at `/sitemap.xml`
- Robots at `/robots.txt`
- Canonical URLs
- Keyword coverage for wind turbine blade recycling, disposal, logistics, decommissioning, blade recycling coordination, landfill diversion, and renewable energy recycling

## Assets

Generated renewable-energy imagery is stored in `public/images`. The original logo is stored at `public/windcycle-logo.png`, with cropped site-ready variants at `public/windcycle-wordmark.png`, `public/windcycle-mark.png`, and `public/windcycle-logo-crop.png`.
