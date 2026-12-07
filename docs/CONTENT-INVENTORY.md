# HerdX® Source Content & Asset Inventory

## 1. Source Verification Summary

| Source | Status | What Was Extracted |
|---|---|---|
| `https://herdx.com/` (Live 2026 site) | Inspected (HTTP 200) | Active Elementor color tokens (`#00B8B0`, `#44754F`, `#FBAD18`, `#F15B25`), Clarendon + Open Sans typography, 7 platform modules, 4 operation segments (including Beef-on-Dairy), `webapp.herdx.com` login & `#/signup` links, app screenshots, ranch & cattle photography, hero & chute scan MP4s. |
| `https://herdxstgdev.wpengine.com/` (Previous multi-page staging site) | Inspected (HTTP 200) | 15 core pages + 13 published Blog/News posts (`wp/v2/posts` with dates, authors, images), `8540Clarendon.woff2`, verified HSR®/HHR™/Tag specs, 10 leadership/team bios & portraits, Abel Castor & Joev Landron testimonials, 3-step HSR® installation instructions, Calendly booking URL (`https://calendly.com/d/z7c-j6y-w6k/herdview-technology-demo`), Privacy Policy & Terms & Conditions. |
| `https://shop.herdx.com/` (External Shopify Store) | Inspected (HTTP 200) | Verified product names, Shopify handles, prices, and transparent product images via `products.json`, plus store support phone `1-888-694-3739` and `support@herdx.com`. |
| `HerdX-Website-HQ.html` (Local 63.8 MB prototype) | Extracted without modifying source | Visual editorial direction, `.nav-stripe`, X-mark & dotted trail accents, 7 `.woff2` fonts (`DM Sans`, `IBM Plex Mono`, `Zilla Slab`), feedlot hero poster (`hero-ranch-poster.webp`), Proverbs 27:23 footer motto. |
| `HerdX - APp - Terms Condition inc Free App trial - 7-09-26.docx` | Extracted | Verified 14-day Free Trial period with no payment required during trial, official corporate address (`166 Leslie Street, Dallas, TX 75207`), `info@herdx.com`, and Texas governing law for HerdView® App. |
| Official Vector Logos (`Downloads\HerdX*.svg`, `Downloads\Herdx\*.svg`) | Copied verbatim | `herdx-logo-white.svg`, `herdx-logo-black.svg`, `herdx-logo-dark.svg`, `herdx-logo-tagline-dark.svg`, `herdx-x-white.svg`, `herdx-x-brand.svg`. |

## 2. Optimized Local Asset Summary

- **8 self-hosted `.woff2` font files** in `public/fonts/`
- **6 unmodified vector SVG logos/marks** in `public/icons/`
- **74 optimized `.webp` images** in `public/images/` (`hero/`, `app/`, `hardware/`, `ranch/`, `team/`, `blog/`) tracked with exact pixel dimensions in `src/data/assets-manifest.json`
- **1 local chute-workflow video** (`public/videos/chute-scan.mp4`, ~8.5 MiB) plus progressive desktop-only hero video streaming from `herdx.com` (never downloaded on mobile or `prefers-reduced-motion`)

## 3. Page & Route Inventory (36 Indexable Pages + 404 + 10 Redirects)

- **Core Marketing & Conversion (9):** `/`, `/solutions/`, `/products/`, `/free-trial/`, `/schedule-demo/`, `/about/`, `/contact/`, `/faqs/`, `/support/`
- **Solutions (4):** `/solutions/cow-calf/`, `/solutions/backgrounders/`, `/solutions/feedlots/`, `/solutions/beef-on-dairy/`
- **Products (6):** `/products/cattle-management-software/`, `/products/rfid-cattle-tags/`, `/products/herdview-insights/`, `/products/smart-reader/`, `/products/handheld-reader/`, `/products/area-monitoring/`
- **Resources & Legal (3):** `/blog/`, `/privacy-policy/`, `/terms-conditions/`
- **Preserved Blog Posts (9):** All `/blog/<slug>/` articles from `post-sitemap.xml`
- **Preserved News Posts (4):** All `/news/<slug>/` articles from `post-sitemap.xml`
