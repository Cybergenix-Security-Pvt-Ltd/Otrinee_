# OTRINEE® Website — Project Documentation

## Overview

This project is a multi-page, responsive corporate website for Otrinee. It uses React 18 and Vite with React Router for page navigation, Tailwind CSS for utility styling, custom responsive CSS for the visual system, Framer Motion for restrained entrance animations and Lucide React for interface icons.

## Structure

```text
public/
  favicon.svg
  logo/
  images/
    products/
    company/
    awards/
    clients/
    updates/
  .htaccess
src/
  assets/
  components/
    ContactForm.jsx
    Footer.jsx
    Header.jsx
    HomeUpdates.jsx
    PageIntro.jsx
    ProductArtwork.jsx
    ProductCard.jsx
    ProductGrid.jsx
    ProductModal.jsx
    ScrollToTop.jsx
    SectionHeading.jsx
    UpdateArtwork.jsx
  data/
    certifications.js
    clients.js
    company.js
    products.js
    whatsNew.js
  layouts/
    MainLayout.jsx
  pages/
    About.jsx
    Contact.jsx
    Home.jsx
    Products.jsx
    WhatsNew.jsx
  App.jsx
  index.css
  main.jsx
```

## Routing and layout

`src/App.jsx` defines the Home, Products, What's New, About and Contact routes. `MainLayout` shares the responsive navigation, footer and route scroll behavior. Unknown routes return visitors to Home. Vercel and Apache rewrite configuration is provided for direct navigation and refreshes on client-side routes.

## Product catalogue

`src/data/products.js` is the canonical catalogue. It contains the 12 product areas and descriptions published on Otrinee’s previous website and reference page, grouped under Air, Water, Electronics, Medical and Mobility. Each record includes category, summary, features, applications and a note on specification availability. Six entries are marked `featured`; Home renders only these six. The Products page renders the full catalogue and supports free-text search and category filters. Product cards open an accessible modal; Escape, the close control and the backdrop close it. The modal links to Contact and preselects the product.

The supplied source materials did not contain product images or technical datasheets. The product artwork is custom, category-specific illustrative UI artwork. The user-supplied Otrinee logo is used in the site branding. Technical ratings are not fabricated; the product details explain when specifications have not been supplied.

## What's New

`src/data/whatsNew.js` contains all update content. `UpdateArtwork` creates category artwork, and Home and What's New reuse the same data. The Read more control expands additional context. Updates use non-date labels where no verified announcement date was supplied. Event appearances, product launch dates and individual press stories are not asserted without source material.

## Company information

`src/data/company.js`, `src/data/clients.js` and `src/data/certifications.js` hold shared company profile, sector and credential content. In addition to established 2015, 49 patents/IPRs, DPIIT recognition and MSME registration, the site reuses the previous website’s listed ISO 9001, ISO 14001, ISO 13485 and CE credentials, and its figures for laboratories, manufacturing facilities, offices and service coverage. Current certificate scopes and validity should be confirmed; operating figures are marked as sourced from the previous website. No certificate numbers, named client references, award titles or technical details were available to publish.

## Enquiry form

`ContactForm` uses native required/type/minimum-length validation. Submitting opens an email draft addressed to `info@otrinee.com`; it does not transmit or persist the information. The visitor is told the enquiry remains unsent until they send the draft. A backend or CRM can be integrated later if an approved endpoint is provided.

## Styling and responsiveness

`src/index.css` defines typography, color tokens, component styles, responsive breakpoints and reduced-motion behavior. Tailwind is configured and available for utility classes. Layouts are optimized for wide screens, tablets and narrow mobile widths; navigation collapses to a mobile menu and product filters wrap.

## Local build and hosting

Use Node.js 22.x:

```sh
npm install
npm run dev
npm run build
npm run preview
```

The output directory is `dist/`. Vercel uses `vercel.json` for SPA fallback. Hostinger deployments should upload the contents of `dist/` and retain the generated `.htaccess` in the web root.

## Assets and content follow-up

No previous-project archive or local product/company photography were present in the inspected workspace. The reference website provided written company/product descriptions but no `<img>` assets. The Otrinee logo supplied during implementation is included in `public/logo/` and used for site branding. Replace the illustrative artworks with approved product/company photography when it is available. Verify the current certificate copies, registration information, technical datasheets, client permissions and press/award references with Otrinee before adding those details.
