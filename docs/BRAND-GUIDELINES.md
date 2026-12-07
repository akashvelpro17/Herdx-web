# HerdX® Brand Guidelines & Design Tokens

## 1. Brand Marks (Unmodified Vector Originals)

All logo assets in `public/icons/` were copied verbatim from official HerdX® vector files without altering path geometry:
- `herdx-logo-white.svg` (`149×40`) — Used on dark header and dark charcoal footer surfaces.
- `herdx-logo-black.svg` (`149×41`) — For light-surface brand usage and Schema.org Organization logo.
- `herdx-logo-dark.svg` & `herdx-logo-tagline-dark.svg` — Vector originals.
- `herdx-x-brand.svg` & `herdx-x-white.svg` — Circular HerdX® mark used for favicon and subtle section watermarks.

## 2. Color System (WCAG 2.2 AA Accessible Synthesis)

Synthesized from live `https://herdx.com/` Elementor global styles, `https://herdxstgdev.wpengine.com/`, and the `HerdX-Website-HQ.html` visual reference:

| Token | Hex | Role |
|---|---|---|
| `--teal-brand` | `#00B8B0` | Official HerdX® brand teal accent |
| `--teal` | `#39B5AD` | Interactive accent & stripe teal |
| `--teal-deep` | `#146E67` | Primary accessible teal buttons & links (`5.98:1` on white) |
| `--teal-ink` | `#0F4F4A` | Deep editorial headings & hero/panel dark teal (`9.6:1` on cream) |
| `--green-deep` | `#44754F` | Official HerdX® primary CTA green (`5.44:1` on white) |
| `--green` | `#6A9759` | Secondary ranch green & stripe finish |
| `--amber-brand` | `#FBAD18` | Official HerdX® gold accent / highlight |
| `--amber-deep` | `#8F5700` | Accessible amber text on light cream/white |
| `--terra-brand` | `#F15B25` | Official HerdX® orange / terracotta accent |
| `--terra-deep` | `#B93B1F` | High-contrast terracotta CTA bands & alerts (`5.75:1` on white) |
| `--cream` | `#F8F6F1` | Primary warm ranch paper canvas |
| `--cream-2` | `#EFECE5` | Secondary alternating editorial background |
| `--black` | `#131313` | Global header & dark proof background |
| `--charcoal` | `#191917` | Global footer background |

Signature 4-color header accent stripe (`.nav-stripe`): `5px` gradient across `--teal-brand`, `--amber-brand`, `--terra-brand`, and `--green`.

## 3. Typography System

All fonts are self-hosted in `public/fonts/` as `.woff2` files (zero Google Fonts runtime latency):
- **Display & Headings (`--font-display`):** `Zilla Slab` (400, 600 normal & italic) paired with original `Clarendon` (`clarendon-regular.woff2` recovered from staging).
- **Body & UI (`--font-sans`):** `DM Sans` (variable weight 400–700).
- **Metadata & Eyebrows (`--font-mono`):** `IBM Plex Mono` (400, 500) uppercase `0.74rem`, `0.18em` tracking.

## 4. Global Navigation & Dual-CTA System

- **Desktop Header:** Utility bar (`(844) 437-3948`, trial note, `Shop ↗`, `Customer Login ↗`, `Schedule Live Demo`) + main navigation (`Solutions ▾`, `Products ▾`, `Resources ▾`, `About Us`, `Contact`, and primary `Start Free Trial` button).
- **Mobile Header:** Always displays the `Free Trial` CTA button outside the hamburger drawer (`<= 960px` and down to `360px`).
- **Global Conversion Band (`GlobalCta.astro`):** Primary **`Start Free Trial`** (`https://webapp.herdx.com/#/signup`) and Secondary **`Schedule Live Demo`** (`/schedule-demo/`).
