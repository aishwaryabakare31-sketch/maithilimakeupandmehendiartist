# Maithili Makeup Artist – Website (Stage 1: Frontend)

## Run it (Windows)
1. Install Node.js LTS (https://nodejs.org).
2. Double-click `setup.bat`, then `run.bat`. Open http://localhost:5173
3. `build.bat` creates the deployable site in `dist` (works on Netlify/Vercel).

## Edit your details
Open `src/data/site.js` and replace: WhatsApp number (country code, digits only), phone, email,
Instagram URL, Google review URL, address, Google Maps embed URL, timings. Replace policy text in `Pages.jsx`.

## What works now (tested)
- Production build passes. WhatsApp message generation + URL encoding checked.
- Intro animation (once per session, skipped for reduced-motion), animated home, all service pages, FAQ accordion,
  booking form with validation -> WhatsApp, Instagram "copy message" flow, contact -> WhatsApp, 404, policy pages, FAQ chatbot UI.

## Not built yet (later stages)
.NET API, SQL Server, admin panel, image upload/gallery, review submission/moderation, AI chatbot, prices from admin,
reference-image upload, enquiry records/CSV export, sitemap, analytics. Gallery and testimonials show honest empty states.
The chatbot is a rule-based FAQ assistant for now (not AI) and does not invent prices.

## Not tested
Real devices / browsers visually (build only), phone layouts, any .NET code (none exists yet).

## Deploy on Vercel
1. Push this folder to GitHub (the project files must be at the repo root, next to `package.json`).
2. In Vercel: Add New > Project > import the repo. Framework is detected as Vite. Leave Root Directory empty.
3. Deploy. `vercel.json` already sends all paths to `/index.html`, so page refresh and direct links work.
