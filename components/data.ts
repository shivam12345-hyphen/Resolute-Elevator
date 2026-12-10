// All copy below is taken from the original Resolute Elevator homepage.
import { MEDIA_BASE } from '../lib/site';
export const BASE = 'https://darkturquoise-lion-454149.hostingersite.com';
export const UP = MEDIA_BASE;
// internal pages live on this site now, so links are site-relative
const u = (p: string) => p;

export type Link = [label: string, href: string];
export interface NavGroup { h?: string; items: Link[] }
export interface NavItem { t: string; href?: string; groups?: NavGroup[] }

export const DESIGN_STUDIO = 'https://resolute-elevator-three.vercel.app/';
export const HERO = `${UP}/2026/02/Hitt-Fixed-3-scaled.jpg`;
export const LOGO_WHITE = '/logo-light.png';
export const LOGO_COLOR = '/logo.png';
export const HERO_VIDEO = '/video/resolute-install.mp4';
export const HERO_POSTER = '/video/resolute-hero-poster.jpg';
export const PHONE = '+1 919 903 0189';
export const PHONE_HREF = 'tel:+19199030189';
export const EMAIL = 'info@resoluteelevator.com';
export const ADDRESS = '2309 Airpark Dr, Burlington, NC 27215';
export const CONTACT_URL = u('/contact-us');
export const CONSULT_URL = u('/schedule-a-factory-tour');
export const PROJECTS_URL = u('/projects');

export const nav: NavItem[] = [
  { t: 'Elevator Systems', href: u('/products'), groups: [{ items: [
    ['Resolute Elevator System', u('/products/resolute-elevator-system/')],
    ['Resolute ALTUS – Traction', u('/products/res-traction-elevators/')],
    ['Resolute CATALYST – Hydraulic', u('/products/res-hydraulic-elevators/')],
  ] }] },
  { t: 'Design Studio', href: DESIGN_STUDIO },
  { t: 'Projects', href: u('/projects') },
  { t: 'Modernization', href: u('/products/elevator-modernization/') },
  { t: 'Maintenance', href: u('/products/elevator-service/'), groups: [{ items: [
    ['Service Calls', u('/about-us/service')],
  ] }] },
  { t: 'Resources', groups: [{ items: [
    ['Resolute Design Studio', DESIGN_STUDIO],
    ['Drawings', u('/drawings-2/all-drawings/')],
    ['Resolute Elevator Blog', u('/blog')],
    ['Licenses & Certificates', u('/licenses-certificates')],
    ['Industry Links', u('/industry-links')],
    ['Faqs', u('/faqs')],
  ] }] },
  { t: 'About', groups: [
    { h: 'Who We Serve', items: [
      ['Architects', u('/professionals/architects/')],
      ['Developer/Owner', u('/professionals/developer-owner/')],
      ['General Contractor', u('/professionals/contractors/')],
      ['Elevator Consultant', u('/professionals/elevator-consultant/')],
    ] },
    { h: 'Company', items: [
      ['Our Culture', u('/about-resolute-elevator')],
      ['Leading Innovation', u('/leading-innovation')],
      ['Quality', u('/about-us/quality')],
      ['Project Management', u('/about-us/project-management')],
      ['Cost Savings', u('/about-us/cost-savings')],
      ['Safety', u('/about-us/safety')],
    ] },
    { items: [
      ['Mission and Purpose', u('/mission-and-purpose')],
      ['Our Values & Team', u('/our-values')],
      ['Careers', 'https://darkturquoise-lion-454149.hostingersite.com/careers/'],
      ['Contact Us', u('/contact-us')],
    ] },
  ] },
];

export const marquee = ['Experience Quality', 'Experience Innovation', 'Experience Simplicity'];

export const about = {
  img: `${UP}/2024/10/20210512_120244-csrmhero.jpg`,
  imgAlt: 'crane-image',
  title: 'Resolute Elevator – Experience Quality, Experience Innovation, Experience Simplicity',
  paras: [
    'Resolute Elevator is redefining how elevators are designed, manufactured, and delivered. Through our factory-built modular elevator systems, we help architects, developers, contractors, and building owners simplify construction, improve project coordination, and achieve greater confidence in their elevator projects.',
    'To accomplish that goal daily we think beyond the box in regard to our Resolute Elevator System, modernizations, the services we provide, and products we create and install.',
    'Our team is a leader in the field and are ready to assist you with any challenge by providing high-quality solutions.',
  ],
  values: ['Leading Innovation', 'High Quality', 'Fair and Friendly Service'],
};

