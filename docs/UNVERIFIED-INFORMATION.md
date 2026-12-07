# Unverified Information & Items Flagged for HerdX Business/Legal Approval

Per Prompt 00, Prompt 06, and Prompt 19, the items below were identified across the reference materials and require explicit sign-off by HerdX leadership, marketing, or legal counsel prior to DNS cutover.

## 1. Software Pricing Discrepancy (`$9.99/mo` vs `$228.00/yr`)
- **Staging reference (`herdxstgdev.wpengine.com`):** Promotional banner and FAQs mention `"Starting at $9.99/mo. No Contract. Low Minimum."`
- **Live Shopify Store (`shop.herdx.com/products.json`):** Lists `"HerdView® Mobile App & Data Insights - Annual Subscription"` at **`$228.00`** (`$19.00/month` annualized).
- **July 2026 App EULA (`HerdX - APp - Terms Condition inc Free App trial - 7-09-26.docx`):** Confirms a **14-day free Trial period with no payment required during the trial**.
- **Action implemented:** Pages emphasize the verified 14-day free trial and note both the `$228/yr` store listing and the need to confirm current pricing with sales rather than presenting `$9.99/mo` as guaranteed current pricing.
- **Owner:** HerdX Finance / Sales.

## 2. Privacy Policy Legacy Template Language (`/privacy-policy/`)
- **Finding:** Sections 3 and 4 of the recovered Privacy Policy from `herdxstgdev.wpengine.com/privacy-policy/` contain leftover non-agricultural template phrases (`"order food through our venue, golf club, restaurant and other partners"` and `"restaurant partners"`).
- **Email Normalization:** Replaced `info@herdxstgdev.wpengine.com` with `info@herdx.com` and flagged the policy with an editorial notice on `/privacy-policy/`.
- **Action required:** Legal counsel must review and approve an updated Privacy Policy (and confirm cookie/GTM disclosures and GDPR/UK/US state privacy clauses) before production launch.

## 3. Terms & Conditions & App EULA Alignment (`/terms-conditions/`)
- **Finding:** Two separate documents exist: the Website & Store Terms (last updated `6/16/23` on staging) and the HerdView® Application End-User License Agreement (`7/09/26`).
- **Action required:** Legal counsel should confirm effective dates, Dallas County TX vs. general United States governing-law wording, and store link alignment with `shop.herdx.com`.

## 4. Beef-on-Dairy Solution Positioning (`/solutions/beef-on-dairy/`)
- **Finding:** Live `herdx.com` explicitly features `Beef-on-dairy` (`inventory`, `treatments`, `movement`, `loadouts`), whereas `herdxstgdev.wpengine.com` did not have a standalone Beef-on-Dairy page.
- **Action implemented:** Page built strictly around verified HerdX capabilities (calf ID, origin tracking, treatments, weight tracking, multi-site transfers, USDA 840 paired tags) with zero claims of dairy milk-yield control or genomic predictions.
- **Owner:** HerdX Product Marketing.

## 5. Contact Form Backend Integration (`/contact/`)
- **Finding:** WordPress `WPForms` on staging and Elementor forms on `herdx.com` rely on server-side PHP nonces/handlers unavailable on static hosting.
- **Action implemented:** `ContactForm.astro` validates inputs client-side and supports `PUBLIC_CONTACT_FORM_ENDPOINT`. Until configured in `.env`, the form **does not** simulate a false submission—it warns honestly and offers a prefilled `mailto:info@herdx.com` draft, phone `(844) 437-3948`, or `/schedule-demo/` Calendly booking.
- **Owner:** HerdX Engineering / CRM Admin.

## 6. Post-Launch CMS / Editing Workflow
- **Finding:** Blog & News articles currently live as Markdown files in `src/content/articles/` (Astro Content Collections).
- **Action required:** Confirm whether the marketing team will manage articles via Git/Markdown (or headless CMS / Decap / Sanity hookup later) after launch.

## 7. Hardware Technical Spec Confirmations
- **Note:** Read range `"up to 60 ft"` (tags) and `"over 30 ft"` (handheld), HSR® battery (`72 hrs Monitoring / 28 hrs Rapid Counting`), IP65 rating, `10 lbs` approximate weight, and `4.92 ft (1.5 m)` drop test come directly from existing HerdX staging pages/news. Engineering should confirm whether any 2026 hardware revisions changed these figures.
