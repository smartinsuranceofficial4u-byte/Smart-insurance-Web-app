# Smart Insurance Advisor Website

Mobile-first Astro site for health and vehicle insurance enquiries through WhatsApp.

## Prerequisites

- Node.js **22.23.4 or newer** (Astro 7 requirement) and npm

## Run locally

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Update business information

Edit `src/config/siteConfig.js` for the site URL, advisor details, phone, WhatsApp number, email, address, office hours and privacy policy date. Replace all bracketed and example values before launch. The WhatsApp number is configured only there.

## Logo and images

The logo component uses the supplied SVG inline, removes its white canvas, and maps the main navy artwork to `currentColor` so it follows the theme token. The corresponding cropped files are in `public/images/logo/` and `public/favicon.svg`. Hero artwork is a CSS illustration; update it or replace it with appropriately licensed imagery. `public/images/og-image.svg` is a starter social preview asset.

## Add a service

Add a category and its service entries in `src/data/services.js`. Services, enquiry choices, and footer links are rendered from this data. A new category can be added there without changing the templates.

## Enable dark mode later

Dark tokens are prepared in `src/styles/tokens.css`. Review their contrast, then activate by setting `data-theme="dark"` on `<html>`, add a user toggle, and add an inline pre-paint script in `src/layouts/MainLayout.astro` using the commented hook.

## Deployment

- **Netlify:** build command `npm run build`, publish directory `dist`.
- **Vercel:** use the Astro framework preset, build command `npm run build`, output directory `dist`.
- **Cloudflare Pages:** build command `npm run build`, output directory `dist`.
- **GitHub Pages:** set `site` to the public origin and configure Astro `base` if deploying to a repository subpath; build `dist` and publish it with Pages.

## Before going live

- [ ] Replace the WhatsApp number with the real country-code-plus-number value.
- [ ] Set the production site URL and deploy sitemap/robots settings.
- [ ] Confirm the advisor details, insurer references, supplied profile photo and any optional registration information.
- [ ] Replace starter illustrations and the social preview with approved imagery.
- [ ] Have the privacy policy reviewed for India’s Digital Personal Data Protection Act.
- [ ] Test on a real phone that WhatsApp opens with the pre-filled message and that Send completes it.
