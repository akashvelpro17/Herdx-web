import { EXTERNAL_URLS } from './site';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductSummary {
  slug: string;
  href: string;
  name: string;
  category: 'Software & Analytics' | 'RFID Hardware' | 'Connected Solutions';
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  shopUrl?: string;
  shopLabel?: string;
  priceNote?: string;
  highlights: string[];
}

export const PRODUCTS_CATALOG: ProductSummary[] = [
  {
    slug: 'cattle-management-software',
    href: '/products/cattle-management-software/',
    name: 'HerdView® Cattle Management Software',
    category: 'Software & Analytics',
    tagline: 'iOS, Android, and Web livestock record-keeping built for chute side and office.',
    description:
      'Bring individual animal inventory, breeding and pregnancy checks, chute-side treatments, feed rations, transfers, and closeout reports together with unlimited crew logins.',
    image: '/images/app/ipad-dashboard.webp',
    imageAlt: 'HerdView cattle management software running on an iPad tablet',
    shopUrl: EXTERNAL_URLS.shopProducts.softwareAnnual,
    shopLabel: 'View Annual Subscription',
    priceNote: '14-day free trial (no payment required); $228/yr listed on shop.herdx.com',
    highlights: [
      'Works offline in pastures and syncs automatically',
      'Unlimited users, sites, pens, and head count',
      'Express chute mode and treatment withdrawal tracking',
    ],
  },
  {
    slug: 'herdview-insights',
    href: '/products/herdview-insights/',
    name: 'HerdView® Insights',
    category: 'Software & Analytics',
    tagline: 'Web-based analytics studio turning herd activity and costs into clear decisions.',
    description:
      'Included with an active HerdView® account on the web portal. Drill down across inventory, treatments, source performance, ADG, closeout margins, and Area Monitoring time-spent reports.',
    image: '/images/app/herdview-insights.webp',
    imageAlt: 'HerdView Insights web data studio showing animal attendance and analytics charts',
    priceNote: 'Included with active HerdView® web account',
    highlights: [
      'Filter by site, pen/pasture, reader, or Tag ID',
      'Time-spent averages, standard deviations & outlier flags',
      'Downloadable reports for ranch and closeout analysis',
    ],
  },
  {
    slug: 'rfid-cattle-tags',
    href: '/products/rfid-cattle-tags/',
    name: 'RFID Cattle Ear Tags',
    category: 'RFID Hardware',
    tagline: 'Passive UHF ear tags and paired UHF / USDA 840 LF tag sets engineered for ranch durability.',
    description:
      'Battery-free Ultra-High-Frequency ear tags with QR barcodes, tamper-evident design, high-contrast last-4 visual numbers, and read distances up to 60 feet depending on reader setup.',
    image: '/images/hardware/paired-uhf-lf-840-tags.webp',
    imageAlt: 'HerdX UHF and USDA 840 LF paired RFID cattle ear tag set',
    shopUrl: EXTERNAL_URLS.shopProducts.uhfTagsStandard,
    shopLabel: 'Shop RFID Tags',
    priceNote: 'From $3.49 / tag (compact UHF) to $5.75 / paired 840 set on shop.herdx.com',
    highlights: [
      'Passive UHF — zero batteries or charging needed',
      'Available in Standard, Compact, and Paired USDA 840 sets',
      'Compatible with red or blue universal applicators',
    ],
  },
  {
    slug: 'smart-reader',
    href: '/products/smart-reader/',
    name: 'HerdView® Smart Reader (HSR®)',
    category: 'RFID Hardware',
    tagline: 'Solar-powered, cellular & Bluetooth UHF reader for chutes, gates, and water troughs.',
    description:
      'RFID Journal Awards Best New Product finalist. Mounts in 20–30 minutes without hard-wiring, reads fast-moving cattle accurately, meshes multiple units via Bluetooth, and powers Area Monitoring.',
    image: '/images/hardware/hsr-front.webp',
    imageAlt: 'HerdView Smart Reader (HSR) UHF RFID cattle reader front view',
    shopUrl: EXTERNAL_URLS.shopProducts.smartReader,
    shopLabel: 'Shop Smart Reader',
    priceNote: '$2,295.00 unit / $3,320.00 bundle listed on shop.herdx.com',
    highlights: [
      'IP65 weather-sealed enclosure with embedded antennas',
      'Up to 72 hrs Monitoring Mode / 28 hrs Rapid Counting battery',
      'Solar 30W or 12V DC power + cellular cloud telemetry',
    ],
  },
  {
    slug: 'handheld-reader',
    href: '/products/handheld-reader/',
    name: 'Handheld Reader (HHR™) & R6 Sled',
    category: 'RFID Hardware',
    tagline: 'Portable UHF scanning over 30 feet in dedicated Android HHR™ or BYOD Sled models.',
    description:
      'Count pastures from the pickup cab, pull up individual animal records chute-side, run inventory sessions, or locate specific animals inside crowded pens.',
    image: '/images/hardware/hhr-and-sled.webp',
    imageAlt: 'HerdView Android Handheld Reader and R6 Sled Reader side by side',
    shopUrl: EXTERNAL_URLS.shopProducts.handheldReader,
    shopLabel: 'Shop Handheld Readers',
    priceNote: '$1,295.00 Handheld / $945.00 R6 Sled listed on shop.herdx.com',
    highlights: [
      'Over 30-foot UHF cattle ear tag read distance',
      'Android HHR™ or R6 Sled paired with your iOS/Android phone',
      'Drop-tested 4.92 ft (1.5 m) onto concrete; glove-friendly Gorilla Glass',
    ],
  },
  {
    slug: 'area-monitoring',
    href: '/solutions/area-monitoring/',
    name: 'Intelligent Area Monitoring',
    category: 'Connected Solutions',
    tagline: 'Automated 24/7 water and feed attendance alerts synced to your pocket.',
    description:
      'Pairs HerdX® UHF ear tags, solar-powered HSR® readers at water troughs or feed bunks, and HerdView® cloud alerts to flag animals missing from their normal routine.',
    image: '/images/ranch/cattle-at-water-hsr.webp',
    imageAlt: 'HerdView Smart Reader monitoring cattle at a ranch water trough',
    shopUrl: EXTERNAL_URLS.shopProducts.smartReaderBundle,
    shopLabel: 'Shop Monitoring Bundle',
    priceNote: 'Requires HerdX® tags, HSR® with cellular connection, and HerdView®',
    highlights: [
      'Flags off-pattern water or feed visits sooner',
      'Absence and recovery detection alerts in HerdView®',
      'Tracks daily time spent at reader zones across enclosures',
    ],
  },
];

