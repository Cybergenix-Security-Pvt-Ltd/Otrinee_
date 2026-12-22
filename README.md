# OTRINEE® Corporate Website

A responsive corporate website for Otrinee, built with React, Vite, Tailwind CSS, React Router, Framer Motion and Lucide.

## Requirements

- Node.js 22.x
- npm

## Local development

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

The production build is written to `dist/`.

## Pages

- `/` — Company overview, featured products, capabilities, credentials, industries, company updates and enquiry form
- `/products` — Searchable, filterable catalogue and product details
- `/whats-new` — Company milestones and updates
- `/about` — Company history, research, manufacturing and credentials
- `/contact` — Enquiry form and contact information

The Vercel rewrite and `public/.htaccess` support React Router routes on Vercel and Apache-based shared hosting such as Hostinger.

## Product and update information

Product content lives in `src/data/products.js`; company updates are in `src/data/whatsNew.js`. Company credentials, clientele sectors and industries are maintained under `src/data/`.

Product catalogue content and company profile details were also reused from [otrinee.in](https://otrinee.in/), the previous company website. Product artwork is original illustrative UI artwork, not product photography. The supplied Otrinee logo is used in the header, footer and favicon; no previous-project archive or product/company photography was present in the workspace. Product-specific technical specifications, certificate numbers, named clients, awards, event dates and article links are intentionally not invented; request current supporting materials from Otrinee.

## Enquiry form

The form performs browser validation and prepares an email draft to `info@otrinee.com` in the visitor’s configured email application. It does not submit to a server, store visitor data or claim that an enquiry has been sent. Connect an approved backend or CRM before enabling direct form submissions.

## Deployment

### Vercel

- Framework preset: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Node.js: 22.x

`vercel.json` sends nested application paths to the SPA entry point.

### Hostinger

Build locally with `npm run build`, then upload the contents of `dist/` to the domain’s web root. The included Apache `.htaccess` file provides client-side route fallback.
