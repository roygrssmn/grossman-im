# Grossman Family Website

The Grossman family's small public homepage, built with React, Vite and Tailwind CSS. It supports English, German, Spanish and Hebrew, including right-to-left layout, and light/dark themes.

## Develop and verify

Use Node.js 24 LTS and npm. Install the exact locked dependencies:

```sh
npm ci
npm run dev
```

The development server prints its local URL. Before releasing:

```sh
npm run lint
npm run build
npm run preview
```

`preview` builds the site and runs Wrangler locally. Check `/`, `/impressum` and `/datenschutz`, including direct navigation, refresh and browser Back/Forward. Check all four languages, Hebrew direction, keyboard focus, light/dark themes and a narrow mobile viewport. An unknown path displays a not-found view; the SPA hosting fallback still returns HTTP 200.

The `ws` override in `package.json` keeps Cloudflare development tools on patched ws 8.x releases. Review it when upgrading those tools; avoid the audit tool's suggested downgrade to older Wrangler/plugin majors.

## Content

- `src/translations.js`: text in all four languages.
- `src/contactInfo.js`: the shared contact email. The existing homepage address, `website@grossman.im`, is used throughout; verify it is monitored before release.
- `src/App.jsx`: layout, routes and language/theme controls.
- `index.html`: initial page title and sharing metadata; the app updates metadata after navigation. Initial HTML for legal URLs remains the homepage shell.
- `public/_headers`: security headers for static assets. CSP permits same-origin scripts and styles and disallows framing. Update and verify this policy before adding external services or inline scripts/styles.

The language selector uses native keyboard interaction. Navigation uses real links and browser history, and moves focus to the new heading. The application updates document language and direction and respects reduced-motion preferences.

## Privacy and legal copy

The application includes no analytics scripts, cookies, forms or browser storage. The contact link opens the visitor's email application; it does not conceal the address from scrapers. Cloudflare processes requests as hosting provider. Account-level analytics, logging, retention and other processing cannot be established from this repository.

The legal pages describe the family site without claiming GDPR certification or invoking obsolete TMG/RStV provisions. Before release, the owner should confirm applicable identification requirements, controller information, hosting/email processing, lawful bases, retention and rights information. Removing obsolete statutory wording does not establish that the remaining notice is legally complete. No private address has been added.

## Cloudflare deployment

This working tree uses Cloudflare Workers static assets through `@cloudflare/vite-plugin`. Keep `wrangler.jsonc`, `vite.config.js`, `package.json` and `package-lock.json` together in source control. The Vite plugin emits `dist/wrangler.json`; local Wrangler build metadata points to that generated configuration.

```sh
npm run deploy
```

This command publishes to Cloudflare and should be run only for an authorized release. The repository does not establish automatic Git deployments or the hosting product currently serving the public domain.

`dev.local_protocol` and `dev.upstream_protocol` in generated config apply only to Wrangler development. They do not configure public TLS or HTTP-to-HTTPS redirects. Zone HTTPS enforcement, HSTS and domain bindings are not managed here. No Cloudflare account changes are needed for local development; production enforcement remains a separate verification item. HSTS is deliberately not added without confirming the deployment's HTTPS policy.

After an authorized deployment, verify HTTPS, static security headers, legal routes and assets on the public domain. Updating local development protocols is not a substitute for that verification.
