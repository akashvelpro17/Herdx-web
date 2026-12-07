export interface FaqItem {
  id: string;
  question: string;
  directAnswer: string;
  details?: string;
  relatedLink?: { label: string; href: string };
}

export interface FaqCategory {
  id: string;
  title: string;
  description: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    description: 'What you need to start tracking cattle with HerdX® and how setup works.',
    items: [
      {
        id: 'use-without-hsr',
        question: 'Can I use HerdX tags and the HerdView® app without an HSR® Smart Reader?',
        directAnswer:
          'Yes. You can start with just HerdX® RFID cattle tags and the HerdView® app on your iPhone, Android smartphone, or web browser.',
        details:
          'Open the HerdView® app and scan the unique QR/barcode on each tag with your phone camera to add cattle, track individual animal records, log treatments, and manage inventory. You can add a Smart Reader (HSR®) or Handheld Reader (HHR™) whenever your operation needs automated Area Monitoring or long-range UHF bulk counting.',
        relatedLink: { label: 'Explore HerdView® Software', href: '/products/cattle-management-software/' },
      },
      {
        id: 'what-to-get-started',
        question: 'What do I need to get started?',
        directAnswer:
          'At minimum, you need an active HerdView® account (starting with a 14-day free trial) and HerdX® tags if you want RFID/QR tag scanning.',
        details:
          'Most operations set up in less than a day without running underground wiring or servers. You can begin with tags and the app, and add handheld readers, sled readers, or solar-powered Smart Readers as your needs grow.',
        relatedLink: { label: 'Start 14-Day Free Trial', href: '/free-trial/' },
      },
      {
        id: 'setup-difficulty',
        question: 'How long does it take to install the HerdView® Smart Reader (HSR®) system?',
        directAnswer:
          'Most Smart Reader installations take less than a day, with each unit typically mounted in 20 to 30 minutes.',
        details:
          'The HSR® is a plug-and-play system powered by a rechargeable Li-Ion battery and 30W solar panel with built-in cellular connectivity—no hard-wiring, Wi-Fi routers, or underground power trenches required.',
        relatedLink: { label: 'View 3-Step Installation Guide', href: '/support/' },
      },
    ],
  },
  {
    id: 'software-trial',
    title: 'Software & Free Trial',
    description: 'How the 14-day free trial works, offline pasture use, and data exports.',
    items: [
      {
        id: 'trial-terms',
        question: 'How does the HerdView® 14-day free trial work?',
        directAnswer:
          'HerdView® includes a 14-day free trial period with no payment required during the trial.',
        details:
          'Create an account at the HerdView® web portal to explore animal inventory, health and treatment logging, chute workflows, and reporting. After the 14-day evaluation period, you can choose an active HerdView® subscription plan.',
        relatedLink: { label: 'View Free Trial Details', href: '/free-trial/' },
      },
      {
        id: 'offline-use',
        question: 'Does the HerdView® app work offline without cellular signal?',
        directAnswer:
          'Yes. Core field workflows work offline in pastures and barns without cellular or Wi-Fi service, and sync automatically once signal returns.',
        details:
          'Offline capabilities include adding cattle to inventory, running counting sessions, logging outgoing and receiving transfers, and selecting multiple animals by scanning. Daily Intelligent Area Monitoring reports require a cellular connection from the HSR® to transmit to the cloud.',
      },
      {
        id: 'export-data',
        question: 'Can I export my cattle records and reports from HerdView®?',
        directAnswer:
          'Yes. You can export animal records from the app and download HerdView® Insights reports directly to your computer.',
        details:
          'App exports can be delivered through your registered email address, and HerdView® Insights provides downloadable CSV/report data filtered by ranch site, pen/pasture, tag ID, or date range.',
      },
      {
        id: 'book-demo',
        question: 'Can I schedule a live demonstration before starting?',
        directAnswer:
          'Yes. You can book a personalized live demo directly with the HerdX® team to walk through your operation’s workflow.',
        relatedLink: { label: 'Schedule a Live Demo', href: '/schedule-demo/' },
      },
    ],
  },
  {
    id: 'pricing-subscriptions',
    title: 'Pricing & Subscriptions',
    description: 'Plans, user/animal limits, and how HerdX pricing is structured.',
    items: [
      {
        id: 'unlimited-records',
        question: 'Are there limits on users, ranch sites, pens, or head count in HerdView®?',
        directAnswer:
          'No. You can add unlimited users, ranch sites, pens or pastures, and animals within your organization.',
        details:
          'Every hand on your crew can have their own login across phones, tablets, and desktop browsers without extra per-seat software fees.',
      },
      {
        id: 'pricing-structure',
        question: 'How are HerdView® software and HerdX® hardware priced?',
        directAnswer:
          'The mobile/web app can be evaluated free for 14 days without payment, and hardware is sold separately with low minimums through the official HerdX® Store.',
        details:
          'Published storefront listings on shop.herdx.com currently show the HerdView® Mobile App & Data Insights annual subscription at $228.00/year, while select legacy promotional materials referenced plans starting at $9.99/month. Hardware kits—including UHF cattle tags, Handheld Readers, R6 Sled Readers, and HSR® Smart Reader bundles—are priced transparently in the online store with no long-term lock-in contracts.',
        relatedLink: { label: 'Visit Official HerdX® Store', href: 'https://shop.herdx.com/' },
      },
    ],
  },
  {
    id: 'rfid-tags',
    title: 'RFID Cattle Tags',
    description: 'Battery-free passive UHF ear tags, USDA 840 compliance, numbering, and applicators.',
    items: [
      {
        id: 'tag-batteries',
        question: 'Do HerdX® RFID cattle ear tags require batteries or charging?',
        directAnswer:
          'No. HerdX® ear tags use passive Ultra-High-Frequency (UHF) RFID technology and never require batteries or charging.',
      },
      {
        id: 'tag-durability',
        question: 'How durable are HerdX® RFID ear tags and do they meet USDA/ICAR standards?',
        directAnswer:
          'HerdX® tags are tamper-evident, engineered to withstand water, mud, temperature swings, and pasture wear for the life of the animal, and are designed for ICAR and USDA compliance.',
        details:
          'For interstate movement compliance under USDA APHIS EID rules, HerdX® also offers paired UHF & LF USDA 840 official ear tag sets.',
        relatedLink: { label: 'Explore RFID Cattle Tags', href: '/products/rfid-cattle-tags/' },
      },
      {
        id: 'tag-numbering-colors',
        question: 'Can I choose tag colors, sizes, or custom ranch printing?',
        directAnswer:
          'Yes. HerdX® offers multiple sizes and color options, large visual last-4-digit numbering, and customizable backs with your ranch name and details.',
        details:
          'Every tag carries a unique 15-digit ID and QR barcode. Depending on order volume, customers can also request specific number sequences. Spare darts/buttons are included with tags and sold separately if extras are needed.',
      },
      {
        id: 'tag-applicator',
        question: 'What tagger applicator works with HerdX® ear tags?',
        directAnswer:
          'HerdX® RFID tags work with a red or blue universal tag applicator, which can also be ordered directly from the HerdX® Store.',
      },
      {
        id: 'other-tags',
        question: 'Do HerdX® readers scan non-HerdX LF tags, or can I still record existing visual/840 IDs?',
        directAnswer:
          'HerdX® UHF readers are built for HerdX® UHF tags, and the HerdView® app lets you enter secondary visual IDs and USDA 840 tag numbers manually on every animal record.',
      },
    ],
  },
  {
    id: 'rfid-readers',
    title: 'RFID Readers',
    description: 'Fixed/portable HSR® Smart Readers, Android HHR™, and BYOD R6 Sled Readers.',
    items: [
      {
        id: 'hsr-power',
        question: 'How is the HerdView® Smart Reader (HSR®) powered and how long does the battery last?',
        directAnswer:
          'The HSR® uses rechargeable Li-Ion batteries charged by a 30W solar panel or 12V DC charger, delivering up to 72 hours in Monitoring Mode and 28 hours in Rapid Counting Mode.',
        relatedLink: { label: 'Explore Smart Reader (HSR®)', href: '/products/smart-reader/' },
      },
      {
        id: 'hsr-weather-mesh',
        question: 'Is the HSR® weatherproof and can multiple readers work together?',
        directAnswer:
          'Yes. The HSR® has an IP65-rated sealed enclosure for outdoor conditions and includes built-in Bluetooth to mesh multiple HSR® units together.',
        details:
          'Meshing multiple HSR® units or connecting a Secondary Antenna expands coverage across wide gates, pens, and fast-moving cattle.',
      },
      {
        id: 'hhr-options',
        question: 'What is the difference between the Android HHR™ and the R6 Sled Reader?',
        directAnswer:
          'The Android HHR™ is an all-in-one rugged handheld RFID reader with a built-in screen, while the R6 Sled Reader pairs with your own Android or iOS phone or tablet.',
        details:
          'Both portable options deliver UHF read distances exceeding 30 feet and let crews add inventory, edit animal records, run counting sessions, log transfers, and locate individual tags in pens or pastures.',
        relatedLink: { label: 'Compare Handheld & Sled Readers', href: '/products/handheld-reader/' },
      },
    ],
  },
  {
    id: 'area-monitoring',
    title: 'Area Monitoring',
    description: 'How RFID attendance tracking works at water troughs and feed bunks.',
    items: [
      {
        id: 'how-area-monitoring-works',
        question: 'How does HerdView® Intelligent Area Monitoring work?',
        directAnswer:
          'An HSR® Smart Reader mounted at a designated water trough or feed bunk logs tagged cattle visits and sends absence or detection alerts when animals stop visiting on their normal routine.',
        details:
          'Because a drop in water or feed attendance is often an early behavioral indicator before outward visual signs appear, alerts notify your crew in HerdView® so you can check the specific animal sooner. Area Monitoring tracks attendance at reader zones—it is not a continuous GPS location tracker or a veterinary medical diagnosis.',
        relatedLink: { label: 'Explore Area Monitoring', href: '/solutions/area-monitoring/' },
      },
      {
        id: 'hsr-network',
        question: 'Does Area Monitoring require cellular connectivity?',
        directAnswer:
          'Yes. While chute counting, inventory, and transfers work offline via Bluetooth/app, automated daily Area Monitoring cloud alerts require cellular signal at the HSR®.',
      },
    ],
  },
  {
    id: 'device-compatibility',
    title: 'Device Compatibility',
    description: 'Phones, tablets, desktop web access, and cross-device syncing.',
    items: [
      {
        id: 'supported-devices',
        question: 'What phones, tablets, and computers work with HerdView®?',
        directAnswer:
          'HerdView® runs on iOS (iPhone/iPad), Android devices, and modern desktop web browsers via webapp.herdx.com.',
        details:
          'Data updates made in the field on mobile or handheld devices sync automatically to the web application and HerdView® Insights studio once connected.',
      },
    ],
  },
  {
    id: 'account-support',
    title: 'Account & Technical Support',
    description: 'Getting setup help, training sessions, and contacting HerdX® support.',
    items: [
      {
        id: 'support-available',
        question: 'What training and customer support does HerdX® provide?',
        directAnswer:
          'HerdX® provides self-installation instructions, training sessions, and ongoing phone and email support directly from our Dallas, Texas team.',
        details:
          'Reach our support team at (844) 437-3948 (or 1-888-694-3739 for store orders) or email info@herdx.com / support@herdx.com.',
        relatedLink: { label: 'Visit Support Center', href: '/support/' },
      },
    ],
  },
];
