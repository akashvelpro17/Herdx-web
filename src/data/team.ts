export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Ken Burroughs',
    role: 'Chief Executive Officer & Chairman',
    image: '/images/team/ken-burroughs.webp',
    bio: 'Previously spent 15 years at Bass Pro Shops serving as Board Director, Co-President, Managing General Partner, and CEO of Tracker Marine Group, helping grow Bass Pro from one flagship store in Springfield, Missouri to over 100 retail locations across the U.S. and Canada.',
  },
  {
    name: 'Toni Miller, MBA-CPA',
    role: 'President & Chief Financial Officer',
    image: '/images/team/toni-miller.webp',
    bio: 'Brings nearly 30 years of financial and operational leadership as CFO at Bass Pro Shops followed by 10 years as Sr. Executive VP, CAO, and CFO at Boscov’s Department Stores, overseeing finance, supply chain, operations, and capital strategy.',
  },
  {
    name: 'Praveen Francis',
    role: 'Vice President of Technology & Systems',
    image: '/images/team/praveen-francis.webp',
    bio: 'Computer Science Engineering leader with 25+ years building enterprise-level, data-driven application architectures across GCP, Azure, and AWS, aligning cloud platforms and engineering delivery with real-world ranch needs.',
  },
  {
    name: 'Harlan Caviness',
    role: 'Director of Sales',
    image: '/images/team/harlan-caviness.webp',
    bio: 'Over 25 years of hands-on cattle industry experience starting in stocker and custom preconditioning management before leading high-risk stocker ag-pharma initiatives across cow-calf, stocker, feedlot, and dairy sectors.',
  },
  {
    name: 'Andres Chenevard',
    role: 'VP of Global Sales & Business Development',
    image: '/images/team/andres-chenevard.webp',
    bio: 'More than 25 years leading international RFID, semiconductor, and security technology initiatives across Europe, Asia, Africa, and the Americas with France Telecom, Siemens, Infineon Technologies, and HID Global.',
  },
  {
    name: 'Candace Adams',
    role: 'Senior Project & Office Manager',
    image: '/images/team/candace-adams.webp',
    bio: 'Leads HerdView® product development coordination and project management, bridging producer feedback with product releases and customer documentation.',
  },
  {
    name: 'Lexus Haecker',
    role: 'Animal Science & Research Specialist',
    image: '/images/team/lexus-haecker.webp',
    bio: 'Holds a BS in Animal Science from Texas A&M University and an MS in Animal Science from Angelo State University, supporting animal health research and livestock workflow alignment.',
  },
  {
    name: 'Sam Parker',
    role: 'Business Development & Customer Success Manager',
    image: '/images/team/sam-parker.webp',
    bio: 'Works directly with ranch and feedlot operators during onboarding, hardware setup, and ongoing HerdView® adoption.',
  },
  {
    name: 'Ethan Koellner',
    role: 'Sales & Customer Success Representative',
    image: '/images/team/ethan-koellner.webp',
    bio: 'Supports livestock producers across operation sizes with demonstrations, tag and reader ordering, and day-to-day support.',
  },
  {
    name: 'Jaswanth Vendoti',
    role: 'Software Engineer',
    image: '/images/team/jaswanth-vendoti.webp',
    bio: 'Builds and maintains software features across the HerdView® application and connected livestock data services.',
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Integrity',
    description:
      'We value honesty, character, and integrity, upholding them in every interaction with our team and every producer we serve.',
  },
  {
    title: 'Transparency',
    description:
      'We promote honest, open, and clear communication—no jargon, no surprises, and straightforward answers.',
  },
  {
    title: 'Making a Difference',
    description:
      'We build products that deliver tangible operational value from pasture and chute through closeout and transfer.',
  },
  {
    title: 'Innovation',
    description:
      'We foster an environment where hard operational questions drive practical improvements in tags, readers, and software.',
  },
  {
    title: 'Customer Service',
    description:
      'We exist for our customers and work directly with ranchers by phone and in the field to keep operations moving.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "I am loving the system thus far. I had a bit of a rocky start due to some stressed out cattle (did not want to run them through to tag), so we only have a few cattle tagged at this point. We intend to run more through soon because I love the insights associated with Area Monitoring. I have also used it for tracking treatments, which is great! Your support team has been super helpful, and I cannot say enough good things.",
    author: 'Abel Castor',
    role: 'HerdX® Customer',
    initials: 'AC',
  },
  {
    quote:
      "Everything is going very smoothly with the HerdX systems. The readers are reporting 100% consistent data and have been working flawlessly. I've been using the handheld reader more frequently lately to count a group of animals we have on pasture. I've also been using the reader to find specific animals within the pens, with great success. It's incredibly helpful and time saving. Sure beats having to manually read every single ear tag until you find the animal you're looking for.",
    author: 'Joev Landron',
    role: 'HerdX® Customer',
    initials: 'JL',
  },
];
