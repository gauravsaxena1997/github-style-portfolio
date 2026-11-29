export const PROFILE = {
  name: 'Avery Brooks',
  handle: 'avery-builds',
  title: 'Full-stack developer working on thoughtful web tools.',
  location: 'Portland, OR · Remote',
  avatar: '/avatar.svg',
  email: 'avery@example.com',
  intro: 'I build web apps that help small teams run their day-to-day work.',
  work: 'My projects include an inventory workspace, a field notebook, and a report queue.',
  approach: 'I start by mapping the workflow and prototype the busiest screen first.',
  contactSummary: 'Explore a sample project or try the demo contact form.',
  stats: [
    { value: '5', label: 'Years building' },
    { value: '12', label: 'Projects shipped' },
    { value: '3', label: 'Featured projects' },
    { value: '2', label: 'Notes published' },
  ],
};

export const CONTACT = {
  intro: 'Try the issue-style contact form with sample information.',
  template: { title: 'Start a conversation', description: 'Preview a sample project inquiry.' },
  privacy: 'Demo only. This form keeps your entry in this page and sends nothing.',
  success: 'Demo complete. Your message was not sent.',
  submit: 'Simulate submission',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'blog', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
] as const;
export type SectionId = (typeof NAV_ITEMS)[number]['id'];

export const CATEGORY_LABELS = { client: 'Client work', venture: 'Side project', 'case-study': 'Case study' };
export type CategoryType = keyof typeof CATEGORY_LABELS;
export interface ICaseStudy {
  id: string;
  slug: string;
  title: string;
  category: CategoryType;
  categoryLabel?: string;
  shortDescription: string;
  thumbnail: string;
  images: string[];
  techStack: string[];
  features: string[];
  highlights: string[];
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  youtubeUrl?: string;
  heroVideo?: string;
  freelanceContent?: { brief: string[]; scope: string[]; impact?: string[] };
  ventureContent?: { story: string[]; whatItDoes: string[]; whyUseIt: string[] };
  caseStudyContent?: { concept: string[]; approach: string[]; toolsUsed?: string[]; learnings?: string[] };
}

export const CASE_STUDIES: ICaseStudy[] = [
  {
    id: 'stockroom', slug: 'stockroom', title: 'Stockroom', category: 'client', featured: true,
    shortDescription: 'An inventory workspace for small shops to track counts and spot low stock.',
    thumbnail: '/stockroom.svg', images: ['/stockroom.svg', '/stockroom-counts.svg'],
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL'],
    features: ['Stock alerts', 'Count history', 'CSV export'],
    highlights: ['Inventory changes are visible in one place.'],
    freelanceContent: {
      brief: ['Replace scattered stock spreadsheets with one editable inventory.'],
      scope: ['Built stock counting, filters, and an export for weekly reconciliation.'],
      impact: ['The sample workflow makes discrepancies easy to find.'],
    },
  },
  {
    id: 'fieldnotes', slug: 'fieldnotes', title: 'Fieldnotes', category: 'venture', featured: true,
    shortDescription: 'A personal field notebook with tags and offline drafts.',
    thumbnail: '/fieldnotes.svg', images: ['/fieldnotes.svg'],
    techStack: ['React', 'IndexedDB', 'CSS'],
    features: ['Offline drafts', 'Tag search', 'Markdown export'],
    highlights: ['Drafts can be started away from a connection.'],
    ventureContent: {
      story: ['A browser notebook for observations made away from a desk.'],
      whatItDoes: ['Keeps drafts on the device and groups entries by tags.'],
      whyUseIt: ['Export entries as Markdown whenever you need them elsewhere.'],
    },
  },
  {
    id: 'report-queue', slug: 'report-queue', title: 'Report Queue', category: 'case-study', featured: true,
    shortDescription: 'A case study on making scheduled reports easier to retry and inspect.',
    thumbnail: '/report-queue.svg', images: ['/report-queue.svg'],
    techStack: ['Node.js', 'PostgreSQL'],
    features: ['Run history', 'Retry controls', 'Status tracking'],
    highlights: ['Every retry is linked to its original run.'],
    caseStudyContent: {
      concept: ['Show report progress and make failures actionable.'],
      approach: ['Log each attempt and use a stable key to avoid duplicate work.'],
      learnings: ['Plain status labels make it easier to spot a stuck job.'],
    },
  },
];

export const FEATURED_PROJECTS = CASE_STUDIES.filter((project) => project.featured);
export const SERVICES = [
  { id: 'web', title: 'Web applications', description: 'Workflow tools and dashboards.', features: ['Responsive UI', 'Data modeling'], icon: 'Code' },
  { id: 'automation', title: 'Automation', description: 'Scheduled jobs and integrations.', features: ['Run history', 'Retries'], icon: 'Zap' },
  { id: 'design', title: 'Prototyping', description: 'Test the core flow before building it out.', features: ['Interactive drafts', 'UI review'], icon: 'Palette' },
];
export const SKILL_CATEGORIES = [
  { category: 'frontend', label: 'Frontend', skills: [{ name: 'React' }, { name: 'TypeScript' }, { name: 'CSS' }] },
  { category: 'backend', label: 'Backend', skills: [{ name: 'Node.js' }, { name: 'PostgreSQL' }, { name: 'REST APIs' }] },
  { category: 'delivery', label: 'Delivery', skills: [{ name: 'Git' }, { name: 'Docker' }, { name: 'CI' }] },
];
export interface IBlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
  type: 'internal' | 'external';
  externalUrl?: string;
  paragraphs: string[];
}
export const BLOG_POSTS: IBlogPost[] = [
  {
    id: 'designing-a-retry', slug: 'designing-a-retry', title: 'Designing a retry someone can trust',
    excerpt: 'What a report queue should show before asking someone to retry a job.',
    publishedAt: '2026-06-12', readTime: '2 min read', tags: ['Engineering', 'Queues'], type: 'internal', featured: true,
    paragraphs: [
      'A failed job needs a plain explanation and a clear next action. A timestamp and an error code are useful, but the user also needs to know whether the original work finished.',
      'Use a stable key for the report and record each retry as an attempt. That keeps the history useful and makes it possible to avoid duplicate output.',
    ],
  },
  {
    id: 'offline-drafts', slug: 'offline-drafts', title: 'Where an offline draft should live',
    excerpt: 'Keeping local edits predictable when a connection drops.',
    publishedAt: '2026-05-18', readTime: '2 min read', tags: ['Design', 'Offline'], type: 'internal',
    paragraphs: [
      'Start by deciding when a draft counts as saved. If it only exists in browser memory, a tab reload can lose it.',
      'Write drafts to durable browser storage and make the saved state visible. The export action should work while offline as well.',
    ],
  },
];
