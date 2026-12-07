export interface NavItem {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface NavDropdown {
  label: string;
  href: string;
  items: NavItem[];
}

export const SITE = {
  brandName: 'HerdX®',
  legalName: 'HerdX, Inc.',
  tagline: 'Know Your Herd®',
  secondaryTagline: 'Smarter. Every Day.',
  domain: 'https://herdx.com',
  description:
    'HerdX connects cattle management software (HerdView®), UHF RFID cattle ear tags, Smart Readers, Handheld Readers, and Area Monitoring in one platform built for cow-calf, backgrounder, feedlot, and beef-on-dairy operations.',
  address: {
    street: '166 Leslie Street',
    city: 'Dallas',
    state: 'TX',
    zip: '75207',
    country: 'US',
    full: '166 Leslie Street, Dallas, TX 75207',
    mapsUrl:
      'https://www.google.com/maps/place/166+Leslie+St,+Dallas,+TX+75207,+USA/@32.7885343,-96.8203406,17z',
  },
  phone: '(844) 437-3948',
  phoneHref: 'tel:+18444373948',
  storePhone: '1-888-694-3739',
  storePhoneHref: 'tel:+18886943739',
  email: 'info@herdx.com',
  supportEmail: 'support@herdx.com',
  social: {
    facebook: 'https://www.facebook.com/HerdXInc',
    instagram: 'https://www.instagram.com/herdxinc/',
    linkedin: 'https://www.linkedin.com/company/herdx-inc/',
    x: 'https://x.com/HerdXInc',
    youtube: 'https://www.youtube.com/@herdxinc.9986',
  },
} as const;

export const EXTERNAL_URLS = {
  shop: import.meta.env.PUBLIC_SHOP_URL || 'https://shop.herdx.com/',
  customerLogin: import.meta.env.PUBLIC_APP_LOGIN_URL || 'https://webapp.herdx.com/',
  freeTrialSignup: import.meta.env.PUBLIC_FREE_TRIAL_URL || 'https://webapp.herdx.com/#/signup',
  demoBooking:
    import.meta.env.PUBLIC_DEMO_BOOKING_URL ||
    'https://calendly.com/d/z7c-j6y-w6k/herdview-technology-demo',
  shopProducts: {
    smartReader: 'https://shop.herdx.com/products/herdview%C2%AE-smart-reader-hsr%C2%AE',
    smartReaderBundle: 'https://shop.herdx.com/products/herdview%C2%AE-smart-reader-bundle',
    handheldReader: 'https://shop.herdx.com/products/handheld-reader',
    sledReader: 'https://shop.herdx.com/products/r6-sled-reader',
    uhfTagsStandard: 'https://shop.herdx.com/products/uhf-rfid-cattle-tags',
    uhfTagsCompact: 'https://shop.herdx.com/products/uhf-cattle-tags-3-1-8-x-2-3-8',
    pairedTags840: 'https://shop.herdx.com/products/uhf-lf-paired-tag-set',
    tagApplicator: 'https://shop.herdx.com/products/tag-applicator-1',
    secondaryAntenna: 'https://shop.herdx.com/products/secondary-antenna',
    solarPanel: 'https://shop.herdx.com/products/solar-panel',
    softwareAnnual: 'https://shop.herdx.com/products/herdview%C2%AE-mobile-app',
  },
} as const;

export const NAV_DROPDOWNS: NavDropdown[] = [
  {
    label: 'Solutions',
    href: '/solutions/',
    items: [
      {
        label: 'Solutions Overview',
        href: '/solutions/',
        description: 'Connected records across every stage of cattle production.',
      },
      {
        label: 'Cow-Calf Operations',
        href: '/solutions/cow-calf/',
        description: 'Breeding, calving, parentage, treatments, and pasture inventory.',
      },
      {
        label: 'Backgrounders & Stockers',
        href: '/solutions/backgrounders/',
        description: 'Receiving, source comparison, weight gain, ADG, and closeout costs.',
      },
      {
        label: 'Feedlots',
        href: '/solutions/feedlots/',
        description: 'Pen inventory, chute workflows, rapid counting, and loadouts.',
      },
      {
        label: 'Beef-on-Dairy',
        href: '/solutions/beef-on-dairy/',
        description: 'Calf ID, origin traceability, treatment logs, and multi-site transfers.',
      },
      {
        label: 'Area Monitoring',
        href: '/solutions/area-monitoring/',
        description: 'Automated 24/7 water and feed attendance alerts with HerdView®.',
      },
    ],
  },
  {
    label: 'Products',
    href: '/products/',
    items: [
      {
        label: 'All Products Overview',
        href: '/products/',
        description: 'Explore the complete HerdX software and RFID hardware ecosystem.',
      },
      {
        label: 'HerdView® Software',
        href: '/products/cattle-management-software/',
        description: 'iOS, Android, and Web cattle management platform.',
      },
      {
        label: 'RFID Cattle Tags',
        href: '/products/rfid-cattle-tags/',
        description: 'Passive UHF ear tags and paired UHF / USDA 840 LF tag sets.',
      },
      {
        label: 'HerdView® Insights',
        href: '/products/herdview-insights/',
        description: 'Web-based herd analytics, time-spent reporting, and closeout data.',
      },
      {
        label: 'Smart Reader (HSR®)',
        href: '/products/smart-reader/',
        description: 'Solar-powered, cellular & Bluetooth UHF reader for pastures and chutes.',
      },
      {
        label: 'Handheld & Sled Readers',
        href: '/products/handheld-reader/',
        description: 'Portable UHF scanning over 30 feet in Android or BYOD Sled models.',
      },
    ],
  },
  {
    label: 'Resources',
    href: '/blog/',
    items: [
      {
        label: 'Blog & News',
        href: '/blog/',
        description: 'Cattle management articles, USDA EID updates, and HerdX news.',
      },
      {
        label: 'Frequently Asked Questions',
        href: '/faqs/',
        description: 'Direct answers on software, tags, readers, trials, and support.',
      },
      {
        label: 'Customer Support',
        href: '/support/',
        description: '3-step installation guide, app training, and technical assistance.',
      },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Solutions',
    links: [
      { label: 'Solutions Overview', href: '/solutions/' },
      { label: 'Cow-Calf Operations', href: '/solutions/cow-calf/' },
      { label: 'Backgrounders & Stockers', href: '/solutions/backgrounders/' },
      { label: 'Feedlots', href: '/solutions/feedlots/' },
      { label: 'Beef-on-Dairy', href: '/solutions/beef-on-dairy/' },
      { label: 'Area Monitoring', href: '/solutions/area-monitoring/' },
    ],
  },
  {
    heading: 'Products',
    links: [
      { label: 'Products Overview', href: '/products/' },
      { label: 'HerdView® Software', href: '/products/cattle-management-software/' },
      { label: 'RFID Cattle Tags', href: '/products/rfid-cattle-tags/' },
      { label: 'HerdView® Insights', href: '/products/herdview-insights/' },
      { label: 'Smart Reader (HSR®)', href: '/products/smart-reader/' },
      { label: 'Handheld & Sled Readers', href: '/products/handheld-reader/' },
    ],
  },
  {
    heading: 'Resources & Company',
    links: [
      { label: 'Blog & News', href: '/blog/' },
      { label: 'FAQs', href: '/faqs/' },
      { label: 'Customer Support', href: '/support/' },
      { label: 'About HerdX', href: '/about/' },
      { label: 'Contact Us', href: '/contact/' },
      { label: 'Start Free Trial', href: '/free-trial/' },
      { label: 'Schedule Live Demo', href: '/schedule-demo/' },
    ],
  },
];
