import type { Page } from './types';

// Used by the app and by vite.config.ts, which writes one HTML file per page.
// If the site moves to its own domain, change SITE here and `base` in vite.config.ts.
export const ORIGIN = 'https://wilsontenk.github.io';
export const BASE = '/visionarynormanf/';
export const SITE = ORIGIN + BASE;

export const pages: Record<Page, { path: string; title: string; description: string }> = {
  home: {
    path: '',
    title: 'Visionary Norman Foundation | Empowering youth and communities in Ghana',
    description: 'A Ghanaian foundation supporting students and communities through scholarships, health outreach, menstrual hygiene, and social support.',
  },
  about: {
    path: 'about/',
    title: 'About us | Visionary Norman Foundation',
    description: 'How the Visionary Norman Foundation began in 2020, what guides our work, and the people who lead it.',
  },
  programs: {
    path: 'programs/',
    title: 'Programs | Visionary Norman Foundation',
    description: 'Our six programs: education, public health, menstrual hygiene, social support, medical outreach, and community development.',
  },
  gallery: {
    path: 'gallery/',
    title: 'Gallery | Visionary Norman Foundation',
    description: 'Photos from Visionary Norman Foundation outreaches, schools, and events across Ghana.',
  },
  contact: {
    path: 'contact/',
    title: 'Contact | Visionary Norman Foundation',
    description: 'Call, email, or message the Visionary Norman Foundation on WhatsApp.',
  },
  involved: {
    path: 'get-involved/',
    title: 'Donate or volunteer | Visionary Norman Foundation',
    description: 'Donate online or by bank transfer, volunteer your time, or partner with the Visionary Norman Foundation.',
  },
};