export const services = [
  { t: 'The Resolute Elevator System', href: u('/products/resolute-elevator-system'), img: `${UP}/2025/12/Hitt-Fixed-8.jpg`,
    d: 'The system is a welded steel hoistway with a complete elevator factory installed inside. It includes everything. This makes the elevator easy for project managers, architects and owners.' },
  { t: 'Schedule AIA Lunch & Learn', href: CONSULT_URL, img: `${UP}/2026/07/AIA-Presentation-3.jpg`,
    d: 'We look forward to having a conversation about our Resolute Elevator System. Contact us to schedule a Lunch and Learn.' },
  { t: 'Resolute ALTUS', href: u('/products/res-traction-elevators/'), img: `${UP}/2026/07/Our-Projects-1-scaled.jpg`,
    d: 'Resolute’s modular MRL traction system designed to take projects higher, operate smoother, improve energy efficiency, and reduce jobsite complexity through factory-built modular delivery.' },
  { t: 'Elevator Modernizations', href: u('/products/elevator-modernization'), img: `${UP}/2024/10/20191031_153711-commhero.jpg`,
    d: 'There are several kinds of elevator modernizations. Just the conveyance system, cosmetic update, or doing both at one time. We can help you choose what is best for you.' },
  { t: 'Resolute CATALYST', href: u('/products/res-hydraulic-elevators/'), img: `${UP}/2026/07/Catalyst-1-scaled.jpg`,
    d: 'Catalyst is our modular MRL hydraulic elevator system, engineered to simplify low-rise elevator projects, eliminate below-grade jack drilling, improve performance, and move projects forward faster.' },
  { t: 'Elevator Maintenance', href: u('/why-service'), img: `${UP}/2024/10/Service-Team.jpg`,
    d: 'We provide elevator repair and maintenance services. We do that through routine inspections, fixing unplanned issues, and providing emergency service. We are professional, friendly, and knowledgeable.' },
];

export const why = {
  label: 'How is Resolute Elevator Different?',
  title: 'Why we are your best choice for elevators',
  text: 'We are elevator experts who recognize the elevator industry is in a rut. As a result, we started looking at the elevator industry in a completely different way. We innovate, test, hone our practices, and provide top-quality service. We are recognized by leading industry groups as elevator professionals.',
  img: `${UP}/2026/12/People-Working-12-scaled.jpg`,
  logos: [
    { src: `${UP}/2026/04/AIA-South-Carolina.png`, alt: 'AIA South Carolina' },
    { src: `${UP}/2026/04/Block_logo_blueblack.png`, alt: 'NAEC Elevator Contractors' },
    { src: `${UP}/2026/04/UL-Certified-mark.avif`, alt: 'UL Certified' },
    { src: `${UP}/2026/04/AIA_CEU-300x282-1.png`, alt: 'AIA Continuing Education' },
    { src: `${UP}/2026/04/4a611e_29dfbdaee3c447d3bf8e787d0122c0a8mv2.png`, alt: 'NAEC Certified Elevator Technician' },
  ],
};

export const projects = [
  { t: 'Beacon Point Hydraulic Elevator', d: 'Beacon Point Hydraulic – Why a Modular Elevator Was the Perfect Fit', href: u('/projects/beacon-point-hydraulic-elevator/'), img: `${UP}/2026/05/Fixed-Beacon-Point-1.jpg`, alt: 'Beacon Point Hydraulic Elevator' },
  { t: 'Logan Development Modular Elevator Case Study', d: 'The Logan Development Modular Elevator Case Study makes it clear Resolute Elevator System is a perfect solution for vertical transportation.', href: u('/projects/logan-development-modular-elevator-case-study/'), img: `${UP}/2026/04/Monument-Fix-1.jpg`, alt: 'The Monument project with Logan Development Case Study' },
  { t: 'Self Help Building Modernization', d: 'The Self Help Building Modernization included three elevators completely updated and improved. Read more about the transformation.', href: u('/projects/self-help-building-modernization/'), img: `${UP}/2026/04/Elevator-World-Self-Help-Building-scaled.jpg`, alt: 'Self Help Building Modernization' },
  { t: 'NIMED Building Modernization', d: 'Resolute Elevator successfully completed the NIMED – Durham Traction Elevator Modernization Project. Improves Durham’s historic business community.', href: u('/projects/nimed-building-modernization/'), img: `${UP}/2026/04/NIMED-Exterior.jpg`, alt: 'NIMED Building in Durham is a perfect example of Resolute Elevator\'s excellence.' },
];

