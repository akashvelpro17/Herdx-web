# HerdX® Official Marketing Website (`herdx.com`)

Production-ready, static multipage Astro + TypeScript website for **HerdX, Inc.** (`https://herdx.com/`), built around verified brand assets, authentic cattle ranch photography, real HerdView® application screenshots, and connected external production workflows.

## Technology Stack

- **Framework:** Astro (`astro@7.4.x`) with strict TypeScript and Static Site Generation (`dist/`)
- **Design System:** Centralized CSS custom properties (`src/styles/tokens.css`, `src/styles/global.css`) combining verified HerdX® brand tokens with editorial presentation
- **Content Collections:** Astro Content Layer (`src/content/articles/`) storing all 13 recovered Blog & News articles with full publication dates and metadata
- **SEO & Sitemap:** `@astrojs/sitemap`, `public/robots.txt`, canonical links, Open Graph/Twitter cards, and JSON-LD `@graph` (`Organization`, `WebSite`, `BreadcrumbList`, `SoftwareApplication`, `Product`, `FAQPage`, `Article`)

## Project Structure

```text
├── public/
│   ├── fonts/          # Self-hosted woff2 fonts (Clarendon, Zilla Slab, DM Sans, IBM Plex Mono)
│   ├── icons/          # Verbatim HerdX® SVG logos and circular X brand marks
│   ├── images/         # Optimized WebP photography, hardware, app screenshots, team, blog
│   ├── videos/         # Local chute-scan.mp4 clip (progressive desktop hero video served on wide non-saveData screens)
│   ├── _redirects      # Hosting-level 301 redirect rules matching docs/URL-REDIRECTS.csv
│   └── robots.txt
├── src/
│   ├── components/     # Reusable Header, Footer, Hero, Breadcrumbs, GlobalCta, FaqAccordion, SpecTable, ContactForm, etc.
│   ├── content/        # 13 recovered Blog & News Markdown articles + content.config.ts
│   ├── data/           # site.ts, products.ts, solutions.ts, faqs.ts, team.ts, assets-manifest.json
│   ├── layouts/        # BaseLayout.astro, ArticleLayout.astro
│   ├── pages/          # 22+ core pages + 13 individual /blog/* & /news/* pages + 404.html
│   ├── styles/         # tokens.css & global.css
│   └── utils/          # assets.ts & seo.ts
├── docs/               # Brand guidelines, content inventory, SEO CSV, redirect CSV, QA & launch docs
└── .env.example        # External service endpoints & optional GTM/CRM webhook configuration
```

## Quick Commands

```bash
npm install         # Install dependencies
npm run dev         # Start local Astro dev server
npm run build       # Build production static output into ./dist
npm run preview     # Preview built ./dist output locally
```

## Environment & Integrations

Copy `.env.example` to `.env` before deployment:
- `PUBLIC_CONTACT_FORM_ENDPOINT`: CRM / Formspree / HerdX API endpoint for `/contact/`. When unset, the form strictly notifies the user instead of simulating a fake submission and offers email/phone/Calendly fallbacks.
- `PUBLIC_SHOP_URL`: External Shopify Store (`https://shop.herdx.com/`)
- `PUBLIC_APP_LOGIN_URL`: Customer Login (`https://webapp.herdx.com/`)
- `PUBLIC_FREE_TRIAL_URL`: 14-day Free Trial signup (`https://webapp.herdx.com/#/signup`)
- `PUBLIC_DEMO_BOOKING_URL`: Calendly Live Demo (`https://calendly.com/d/z7c-j6y-w6k/herdview-technology-demo`)
- `PUBLIC_GTM_ID`: Optional Google Tag Manager ID loaded only after explicit user cookie consent.
