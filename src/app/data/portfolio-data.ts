// ─────────────────────────────────────────────────────────────────────────
// PORTFOLIO CONTENT
// This is the single source of truth for everything on the site.
// Sourced from João's CV (BPI / CAVida / SIBS project details, education,
// contacts) plus his own framing of that work as a software engineer.
// Anything wrapped in [ADD ...] is still a placeholder — replace before publishing.
// ─────────────────────────────────────────────────────────────────────────

export interface Skill {
  label: string;
  value: number; // 0-100
}

export interface ChangelogEntry {
  version: string;
  date: string; // e.g. "2024 — 2025" or "Nov 2025" — replace [ADD DATE] placeholders
  title: string;
  company: string;
  description: string;
  tags: string[];
}

export interface CaseStudy {
  id: string;
  company: string;
  role: string;
  title: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'mail' | 'linkedin' | 'github' | 'resume';
}

export const PROFILE = {
  name: 'João Galveias',
  handle: '@joaogalveias',
  headline: 'Software Engineer → Product Manager',
  role: 'Product Manager @ BPI',
  tagline: 'I don’t just ask what to build — I’ve shipped the code underneath it.',
  bio: `Computer Engineer (FCUL) who spent 4 years in consulting at Neyond, working as a software
        engineer on high-stakes banking, insurance, and payments platforms — BPI, CAVida, and SIBS.
        Now a Product Manager on BPI's digital team, working in-house on the same app I once helped
        engineer — fluent in what engineering teams need to hear, and in what the business needs to see.`,
  location: 'Lisbon, Portugal',
  photo: '/joao-galveias.jpg',
};

export const STATUS_LABEL = 'All systems operational';

export const SKILLS: Skill[] = [
  { label: 'Backend Engineering', value: 90 },
  { label: 'Databases', value: 80 },
  { label: 'Cloud Infrastructure', value: 80 },
  { label: 'Frontend Engineering', value: 70 },
];

// Newest first, like a real changelog.
export const CHANGELOG: ChangelogEntry[] = [
  {
    version: 'v5.0.0',
    date: '[ADD DATE]',
    title: 'Joined BPI as Product Manager',
    company: 'BPI — Digital Team',
    description:
      'Hired by BPI itself onto their digital team as Product Manager — moving in-house to drive product strategy for the same app I once helped engineer as a consultant, this time from the inside.',
    tags: ['Product Strategy', 'Roadmapping', 'Stakeholder Management'],
  },
  {
    version: 'v4.0.0',
    date: '[ADD DATE]',
    title: 'BPI — New Mobile App',
    company: 'Neyond × BPI (consulting engagement)',
    description:
      'Engineering work on BPI’s new retail banking app — defining navigation and functional flows for the app’s core journeys, working closely with business, design, and development to keep requirements, implementation, and product goals in lockstep. Coordinated functional testing and delivery validation through to acceptance.',
    tags: ['Mobile', 'Banking', 'Digital Channels'],
  },
  {
    version: 'v3.0.0',
    date: '[ADD DATE]',
    title: 'SIBS — Acquiring Project',
    company: 'Neyond × SIBS',
    description:
      'Worked on modernizing SIBS’ acquiring infrastructure, with a focus on data collection, processing, and operational efficiency at national payments scale. Collaborated with technical teams on automation- and analytics-oriented solutions.',
    tags: ['Payments', 'Data', 'Automation'],
  },
  {
    version: 'v2.0.0',
    date: '[ADD DATE]',
    title: 'CAVida — Digital Transformation',
    company: 'Neyond × CAVida',
    description:
      'Delivered on a digital transformation program for an insurance provider, spanning process and channel modernization end-to-end. Led the delivery team and coordinated the project from initial requirements through to final delivery.',
    tags: ['Insurance', 'Digital Transformation', 'Team Leadership'],
  },
  {
    version: 'v1.0.0',
    date: '2019 — 2022',
    title: 'Computer Engineering, FCUL',
    company: 'Faculdade de Ciências da Universidade de Lisboa',
    description:
      'Bachelor’s degree in Computer Engineering — the foundation everything since has been built on.',
    tags: ['Education'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'bpi',
    company: 'BPI',
    role: 'Software Engineer, Neyond (consulting engagement — now PM in-house at BPI)',
    title: 'Building the new BPI mobile app',
    problem:
      'BPI needed a modern retail banking app where business requirements, design, and engineering stayed tightly aligned across every customer journey — not just at handoff.',
    approach:
      'Defined the navigation and functional flows for the app’s main journeys, working directly with business, technology, and design. Stayed close to development to keep requirements, implementation, and product objectives in sync, then ran functional testing and delivery validation through to acceptance.',
    outcome: '[ADD METRIC — e.g. journeys shipped, adoption, app store rating]',
    stack: ['Mobile', 'Digital Banking', 'API Integration'],
  },
  {
    id: 'sibs',
    company: 'SIBS',
    role: 'Software Engineer, Neyond',
    title: 'Modernizing acquiring infrastructure at national scale',
    problem:
      'SIBS’ acquiring infrastructure needed to get more out of its data — better collection, processing, and exploitation — to improve operational efficiency across a systemically important payments network.',
    approach:
      'Worked with technical teams to modernize acquiring solutions with a focus on data and automation, designing for the scale, reliability, and analytics needs of national payments infrastructure.',
    outcome: '[ADD METRIC — e.g. transaction volume supported, efficiency gained]',
    stack: ['Cloud', 'Payments Systems', 'Data & Analytics'],
  },
  {
    id: 'cavida',
    company: 'CAVida',
    role: 'Software Engineer, Neyond',
    title: 'Leading delivery on an insurance digital transformation',
    problem:
      'CAVida needed to modernize its processes and channels as part of a broader digital transformation — with technical solutions that actually matched operational reality on the ground.',
    approach:
      'Led the delivery team and coordinated the project end-to-end, from requirements gathering with business areas through to implementation — acting as the bridge between technical teams and stakeholders to keep the solution coherent with operational needs.',
    outcome: '[ADD METRIC — e.g. processes digitized, team size led, timeline]',
    stack: ['Insurance', 'Digital Transformation', 'Delivery Leadership'],
  },
];

export const LINKS: SocialLink[] = [
  { label: 'Email', href: 'mailto:galveias.joao@gmail.com', icon: 'mail' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joaogalveias/', icon: 'linkedin' },
  { label: 'GitHub', href: '[ADD GITHUB URL]', icon: 'github' },
  { label: 'Résumé', href: '/joao-galveias-resume.pdf', icon: 'resume' },
];

export interface SectionDef {
  id: string;
  label: string;
}

export const SECTIONS: SectionDef[] = [
  { id: 'home', label: 'Home' },
  { id: 'status', label: 'System Status' },
  { id: 'changelog', label: 'Changelog' },
  { id: 'work', label: 'Case Studies' },
  { id: 'contact', label: 'Contact' },
];