export const cta = {
  title: 'Let\'s build together!',
  text: 'We provide great products and customer service every time.',
  img: `${UP}/2025/12/Hitt-Fixed-8.jpg`,
};

export const blog = {
  text: 'The Resolute Elevator System – Modernization – Maintenance: Experience Quality, Experience Innovation, Experience Simplicity',
  posts: [
    { t: 'Introducing the Resolute Design Studio', href: u('/resolute-design-studio'), img: `${UP}/2026/11/male-and-female-architect.jpg` },
    { t: 'Introducing the New Resolute Elevator Website', href: u('/introducing-the-new-resolute-elevator-website'), img: `${UP}/2026/12/Blog-1-and-2-Elevator-Design-Studio-Workspace.png` },
    { t: 'Choosing the Right Elevator: What Architects Need to Know Before Specifying', href: u('/choosing-the-right-elevator-what-architects-need-to-know-before-specifying'), img: `${UP}/2026/10/Architects-Reviewing-Plans-at-Elevator-Site.png` },
    { t: 'Traditional Elevator Schedule vs. Modular Elevator Schedule', href: u('/traditional-elevator-schedule-vs-modular-elevator-schedule-why-project-teams-are-rethinking-elevator-delivery'), img: `${UP}/2026/02/Hitt-Fixed-3-scaled.jpg` },
  ],
};

export const footer = {
  bg: `${UP}/2026/07/Modernization-1-scaled.jpg`,
  text: 'Our team stands behind every installation with ongoing support, maintenance, and service.',
  services: [['Elevator Modernization', u('/products/elevator-modernization/')], ['The Pros', u('/professionals')]] as Link[],
  company: [['Products', u('/products')], ['Resolute Elevator Blog', u('/blog')], ['Faqs', u('/faqs')]] as Link[],
  jobs: 'Employment Opportunities',
  copy: 'Copyright @2026 Resolute Elevator. All Rights Reserved.',
  social: [
    ['Instagram', 'https://www.instagram.com/resoluteelevatorllc/'],
    ['Facebook', 'https://www.facebook.com/resoluteelevatorllc'],
    ['X', 'https://x.com/reselevatorLLC'],
    ['LinkedIn', 'https://www.linkedin.com/company/resolute-elevator-llc/'],
  ],
};

export const docIcon = `${UP}/2026/04/Capabilities-Statement-Icon.png`;

// Who we serve: the four "The Pros" pages, with the same labels and links as the nav's
// About → Who We Serve group. Heading and line are quoted from the site's own pages
// (e.g. /products/elevator-modernization: "Get Your Drawings and Specs or Schedule a Consult").
const PRO_PHOTO = {
  '/professionals/architects/': `${UP}/2026/11/male-and-female-architect-1024x687.jpg`,
  '/professionals/developer-owner/': `${UP}/2024/11/BUilding-Owner-Fixed-5.jpg`,
  '/professionals/contractors/': `${UP}/2025/12/Hitt-Fixed-2-scaled.jpg`,
  '/professionals/elevator-consultant/': `${UP}/2024/11/Design-Build-Fixed-6.jpg`,
};
export const pros = {
  label: 'The Pros',
  title: 'Get Your Drawings and Specs or Schedule a Consult',
  text: 'Are you ready to design your elevator with project specific drawings and specs? Click RESOLUTE DESIGN STUDIO. You can also schedule a lunch and learn or factory tour.',
  // each tile carries one of that page's own photos from the site's media library
  items: (nav.find((x) => x.t === 'About')?.groups?.find((g) => g.h === 'Who We Serve')?.items ?? []).map(([t, h]): [string, string, string | undefined] => [t, h, PRO_PHOTO[h as keyof typeof PRO_PHOTO]]),
};
