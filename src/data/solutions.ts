export interface SolutionOperation {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  accentColor: 'green' | 'teal' | 'amber' | 'terra';
  heroHeadline: string;
  heroSummary: string;
  image: string;
  imageAlt: string;
  tags: string[];
  painPoints: string[];
  capabilities: { title: string; detail: string }[];
  workflowSteps: { step: string; title: string; detail: string }[];
  recommendedProducts: { name: string; href: string; reason: string }[];
  faqs: { question: string; answer: string }[];
}

export const SOLUTIONS_DATA: SolutionOperation[] = [
  {
    slug: 'cow-calf',
    href: '/solutions/cow-calf/',
    title: 'Cow-Calf Operations',
    shortTitle: 'Cow-Calf',
    eyebrow: 'Cow-Calf Management Software & RFID',
    accentColor: 'green',
    heroHeadline: 'Better Records. Stronger Herd Decisions.',
    heroSummary:
      'Replace glovebox notebooks with individual animal records from breeding and calving through weaning and pasture moves—all accessible offline on your phone or tablet.',
    image: '/images/ranch/cow-calf-meadow.webp',
    imageAlt: 'Beef cow with calf grazing on green pasture meadow',
    tags: ['Breeding', 'Calving', 'Treatments', 'Pasture Inventory'],
    painPoints: [
      'Scattering calving dates, bull pairings, and treatment histories across paper notebooks and spreadsheets.',
      'Guessing when making keep-or-cull calls without clean multi-year dam and calf performance history.',
      'Re-counting pairs across rotated pastures without reliable signal.',
    ],
    capabilities: [
      {
        title: 'Individual Animal & Lineage Records',
        detail:
          'Maintain a complete lifetime profile for every cow, bull, and calf—linking dam/sire parentage, secondary visual IDs, USDA 840 numbers, and weight history.',
      },
      {
        title: 'Breeding, AI & Pregnancy Check Logging',
        detail:
          'Log natural service or AI breeding dates, record pregnancy check outcomes chute-side, and track calving intervals across herds.',
      },
      {
        title: 'Calving, Weaning & Weight Tracking',
        detail:
          'Record birth details, calves tagged in the field, weaning weights, and group transfers without re-keying paper records at the office.',
      },
      {
        title: 'Health, Treatments & Pasture Inventory',
        detail:
          'Record vaccines, medications, withdrawal periods, and pasture moves offline across multiple ranch locations and crew logins.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Tag & Register Calves and Cows',
        detail:
          'Scan HerdX® UHF RFID or paired USDA 840 tags via phone camera QR code or handheld reader to create instant individual profiles.',
      },
      {
        step: '02',
        title: 'Record Breeding & Pregnancy Checks',
        detail:
          'Capture breeding dates, bull assignments, and chute-side pregnancy results cleanly across devices—even with zero cell service.',
      },
      {
        step: '03',
        title: 'Track Treatments & Pasture Moves',
        detail:
          'Log vaccinations, health treatments, and rotational pasture counts in seconds from the truck, barn, or horseback.',
      },
      {
        step: '04',
        title: 'Review Weaning & Herd History',
        detail:
          'Compare cow-calf performance and make retention, culling, or marketing decisions backed by connected records.',
      },
    ],
    recommendedProducts: [
      {
        name: 'HerdView® Software',
        href: '/products/cattle-management-software/',
        reason: 'Offline mobile record-keeping for calving, breeding, pregnancy checks, and pasture moves.',
      },
      {
        name: 'RFID Cattle Tags',
        href: '/products/rfid-cattle-tags/',
        reason: 'Durable passive UHF ear tags and USDA 840 paired sets built for pasture life.',
      },
      {
        name: 'Handheld & Sled Readers',
        href: '/products/handheld-reader/',
        reason: 'Count pairs and read ear tags over 30 feet away from your pickup or alley.',
      },
    ],
    faqs: [
      {
        question: 'Can I record calving and breeding data when pastures have no cell service?',
        answer:
          'Yes. HerdView® lets you add animals, scan tags, count groups, and update records offline, syncing to the cloud automatically once connectivity returns.',
      },
      {
        question: 'Do I have to buy fixed Smart Readers to use HerdX on a cow-calf ranch?',
        answer:
          'No. Many cow-calf producers start with HerdView® software and RFID tags scanned by smartphone camera or a portable Handheld/Sled Reader, adding HSR® units later if desired.',
      },
      {
        question: 'Can I track existing USDA 840 visual or LF tags alongside HerdX records?',
        answer:
          'Yes. HerdView® supports secondary visual IDs and USDA 840 numbers on every animal profile, and HerdX® also supplies paired UHF + 840 LF tag sets.',
      },
    ],
  },
  {
    slug: 'backgrounders',
    href: '/solutions/backgrounders/',
    title: 'Backgrounders & Stockers',
    shortTitle: 'Backgrounders',
    eyebrow: 'Stocker & Preconditioning Software',
    accentColor: 'teal',
    heroHeadline: 'Track Growth. Manage Every Group.',
    heroSummary:
      'Protect the pounds you buy and build. Track receiving inventory, treatment history, average daily gain (ADG), source performance, and closeout costs from arrival to shipping.',
    image: '/images/ranch/angus-cornstalks.webp',
    imageAlt: 'Black Angus stocker cattle grazing on cornstalk pasture',
    tags: ['Receiving', 'Source Comparison', 'ADG', 'Closeout'],
    painPoints: [
      'Mixed cattle sources arriving together without clean source-by-source health and gain comparisons.',
      'High-risk calves missing early signs of distress across large traps or grass pastures.',
      'Medicine spend, retreat counts, and feed charges scattered across chute sheets and billing notes.',
    ],
    capabilities: [
      {
        title: 'Receiving & Pen/Pasture Inventory',
        detail:
          'Tag and receive cattle into lots or pens quickly at the chute, maintaining origin, purchase lot, and arrival weights.',
      },
      {
        title: 'Treatment Protocols & Medicine Spend',
        detail:
          'Track protocol assignments, medication costs per head, retreat history, and withdrawal dates on every animal.',
      },
      {
        title: 'Weights & Average Daily Gain (ADG)',
        detail:
          'Record processing and shipping weights to measure ADG and identify which cattle sources gain best on your program.',
      },
      {
        title: 'Water-Point Area Monitoring & Closeout',
        detail:
          'Pair with HSR® units at water troughs for 24/7 attendance alerts, and review source and profit/loss closeout reports before loadout.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Receive & Identify',
        detail:
          'Assign UHF RFID tags on arrival, record lot/source origin, and capture arrival weights and initial processing.',
      },
      {
        step: '02',
        title: 'Monitor & Treat Early',
        detail:
          'Use Smart Reader Area Monitoring at water troughs plus chute-side treatment protocols to catch off-pattern animals sooner.',
      },
      {
        step: '03',
        title: 'Sort, Weigh & Transfer',
        detail:
          'Count pastures from the cab with UHF readers, record interim weights, and track pen-to-pen or pasture transfers.',
      },
      {
        step: '04',
        title: 'Load Out & Close Out',
        detail:
          'Verify final head counts at shipping and evaluate ADG, treatment efficacy, and margins by source in HerdView® Insights.',
      },
    ],
    recommendedProducts: [
      {
        name: 'Smart Reader (HSR®)',
        href: '/products/smart-reader/',
        reason: 'Solar-powered Area Monitoring at temporary water tanks and rapid rotational grazing counts.',
      },
      {
        name: 'HerdView® Insights',
        href: '/products/herdview-insights/',
        reason: 'Compare source performance, retreat rates, ADG, and closeout analytics.',
      },
      {
        name: 'RFID Cattle Tags',
        href: '/products/rfid-cattle-tags/',
        reason: 'Long-range UHF tags read up to 60 ft depending on reader setup.',
      },
    ],
    faqs: [
      {
        question: 'Can I compare health outcomes and weight gain across different cattle buyers or sale barns?',
        answer:
          'Yes. HerdView® and HerdView® Insights let you track cattle by source/lot so you can compare treatment frequency, ADG, and closeout performance.',
      },
      {
        question: 'How does HerdView® handle rotating pastures without electric power?',
        answer:
          'The HerdView® Smart Reader runs on Li-Ion batteries charged by a 30W solar panel and mounts in 20–30 minutes so you can move it as cattle rotate.',
      },
      {
        question: 'Does HerdX support retained ownership record continuity into the feedlot?',
        answer:
          'Yes. HerdView® supports online inventory transfers while preserving each animal’s treatment, vaccination, and weight history.',
      },
    ],
  },
  {
    slug: 'feedlots',
    href: '/solutions/feedlots/',
    title: 'Feedlot Operations',
    shortTitle: 'Feedlots',
    eyebrow: 'Feedlot Management Software & UHF RFID',
    accentColor: 'amber',
    heroHeadline: 'More Visibility Across Every Pen.',
    heroSummary:
      'Keep receiving, chute processing, feed rations, pen counts, treatment protocols, and loadouts connected across desktop, tablet, and chute-side mobile crews.',
    image: '/images/ranch/feedlot-angus-hay.webp',
    imageAlt: 'Black Angus cattle at a feedlot bunk eating ration',
    tags: ['Pen Inventory', 'Chute Processing', 'Feed Costs', 'Traceability'],
    painPoints: [
      'Pen riders spotting illness only after visible symptoms pull pen performance down.',
      'Slow headcounts and reconciliation headaches across receiving, hospital pens, and loadouts.',
      'Disconnected feed batch logs, medication spend, and final lot closeout numbers.',
    ],
    capabilities: [
      {
        title: 'Load-In, Load-Out & Smart Sorting',
        detail:
          'Verify pen counts quickly using high-speed UHF RFID counting, manage transfers across hospital and home pens, and audit every truck loadout.',
      },
      {
        title: 'Express & Regular Chute Processing',
        detail:
          'Pre-load common medicines and treatment protocols to keep crews moving fast at the headgate while syncing records across every device.',
      },
      {
        title: 'Feed Management & Ration Costs',
        detail:
          'Manage feed inventory, log batch and ration usage, and connect feeding costs directly to pen and animal profitability.',
      },
      {
        title: '24/7 Bunk & Water Attendance Monitoring',
        detail:
          'Deploy fixed or meshed HSR® Smart Readers at troughs and feed bunks for continuous attendance alerts and closeout reporting.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Arrival & Chute Processing',
        detail:
          'Tag cattle on arrival, log receiving counts and weights, and process groups in Express or Regular chute mode.',
      },
      {
        step: '02',
        title: 'Daily Pen, Feed & Health Logs',
        detail:
          'Monitor bunk/water attendance via HSR® alerts, pull and treat according to protocols, and allocate feed batch rations.',
      },
      {
        step: '03',
        title: 'Re-Implant, Weigh & Sort',
        detail:
          'Track mid-feeding weights, average daily gain, and pen movements cleanly on tablet, desktop, or handheld reader.',
      },
      {
        step: '04',
        title: 'Loadout Audit & Closeout Analytics',
        detail:
          'Confirm every animal loaded out and review Profit/Loss closeout, medicine cost per head, and source performance.',
      },
    ],
    recommendedProducts: [
      {
        name: 'HerdView® Software',
        href: '/products/cattle-management-software/',
        reason: 'Unified pen inventory, chute processing, feed management, and treatment protocols.',
      },
      {
        name: 'Smart Reader (HSR®) & Secondary Antenna',
        href: '/products/smart-reader/',
        reason: 'Bluetooth-meshed UHF reading across wide alleys, gates, and feedlot pens.',
      },
      {
        name: 'HerdView® Insights',
        href: '/products/herdview-insights/',
        reason: 'Time-spent trends, absence alerts, treatment efficacy, and closeout reporting.',
      },
    ],
    faqs: [
      {
        question: 'Can multiple Smart Readers be connected across wide pens or chutes?',
        answer:
          'Yes. Multiple HSR® units can be meshed via built-in Bluetooth or paired with Secondary Antennas to widen the read zone and capture fast-moving groups.',
      },
      {
        question: 'How fast can crews run chute workflows without slowing cattle down?',
        answer:
          'Pre-loaded treatment protocols and Express Chute Mode let operators log weights and common treatments in a few taps while scanning tags automatically.',
      },
      {
        question: 'Can feedlot managers use HerdView® on a desktop browser as well as tablets?',
        answer:
          'Yes. HerdView® and HerdView® Insights run on iOS, Android, and desktop web browsers via webapp.herdx.com with unlimited crew logins.',
      },
    ],
  },
  {
    slug: 'beef-on-dairy',
    href: '/solutions/beef-on-dairy/',
    title: 'Beef-on-Dairy',
    shortTitle: 'Beef-on-Dairy',
    eyebrow: 'Beef-on-Dairy Traceability & Management',
    accentColor: 'terra',
    heroHeadline: 'Connected Records from Calf to Market.',
    heroSummary:
      'Keep origin records, early health treatments, growth weights, and multi-site transfers connected as beef-on-dairy calves move from dairy origin through calf ranch, grower, and finishing.',
    image: '/images/ranch/chute-calf-headgate.webp',
    imageAlt: 'Tagged black-and-white calf held in headgate receiving care and record logging',
    tags: ['Calf ID', 'Origin Records', 'Treatments', 'Multi-Site Transfers'],
    painPoints: [
      'Losing early treatment, vaccination, and origin records when calves transfer from dairy to calf ranch or grower.',
      'Monitoring vulnerable young calves where early drops in drinking or feeding require quick intervention.',
      'Meeting USDA EID traceability rules for cross-state movement while managing high-volume UHF inventory.',
    ],
    capabilities: [
      {
        title: 'Individual Calf ID & Origin Continuity',
        detail:
          'Bind each calf’s source premise, birth/arrival record, and paired UHF + USDA 840 LF tag so identity stays intact across sites.',
      },
      {
        title: 'Early Health & Treatment History',
        detail:
          'Record colostrum/early interventions, medication logs, withdrawal dates, and protocol tracking for every calf.',
      },
      {
        title: 'Multi-Location & Transfer Tracking',
        detail:
          'Track movements between dairy origins, calf ranches, and backgrounders while keeping animal history connected inside one platform.',
      },
      {
        title: 'Growth Weights & Attendance Insights',
        detail:
          'Track weights, group performance, and reader-zone attendance trends across enclosures.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Identify Calf & Source Origin',
        detail:
          'Apply UHF or paired UHF/840 LF ear tags and record source dairy, arrival date, and calf profile.',
      },
      {
        step: '02',
        title: 'Log Treatments & Daily Care',
        detail:
          'Keep every treatment, medication cost, and withdrawal window tied to that animal’s permanent ID.',
      },
      {
        step: '03',
        title: 'Track Weight & Group Moves',
        detail:
          'Record weights and pen transfers as calves graduate from hutches/group pens to grower yards.',
      },
      {
        step: '04',
        title: 'Transfer Complete History at Loadout',
        detail:
          'Export or transfer connected health and inventory history cleanly to the next stage in the supply chain.',
      },
    ],
    recommendedProducts: [
      {
        name: 'Paired UHF & USDA 840 Tags',
        href: '/products/rfid-cattle-tags/',
        reason: 'Combines long-range UHF inventory speed with official USDA 840 LF compliance.',
      },
      {
        name: 'HerdView® Software',
        href: '/products/cattle-management-software/',
        reason: 'Maintains multi-site inventory, treatment records, and inter-site transfers.',
      },
      {
        name: 'Handheld & Sled Readers',
        href: '/products/handheld-reader/',
        reason: 'Quick tag reading in barns, calf alleys, and shipping pens.',
      },
    ],
    faqs: [
      {
        question: 'Does HerdX provide dairy parlor milk-yield management or genomic prediction?',
        answer:
          'No. HerdX focuses on cattle identification, animal inventory, health and treatment history, weights, feed costs, area monitoring, and connected transfers—not milk-parlor equipment control or genomic predictions.',
      },
      {
        question: 'How does HerdX support cattle moving across state lines?',
        answer:
          'HerdX® offers paired UHF & USDA 840 LF official ear tag sets designed to support USDA APHIS interstate EID requirements alongside fast UHF scanning.',
      },
      {
        question: 'Can multiple facilities share or transfer records cleanly?',
        answer:
          'Yes. HerdView® supports multiple sites under one organization as well as online animal transfers so history moves with the cattle.',
      },
    ],
  },
];

