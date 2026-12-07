# HerdX® Website QA, Performance & SEO Verification Report

**Build Output:** Static HTML (`astro build`, `trailingSlash: 'always'`, `site: 'https://herdx.com'`)  
**Verified Against:** `dist/` production build after the Cattlytics-inspired SaaS layout & theme redesign (`npm run build` exited `0`, `36 page(s) built in 2.74s`)

---

## 1. Layout & Visual Theme Summary (Preserving HerdX® Fonts & Colors)

- **Preserved Tokens (`src/styles/tokens.css` & `src/styles/global.css`):** Retained all HerdX® fonts (`Clarendon`, `Zilla Slab`, `DM Sans`, `IBM Plex Mono`) and brand colors (`#00b8b0`, `#146e67`, `#0f4f4a`, `#6a9759`, `#44754f`, `#fbad18`, `#e75d3b`, `#f8f6f1`, `#efece5`, `#131313`, `#191917`).
- **Site-Wide SaaS Theme Architecture:**
  - **Floating Pill Navigation (`src/components/Header.astro`):** Centered fixed floating white pill bar (`border-radius: 999px`) with dropdown cards, `Shop ↗`, `Login ↗`, green pill CTA button with circular badge icon, and always-visible mobile `Free Trial` pill (`390px` & `360px`).
  - **Rounded Dark Footer (`src/components/Footer.astro`) & CTA Island (`src/components/GlobalCta.astro`):** Contained rounded conversion card above a rounded-top charcoal footer featuring the 4-color `.nav-stripe` accent bar and Proverbs 27:23 stewardship block.
  - **Homepage SaaS Sections (`src/pages/index.astro`):** Dark rounded-bottom ranch hero with floating `webapp.herdx.com` HerdView® mockup, 2×2 capability widget grid, inline KPIs; bento split with vertical sector chips & gain cards; 4 vertical value-chain photo cards; dark hardware + software island; 5 interactive pill tabs; dual Chute Video & Water Monitor spotlight; highlighted HerdX® vs. legacy comparison table; 3-step onboarding cards; producer quotes (`Abel Castor`, `Joev Landron`); and centered FAQ accordion.
  - **Interior Solution & Product Layouts (`src/components/PageHero.astro`, `src/components/SolutionTemplate.astro`, `src/layouts/ArticleLayout.astro`):** Soft multi-tint SaaS wash interior heroes with overlapping capability bars, hairline `2×2` capability grids, dark hardware/software bento bands, and rounded article headers with proper fixed-header clearance.

---

## 2. Static Build, Sitemap & SEO Audit (`audit-dist.mjs`)

| Check | Result |
|---|---|
| `npm run build` | Passed (`36` rendered HTML pages + `10` static legacy redirect stubs in `dist/`) |
| Indexable/content HTML pages checked | `36` |
| Sitemap URLs in `dist/sitemap-0.xml` | `35` (all indexable pages excluding `/404.html` and legacy redirect routes) |
| Broken local `src` assets | `0` |
| Broken internal `href` targets | `0` |
| Duplicate `<title>` tags | `0` |
| Duplicate meta descriptions | `0` |
| Pages flagged with warnings (`WARN`) | `0` |

---

## 3. Multi-Viewport Headless Chrome QA (`qa-browser.mjs` via Playwright Core + Google Chrome)

All checks ran against the rebuilt `dist/` static directory served over HTTP on `127.0.0.1`:

- **Pages tested at Desktop (`1440×900`) and Mobile (`390×844`):** `24` key routes across Home, Solutions, Products, Blog, News, FAQs, Support, About, Contact, Legal, Free Trial, and Schedule Demo.
- **Full 6-viewport template sweep (`1440×900`, `1280×800`, `1024×768`, `768×1024`, `390×844`, `360×780`):** Tested across `/`, `/solutions/cow-calf/`, `/products/smart-reader/`, `/blog/`, `/contact/`.
- **Horizontal overflow failures (`scrollWidth > innerWidth`):** `0`
- **Mobile header `Free Trial` CTA visibility failures:** `0`
- **Console errors / uncaught page errors:** `0`
- **Failed local asset/page HTTP requests (`status >= 400`):** `0`

### Measured Core Web Vitals on Homepage (`/`)

| Viewport Profile | Width × Height | Measured LCP | Measured CLS |
|---|---:|---:|---:|
| Desktop | `1440 × 900` | `500 ms` | `0` |
| Laptop | `1280 × 800` | `732 ms` | `0` |
| iPad Landscape | `1024 × 768` | `452 ms` | `0.0001` |
| iPad Portrait | `768 × 1024` | `580 ms` | `0.0001` |
| Mobile | `390 × 844` | `732 ms` | `0.0001` |
| Mobile Small | `360 × 780` | `812 ms` | `0` |

---

## 4. Functional Interactive Verification

| Feature | Observed Behavior |
|---|---|
| Homepage Architecture Tabs (`#tab-btn-hsr`) | Switching pill tab makes `#tab-panel-hsr` visible (`hsrPanelVisible: true`) |
| Floating Nav Dropdown + `Escape` | Clicking `.has-dropdown .nav-trigger` sets `aria-expanded="true"`; pressing `Escape` resets `aria-expanded="false"` |
| Cookie Consent Banner (`#cookie-deny`) | Stores `'essential'` in `localStorage` key `herdx_cookie_consent_v1` |
| Blog & News Filtering (`/blog/`) | `13` initial cards; `[data-filter="news"]` shows `4` cards; `"USDA"` search narrows to `1` card |
| Contact Form (`/contact/`) | Empty submit surfaces `#err-first`: `"Please enter your first name."`; valid submit without `PUBLIC_CONTACT_FORM_ENDPOINT` displays an honest warning with `mailto:info@herdx.com`, `(844) 437-3948`, or Calendly |
| Mobile Drawer (`360 × 780`) | `.header-trial-btn` stays visible without opening the drawer; `#mobile-menu-toggle` opens (`true`) and closes (`false`) `#mobile-drawer` cleanly |
