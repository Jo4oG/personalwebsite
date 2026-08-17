// ─────────────────────────────────────────────────────────────────────────
// PORTFOLIO CONTENT
// This is the single source of truth for everything on the site.
// Anything wrapped in [ADD ...] is a placeholder — replace before publishing.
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
  role: 'Product Manager, ex-Software Engineer',
  tagline: 'I don’t just ask what to build — I’ve shipped the code underneath it.',
  bio: `Software engineer with hands-on experience across multiple languages and stacks, built mostly
        in banking and insurance — environments where "it works on my machine" isn't good enough.
        Now moving that engineering depth into product management: fluent in what engineering teams
        need to hear, and in what the business needs to see.`,
  location: '[ADD LOCATION]',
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
    version: 'v4.0.0',
    date: '[ADD DATE]',
    title: 'Pivoted into Product Management',
    company: '',
    description:
      'Made the leap from writing the code to deciding what gets written: taking engineering depth into product strategy, roadmapping, and cross-functional delivery.',
    tags: ['Product Strategy', 'Roadmapping', 'Stakeholder Management'],
  },
  {
    version: 'v3.0.0',
    date: '[ADD DATE]',
    title: 'Architected new acquiring infrastructure',
    company: 'SIBS',
    description:
      'Responsible for architecting new acquiring infrastructure for one of the region’s largest payment processors — designing for scale, resilience, and compliance in a systemically critical payments network.',
    tags: ['Payments', 'Architecture', 'Cloud'],
  },
  {
    version: 'v2.0.0',
    date: '[ADD DATE]',
    title: 'Owned the new app & digital channels',
    company: 'BPI',
    description:
      'Responsible for the new banking app and digital channels — the customer-facing surface for a major bank’s mobile-first strategy.',
    tags: ['Mobile', 'Banking', 'Digital Channels'],
  },
  {
    version: 'v1.0.0',
    date: '[ADD DATE]',
    title: 'Shipped an 8-program suite',
    company: 'CAVida',
    description:
      'Delivered a suite of 8 interconnected programs for an insurance provider — spanning a customer-facing mobile app all the way to an internal product management application.',
    tags: ['Insurance', 'Mobile', 'Internal Tools'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'sibs',
    company: 'SIBS',
    role: 'Software Engineer — Infrastructure Architecture',
    title: 'Re-architecting acquiring infrastructure for national-scale payments',
    problem:
      '[ADD PROBLEM DETAIL] — the acquiring infrastructure needed to support growing transaction volume, new payment methods, and stricter resilience/compliance requirements.',
    approach:
      'Designed and architected the new acquiring infrastructure end-to-end, working across engineering and stakeholder teams to balance scalability, security, and regulatory constraints.',
    outcome: '[ADD METRIC — e.g. transaction volume supported, uptime, latency improvement]',
    stack: ['Cloud', 'Payments Systems', 'Distributed Architecture'],
  },
  {
    id: 'bpi',
    company: 'BPI',
    role: 'Software Engineer — App & Digital Channels',
    title: 'Rebuilding the bank’s app and digital channels',
    problem:
      '[ADD PROBLEM DETAIL] — the bank needed a modern, reliable digital front door for customers across mobile and digital channels.',
    approach:
      'Responsible for the new app and digital channels, working on the systems that power the bank’s customer-facing mobile-first experience.',
    outcome: '[ADD METRIC — e.g. adoption, app store rating, active users]',
    stack: ['Mobile', 'Digital Banking', 'API Integration'],
  },
  {
    id: 'cavida',
    company: 'CAVida',
    role: 'Software Engineer',
    title: 'Shipping an 8-program suite from mobile app to internal product platform',
    problem:
      '[ADD PROBLEM DETAIL] — the insurer needed both a customer-facing mobile experience and internal tooling for managing products.',
    approach:
      'Built across a suite of 8 programs spanning the full spectrum — from a customer-facing mobile app to an internal product management application.',
    outcome: '[ADD METRIC — e.g. programs shipped, internal team efficiency gained]',
    stack: ['Mobile', 'Internal Tools', 'Insurance Systems'],
  },
];

export const LINKS: SocialLink[] = [
  { label: 'Email', href: 'mailto:galveias.joao@gmail.com', icon: 'mail' },
  { label: 'LinkedIn', href: '[ADD LINKEDIN URL]', icon: 'linkedin' },
  { label: 'GitHub', href: '[ADD GITHUB URL]', icon: 'github' },
  { label: 'Résumé', href: '[ADD RESUME URL]', icon: 'resume' },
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
