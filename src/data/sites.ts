import type { CategoryMeta, LearningSite, SiteSlide } from '../types/learning';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'security',
    label: 'Security & Cryptography',
    shortLabel: 'Security',
    description:
      'Visual explainers of cryptography, HTTPS, authentication, network security, and what could break them.',
    accent: '#D97706',
  },
  {
    id: 'system-design',
    label: 'System Design',
    shortLabel: 'System Design',
    description:
      'Interactive architecture courses covering load balancing, caching, sharding, consensus, and scale.',
    accent: '#2563EB',
  },
];

export const CATEGORY_MAP: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
);

function makeSlides(
  siteId: string,
  labels: [
    { title: string; caption: string },
    { title: string; caption: string },
    { title: string; caption: string },
    { title: string; caption: string }
  ]
): SiteSlide[] {
  const variants: SiteSlide['variant'][] = ['hero', 'workspace', 'curriculum', 'community'];
  const base = import.meta.env.BASE_URL;
  return labels.map((item, idx) => ({
    id: `${siteId}-slide-${idx + 1}`,
    title: item.title,
    caption: item.caption,
    imageUrl: `${base}previews/${siteId}-${idx + 1}.png`,
    variant: variants[idx],
  }));
}

export const LEARNING_SITES: LearningSite[] = [
  {
    id: 'well-kept-secrets',
    name: 'Well-Kept Secrets',
    domain: 'well-kept-secrets.vercel.app',
    url: 'https://well-kept-secrets.vercel.app/',
    tagline: 'Visual explainer of how the world’s systems are kept secure',
    description:
      'A visual explainer of how the world’s systems are kept secure, and what could break them: from the first secret codes to HTTPS, Bitcoin, power grids, AI, and quantum computers — each an animated diagram you step through.',
    category: 'security',
    pricing: 'Free',
    level: 'All Levels',
    rating: 5.0,
    learners: 120000,
    addedAt: '2026-12-08',
    featuredRank: 1,
    badge: 'Interactive',
    tags: ['Cryptography', 'HTTPS & TLS', 'Passkeys', 'Visual Diagrams', '21 Languages'],
    brandColor: '#1D1B18',
    brandBg: '#F6CD82',
    monogram: 'WKS',
    slides: makeSlides('well-kept-secrets', [
      {
        title: 'Course Overview',
        caption: 'Interactive visual guide from classic ciphers to quantum security',
      },
      {
        title: 'TLS Handshake',
        caption: 'Step-by-step animated diagram of how HTTPS secures connections',
      },
      {
        title: 'RSA Encryption',
        caption: 'Visualizing public-key cryptography and key pairs in action',
      },
      {
        title: 'Passkeys',
        caption: 'How modern phishing-resistant cryptographic authentication works',
      },
    ]),
  },
  {
    id: 'designed-to-scale',
    name: 'Designed to Scale',
    domain: 'designed-to-scale.vercel.app',
    url: 'https://designed-to-scale.vercel.app/',
    tagline: 'Interactive system design course from one server to millions of users',
    description:
      'An interactive system design course where each idea is an animated diagram you step through — covering load balancing, caching, sharding, consensus, queues, and whole-system architectures.',
    category: 'system-design',
    pricing: 'Free',
    level: 'All Levels',
    rating: 5.0,
    learners: 150000,
    addedAt: '2026-12-08',
    featuredRank: 2,
    badge: 'Interactive',
    tags: ['System Design', 'Load Balancing', 'Caching', 'Sharding', 'Distributed Systems'],
    brandColor: '#1D1B18',
    brandBg: '#A9C5E8',
    monogram: 'DTS',
    slides: makeSlides('designed-to-scale', [
      {
        title: 'Course Overview',
        caption: 'Step-by-step system design syllabus from fundamentals to scale',
      },
      {
        title: 'Load Balancing',
        caption: 'Animated walkthrough of routing traffic across multiple servers',
      },
      {
        title: 'Caching',
        caption: 'How in-memory caches slash database load and response latency',
      },
      {
        title: 'Database Sharding',
        caption: 'Partitioning data horizontally to scale beyond a single machine',
      },
    ]),
  },
];