export const OPERATION_CAPABILITY_MATRIX = [
  {
    capability: 'Individual RFID & QR Animal Records',
    cowCalf: 'Included',
    backgrounders: 'Included',
    feedlots: 'Included',
    beefOnDairy: 'Included',
  },
  {
    capability: 'Offline Pasture Mode (Inventory, Counts, Transfers)',
    cowCalf: 'Included',
    backgrounders: 'Included',
    feedlots: 'Included',
    beefOnDairy: 'Included',
  },
  {
    capability: 'Breeding, AI, Pregnancy Checks & Parentage',
    cowCalf: 'Core workflow',
    backgrounders: 'Optional',
    feedlots: 'Available',
    beefOnDairy: 'Origin tracking',
  },
  {
    capability: 'Treatments, Protocols & Withdrawal Tracking',
    cowCalf: 'Included',
    backgrounders: 'Core workflow',
    feedlots: 'Core workflow',
    beefOnDairy: 'Core workflow',
  },
  {
    capability: 'Weights, ADG & Source Comparison',
    cowCalf: 'Weaning weights',
    backgrounders: 'Core workflow',
    feedlots: 'Core workflow',
    beefOnDairy: 'Included',
  },
  {
    capability: 'Feed Ration & Cost Allocation',
    cowCalf: 'Available',
    backgrounders: 'Available',
    feedlots: 'Core workflow',
    beefOnDairy: 'Available',
  },
  {
    capability: '24/7 Water & Feed Area Monitoring (with HSR®)',
    cowCalf: 'Pasture troughs',
    backgrounders: 'Receiving & grass',
    feedlots: 'Pen bunks & water',
    beefOnDairy: 'Pen attendance',
  },
  {
    capability: 'Profit/Loss Closeout & Data Exports',
    cowCalf: 'Exports included',
    backgrounders: 'Core workflow',
    feedlots: 'Core workflow',
    beefOnDairy: 'Transfer & closeout',
  },
];
