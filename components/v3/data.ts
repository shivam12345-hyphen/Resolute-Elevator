import { MEDIA_BASE } from '../../lib/site';
import { services as liveServices, projects as liveProjects, blog as liveBlog, why as liveWhy } from '../data';
export const UP = MEDIA_BASE;
export const IMG = `${UP}/2024/10`;
export const HERO = `${UP}/2026/02/Hitt-Fixed-3-scaled.jpg`;
export const LOGO_WHITE = `${UP}/2024/11/Transition-Logo.png`;
export const LOGO_COLOR = `${UP}/2024/10/Resolute-Fixed-Logo-PNG.png`;
export const PHONE = '+1 919 903 0189';
export const EMAIL = 'info@resoluteelevator.com';
export const ADDRESS = '2309 Airpark Dr, Burlington, NC 27215';

export const nav = [
  ['About', '#about'], ['Systems', '#systems'], ['Process', '#process'],
  ['Projects', '#projects'], ['Journal', '#journal'],
];

// Clients named on the Projects pages. The logo files in public/clients came from Wikimedia Commons / Wikipedia:
// replace each one with the client's official logo (same file name) once you have permission to use it.
export const clients = [
  { n: 'University of North Carolina at Chapel Hill', src: '/clients/unc.svg' },
  { n: 'Wake County Public School System', src: '/clients/wcpss.svg' },
  { n: 'Pinehurst Resort', src: '/clients/pinehurst.png' },
  { n: 'Self-Help', src: '/clients/selfhelp.png' },
  { n: 'North Carolina Department of Natural and Cultural Resources', src: '/clients/dncr.png' },
];

export const ticker = [
  'Resolute Elevator System', 'Resolute ALTUS', 'Resolute CATALYST',
  'Elevator Modernizations', 'Elevator Maintenance', 'Design Studio',
];

// Wording, links and photos below are the live homepage's own (darkturquoise-lion-454149.hostingersite.com).
export const services = liveServices.map((x) => ({
  t: x.t, d: x.d, href: x.href,
  img: x.t === 'The Resolute Elevator System' ? `${UP}/2025/12/Hitt-Fixed-2-scaled.jpg` : x.img,
}));

export const stats = [
  ['Days not months', 'The factory-built Resolute Elevator System arrives complete and installs in days.'],
  ['Modular system lines', 'The Resolute Elevator System, Resolute ALTUS (traction), and Resolute CATALYST (hydraulic).'],
  ['Built in Burlington, NC', 'Every system is engineered and built at our home base, then delivered ready to set.'],
];

export const steps = [
  ['Consult', 'Tell us about the building and we help you choose the right system for the project.'],
  ['Design Studio drawings', 'Get drawings and specifications from the Resolute Design Studio your team can use.'],
  ['Factory build', 'Your elevator is built inside a welded steel hoistway at the factory, from the tower up.'],
  ['Install & support', 'It is installed in days, then backed by ongoing maintenance and service.'],
];

export const deliverables = [
  ['Resolute Design Studio', 'Design tools for your project'],
  ['Drawings', 'Specification-ready drawings'],
  ['Licenses & Certificates', 'Documentation for your approvals'],
  ['Industry Links', 'Associations and resources'],
];

export const picker = [
  { k: 'System', img: `${UP}/2026/05/Hitt-Fixed-13-scaled.jpg`, t: 'The Resolute Elevator System', d: 'A welded steel hoistway with a complete elevator installed at the factory.', specs: [['Build', 'Factory-built hoistway + elevator'], ['Best for', 'Low- and mid-rise new construction'], ['Install', 'Days, not months'], ['Key benefit', 'Simpler coordination']] },
  { k: 'ALTUS', img: `${UP}/2026/07/Our-Projects-1.jpg`, t: 'Resolute ALTUS', d: 'A modular MRL traction system for higher, smoother operation.', specs: [['Drive', 'Traction, machine-room-less'], ['Best for', 'Higher, smoother travel'], ['Efficiency', 'Better energy efficiency'], ['Key benefit', 'Less jobsite complexity']] },
  { k: 'CATALYST', img: `${UP}/2026/07/Catalyst-1.jpg`, t: 'Resolute CATALYST', d: 'A modular MRL hydraulic system for low-rise projects.', specs: [['Drive', 'Hydraulic, machine-room-less'], ['Best for', 'Low-rise projects'], ['Site work', 'No below-grade jack drilling'], ['Key benefit', 'Simple, dependable delivery']] },
];

export const projects = liveProjects;

export const serviceSteps = [
  ['Stay calm and use the car’s alarm or emergency phone.', 'Passengers are safest inside the car.'],
  ['Do not try to force the doors open.', 'Wait for trained help.'],
  ['Call our service line.', `${PHONE}. Our team handles repairs and emergency service.`],
];

export const audiences = [
  ['Architects', 'Specify with confidence using drawings from the Design Studio.', `${UP}/2026/11/male-and-female-architect.jpg`],
  ['Developer / Owner', 'A simpler schedule and a system backed by ongoing service.', `${UP}/2026/04/Monument-Fix-1.jpg`],
  ['General Contractor', 'Improved coordination with a factory-built elevator.', `${UP}/2026/07/Catalyst-1.jpg`],
  ['Elevator Consultant', 'Modular systems built around quality and simplicity.', `${UP}/2026/10/Architects-Reviewing-Plans-at-Elevator-Site.png`],
];

export const faqs = [
  ['What is a factory-built modular elevator?', 'It is an elevator built at the factory inside a welded steel hoistway, so the complete system arrives ready to install instead of being assembled piece by piece on site.'],
  ['How fast does it install?', 'The Resolute Elevator System installs in days, not months.'],
  ['What is the difference between ALTUS and CATALYST?', 'ALTUS is a modular MRL traction system. CATALYST is a modular MRL hydraulic system for low-rise projects that eliminates below-grade jack drilling.'],
  ['Do you modernize existing elevators?', 'Yes. Options include conveyance-only, cosmetic, or combined updates.'],
  ['Do you offer maintenance and emergency service?', 'Yes. We handle routine inspections, repairs, and emergency service.'],
  ['Can you present to our design team?', 'Yes. Schedule an AIA Lunch & Learn and we will walk your team through the system.'],
];

export const posts = liveBlog.posts.map((x) => ({
  t: x.t.startsWith('Traditional Elevator Schedule')
    ? 'Traditional Elevator Schedule vs. Modular Elevator Schedule: Why Project Teams Are Rethinking Elevator Delivery'
    : x.t,
  href: x.href, img: x.img,
}));
export const blogLead = liveBlog.text;

export const badges = ['AIA South Carolina', 'NAEC Elevator Contractors', 'UL Certified', 'AIA Continuing Education'];
export const why = liveWhy;
export const certs = liveWhy.logos.map((l) => ({
  src: l.alt === 'NAEC Elevator Contractors' ? `${UP}/2026/04/Block_logo_blueblack-1024x384.png` : l.src,
  alt: l.alt,
}));
