# HerdX® Pre-Launch Checklist

- [x] Official HerdX® SVG logos extracted verbatim without modification (`public/icons/`)
- [x] Verified brand colors & typography system consolidated (`src/styles/tokens.css`, `public/fonts/`)
- [x] Homepage & reusable page templates built (`index.astro`, `SolutionTemplate.astro`, `ArticleLayout.astro`, `BaseLayout.astro`)
- [x] All 22+ core routes & 13 preserved `/blog/*` & `/news/*` article pages implemented in rendered static HTML
- [x] Production `Shop` (`https://shop.herdx.com/`), `Customer Login` (`https://webapp.herdx.com/`), `Free Trial` (`https://webapp.herdx.com/#/signup`), and `Calendly Demo` (`https://calendly.com/d/z7c-j6y-w6k/herdview-technology-demo`) verified live (HTTP 200)
- [x] 14-day free trial terms verified from July 2026 HerdView® EULA
- [x] All 74 images optimized locally to WebP with explicit `width` and `height` attributes
- [x] XML sitemap (`@astrojs/sitemap`) & `robots.txt` configured for `https://herdx.com`
- [x] Legacy URL redirect mapping documented (`docs/URL-REDIRECTS.csv` & `astro.config.mjs`)
- [ ] Configure `PUBLIC_CONTACT_FORM_ENDPOINT` in production `.env` for live CRM/email delivery on `/contact/`
- [ ] HerdX Leadership sign-off on `$9.99/mo` vs `$228.00/yr` pricing wording
- [ ] Legal Counsel sign-off on cleaned Privacy Policy (`/privacy-policy/`) & Terms (`/terms-conditions/`)
- [ ] Product Marketing sign-off on Beef-on-Dairy page (`/solutions/beef-on-dairy/`)
- [ ] Configure hosting-level 301 HTTP redirects from `docs/URL-REDIRECTS.csv` (Netlify `_redirects` / Cloudflare / Nginx)
- [ ] Configure `PUBLIC_GTM_ID` consent mapping & verify live DNS / SSL cutover rollback plan
