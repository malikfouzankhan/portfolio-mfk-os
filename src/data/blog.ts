export interface BlogPost {
  slug: string
  title: string
  transmission: string   // lore subtitle
  date: string
  readTime: string
  tags: string[]
  excerpt: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'building-real-time-systems',
    title: 'Building Real-Time Systems That Don\'t Lie',
    transmission: 'TRANSMISSION #007 // SIGNAL INTEGRITY',
    date: '2025-02-18',
    readTime: '8 min',
    tags: ['Architecture', 'WebSockets', 'Redis'],
    excerpt:
      'Most "real-time" dashboards are lying to you. Here\'s how I built a system that genuinely reflects the present — and the tradeoffs that come with it.',
  },
  {
    slug: 'typescript-patterns-2024',
    title: 'TypeScript Patterns I Actually Use',
    transmission: 'TRANSMISSION #006 // CODEX UPDATE',
    date: '2025-01-05',
    readTime: '6 min',
    tags: ['TypeScript', 'Patterns', 'DX'],
    excerpt:
      'Not another "advanced types" post. These are the patterns that show up in my PRs every week — discriminated unions, branded types, and builder patterns.',
  },
  {
    slug: 'llm-integration-lessons',
    title: 'Six Months of Shipping LLM Features: What I Learned',
    transmission: 'TRANSMISSION #005 // INTELLIGENCE REPORT',
    date: '2024-11-20',
    readTime: '10 min',
    tags: ['AI', 'LLMs', 'Product'],
    excerpt:
      'Prompt engineering is the easy part. The hard parts are evals, latency, cost control, and convincing users to trust the output. Here\'s what worked.',
  },
  {
    slug: 'go-for-js-devs',
    title: 'Go for the JavaScript Developer',
    transmission: 'TRANSMISSION #004 // LANGUAGE ACQUISITION',
    date: '2024-09-12',
    readTime: '7 min',
    tags: ['Go', 'JavaScript', 'Learning'],
    excerpt:
      'What surprised me, what frustrated me, and why I keep reaching for Go when I need a service that just runs without drama.',
  },
  {
    slug: 'css-is-good-actually',
    title: 'CSS Is Good, Actually',
    transmission: 'TRANSMISSION #003 // UNPOPULAR OPINION',
    date: '2024-07-01',
    readTime: '5 min',
    tags: ['CSS', 'Frontend', 'Opinion'],
    excerpt:
      'The discourse around CSS has always been weird. After shipping Tailwind v4 and vanilla CSS projects back-to-back, I have thoughts.',
  },
]