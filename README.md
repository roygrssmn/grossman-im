# Grossman Family Website

This is the digital home of the Grossman family, based in Berlin. A clean, minimalist website with a simple introduction and a way to get in touch.

## Features & Technical Highlights

- **Tech Stack:** React, Vite, and Tailwind CSS.
- **Multilingual & RTL Support:** English, German, Spanish, and Hebrew. The page language and text direction follow the selected language, including right-to-left layout for Hebrew.
- **Dark/Light Mode:** Switch between two matching themes, with browser theme colour updated to match.
- **Privacy:** The application uses no cookies, browser storage, or analytics scripts. Contact opens your email application through a standard email link. Cloudflare handles requests as the hosting provider.
- **Accessibility:** Native language selection, keyboard focus indicators, a skip-to-content link, and reduced-motion support. Legal pages have direct links and work with browser Back and Forward.
- **Design:** Serif typography, simple icons, a matching “G.” favicon, and a footer that stays at the bottom on short pages.

## Installation & Setup

Use Node.js 24 LTS and npm.

1. **Install dependencies:**
   ```sh
   npm ci
   ```

2. **Run the local development server:**
   ```sh
   npm run dev
   ```
   Open the local URL printed in the terminal.

3. **Build for production:**
   ```sh
   npm run build
   ```
   This bundles the site into `dist/`. Use `npm run preview` to build and preview it locally with Wrangler, and `npm run lint` to check the source.

## Editing the Site

- **Text and translations:** `src/translations.js`.
- **Contact email:** `src/contactInfo.js`, shared by the homepage and legal pages.
- **Layout and navigation:** `src/App.jsx`.
- **Initial page and sharing metadata:** `index.html`.
- **Static security headers:** `public/_headers`.

The legal pages are available at `/impressum` and `/datenschutz`.

## Deployment

The project is configured for **Cloudflare Workers static assets**, using the Cloudflare Vite plugin. Keep `wrangler.jsonc`, `vite.config.js`, `package.json`, and `package-lock.json` in source control together.

To build and publish the site:

```sh
npm run deploy
```

Public-domain HTTPS redirects are managed separately from Wrangler's local development settings.

Before publishing, confirm that `website@grossman.im` is monitored and that the legal and privacy text matches the family's actual contact and hosting arrangements.