export const HSR_SPECS: ProductSpec[] = [
  { label: 'Enclosure Protection', value: 'IP65-rated sealed weatherproof housing' },
  { label: 'Power Options', value: 'Rechargeable Li-Ion battery, 30W solar panel, or 12V DC charger' },
  { label: 'Battery Runtime', value: 'Up to 72 hours (Monitoring Mode) / 28 hours (Rapid Counting Mode)' },
  { label: 'Wireless Connectivity', value: 'Built-in cellular cloud telemetry + Bluetooth for multi-reader meshing & mobile sync' },
  { label: 'Antennas & Expansion', value: 'Embedded UHF antennas + expansion port for Secondary Antenna (6 ft or 20 ft cables)' },
  { label: 'Installation Time', value: 'Typically 20–30 minutes via pole, trough, or gate mount brackets; single-bolt portability' },
  { label: 'Approximate Weight', value: 'Approx. 10 lbs (portable for moving between water points, alleys, and trucks)' },
  { label: 'Recognition', value: 'RFID Journal Awards — Best New Product Finalist (17th Annual Awards)' },
];

export const HHR_SPECS: ProductSpec[] = [
  { label: 'Available Models', value: 'Android HHR™ (integrated rugged device) & R6 Sled Reader (pairs with iOS or Android BYOD)' },
  { label: 'UHF Read Distance', value: 'Over 30 feet (UHF passive ear tags)' },
  { label: 'Drop & Tumble Durability', value: 'Drop-tested up to 4.92 ft (1.5 m) onto concrete; 1,000 consecutive 1.6 ft (0.5 m) tumbles' },
  { label: 'Housing Construction', value: 'Two-K injection shock-proof polymer enclosure' },
  { label: 'Display (Android HHR™)', value: 'Corning® Gorilla® Glass with anti-fingerprint coating; wet-finger & gloved-hand touch support' },
  { label: 'Field Workflows', value: 'Add inventory, view/edit records, counting sessions, transfers, Animal/Tag Locator, device management' },
];

export const TAG_SPECS: ProductSpec[] = [
  { label: 'RFID Frequency & Power', value: 'Passive Ultra-High-Frequency (UHF) — never requires batteries or charging' },
  { label: 'Available Tag Formats', value: 'UHF Standard (4 1/8" × 3"), UHF Compact (3 1/8" × 2 3/8"), Paired UHF + LF USDA 840 Set' },
  { label: 'Visual & Barcode ID', value: '15-digit unique ID, large high-contrast last 4 digits, QR barcode, optional custom ranch back print' },
  { label: 'Read Distance', value: 'Up to 60 feet (varies by reader configuration and environment)' },
  { label: 'Security & Compliance', value: 'Tamper-evident two-piece dart/button retention; engineered for ICAR and USDA compliance' },
  { label: 'Tag Applicator', value: 'Compatible with HerdX® Tag Applicator or standard red / blue universal taggers' },
];
