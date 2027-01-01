import type { PhotoName } from './components/Photo';
import { BASE } from './pages';

export const LOGO = `${BASE}logo.jpg`;

/* When the next round opens, set `open` to true and every scholarship notice on the site switches to "Apply". */
export const scholarship = {
  open: false,
  url: 'https://tinyurl.com/VNFScholarship',
  closedNote: 'Applications for 2025/2026 are closed. The next round will be in 2027, with dates to be announced.',
};
export const FACEBOOK_URL = 'https://www.facebook.com/search/top?q=visionary%20norman%20foundation';
export const PAYSTACK_URL = 'https://paystack.shop/pay/calxutqm30';
export const EMAIL = 'visionarynormanfoundation@gmail.com';

export function openWhatsApp(number: string, lines: string[]) {
  const text = encodeURIComponent(lines.join('\n'));
  window.open(`https://wa.me/${number}?text=${text}`, '_blank', 'noopener');
}

export const askAboutScholarship = () =>
  openWhatsApp('233246154709', [
    'Hello Visionary Norman Foundation Team,', '',
    'Please let me know when the next scholarship applications open.', '',
    'Thank you!',
  ]);

export const press = [
  {
    outlet: 'MyJoyOnline',
    date: 'October 2024',
    title: 'Visionary Norman Foundation supports Kyeaboso D/A Basic School with donations and eye screening',
    url: 'https://www.myjoyonline.com/visionary-norman-foundation-supports-kyeaboso-d-a-basic-school-with-donations-and-eye-screening/',
  },
  {
    outlet: 'GhanaWeb',
    date: 'February 2024',
    title: 'Visionary Norman Foundation feeds people of Cape Coast',
    url: 'https://www.ghanaweb.com/GhanaHomePage/NewsArchive/Visionary-Norman-Foundation-feeds-people-of-Cape-Coast-1917514',
  },
];

export interface Program {
  title: string;
  short: string;
  desc: string;
  photo: PhotoName;
  position?: string;
  features: string[];
}

export const programs: Program[] = [
  {
    title: 'Educational Outreach',
    short: 'Scholarships, tutoring, and school supply drives to promote access to quality education.',
    desc: 'Scholarships, tutoring, and school supply drives to promote access to quality education for all children across Ghana.',
    photo: 'school 1.jpg',
    position: '50% 10%',
    features: ['University and tertiary scholarships', 'Back-to-school essential kits', 'Academic mentoring & tutoring', 'School infrastructure support'],
  },
  {
    title: 'Public Health Initiatives',
    short: 'Community health screenings, vaccination campaigns, and health education for all ages.',
    desc: 'Community health screenings, vaccination campaigns, and health education to improve well-being for communities of all ages.',
    photo: 'VNF 7.jpg',
    features: ['Community health fairs', 'Vision & dental screenings', 'Vaccination awareness drives', 'Wellness workshops'],
  },
  {
    title: 'Menstrual Hygiene',
    short: 'Distributing sanitary products and providing health education to empower girls.',
    desc: 'Distributing sanitary products and providing menstrual health education to empower girls and reduce stigma.',
    photo: 'women.jpg',
    features: ['Free sanitary product distribution', 'Reproductive health workshops', 'School hygiene infrastructure', 'Stigma reduction campaigns'],
  },
  {
    title: 'Social Support',
    short: 'Providing food, shelter, and essentials to vulnerable groups across communities.',
    desc: 'Providing food, clothing, and essential items to orphans, widows, and vulnerable groups in underserved areas.',
    photo: 'vnf 4.jpg',
    features: ['Feed the Street campaigns', 'Widow support networks', 'Orphanage donation drives', 'Elderly care programs'],
  },
  {
    title: 'Medical Programs',
    short: 'Mobile clinics and specialist outreach for underserved populations across Ghana.',
    desc: 'Mobile clinics, specialist outreach, and emergency medical support for underserved populations.',
    photo: 'Lambussie 1.jpg',
    features: ['Mobile clinic deployments', 'Specialist medical outreach', 'Emergency surgery grants', 'Hospital volunteer services'],
  },
  {
    title: 'Community Development',
    short: 'Skills training and leadership development for resilient, self-sustaining communities.',
    desc: 'Skills training, leadership workshops, and infrastructure projects for sustainable, community-led growth.',
    photo: 'VNF 6.jpg',
    features: ['Vocational skills training', 'Leadership bootcamps', 'Clean water initiatives', 'Solar energy projects'],
  },
];
