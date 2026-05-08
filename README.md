# Grossman Family Website

This is the digital home of the Grossman family, based in Berlin. It is a clean, minimalist, and highly optimized Single Page Application (SPA).

## Features & Technical Highlights

- **Tech Stack:** React, Vite, and Tailwind CSS.
- **Multilingual & RTL Support:** Supports English, German, Spanish, and Hebrew. The UI automatically adjusts text direction (LTR/RTL) based on the selected language. Translations are modularized in `src/translations.js`.
- **Dark/Light Mode:** First-class support for theme toggling with smooth transitions.
- **Privacy-First (GDPR Compliant):** 
  - Purely static site with no cookies, tracking, or third-party analytics.
  - Privacy policy (Datenschutz) explicitly covers Cloudflare Pages server log processing.
  - Physical address removed from the *Impressum* to protect family privacy under § 5 TMG exceptions for purely personal websites.
- **Security (Anti-Spam):** Contact emails are dynamically generated via JavaScript `onClick` events to thwart automated email-scraping bots.
- **Accessibility (a11y):** Fully accessible UI elements, including ARIA attributes for dropdown menus and screen-reader support.
- **UI/UX Refinements:** 
  - Minimalist layout using a Flexbox column architecture to ensure footers stay perfectly flush with the bottom of the screen.
  - High-end typography and refined, custom-weighted `lucide-react` icons.
  - Custom matching serif "G." typography SVG favicon.

## Installation & Setup

Ensure you have Node.js installed.

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the local development server:**
   ```bash
   npm run dev
   ```
   *This will start a local server, usually at `http://localhost:5173`.*

3. **Build for production:**
   ```bash
   npm run build
   ```
   *This bundles the app into the `dist` directory for deployment.*

## Deployment

The site is built to be deployed and hosted on **Cloudflare Pages**. 

Pushing to the main branch of your linked GitHub/GitLab repository will automatically trigger a new build and deployment via Cloudflare.
