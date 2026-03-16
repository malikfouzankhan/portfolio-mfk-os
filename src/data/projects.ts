export type ProjectStatus = 'DEPLOYED' | 'IN_PROGRESS' | 'ARCHIVED'

export interface Project {
  id: string
  codename: string
  title: string
  description: string
  longDescription: string
  status: ProjectStatus
  tech: string[]
  year: number
  url?: string
  repo?: string
  classification: 'TOP_SECRET' | 'CONFIDENTIAL' | 'UNCLASSIFIED'
}

export const projects: Project[] = [
  {
    id: 'prj-001',
    codename: 'OPERATION NIGHTWATCH',
    title: 'Real-time Analytics Dashboard',
    description: 'Mission-critical data pipeline with live visualization for 50k+ concurrent users.',
    longDescription:
      'Built a full-stack observability platform featuring WebSocket-driven real-time charts, anomaly detection alerts, and role-based access control. Reduced incident response time by 40% across engineering teams.',
    status: 'DEPLOYED',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'WebSockets', 'Recharts'],
    year: 2024,
    url: 'https://example.com',
    repo: 'https://github.com',
    classification: 'UNCLASSIFIED',
  },
  {
    id: 'prj-002',
    codename: 'PROJECT SPECTRE',
    title: 'AI-Powered Code Review Tool',
    description: 'LLM-integrated CLI and VS Code extension that reviews PRs and suggests refactors.',
    longDescription:
      'Integrated GPT-4 and Claude APIs into a developer workflow tool with AST-level diff analysis, custom rule engines, and team-shared configuration. Adopted by 3 internal teams within first month.',
    status: 'DEPLOYED',
    tech: ['Python', 'TypeScript', 'AST Parsing', 'OpenAI API', 'Anthropic API', 'VS Code API'],
    year: 2024,
    repo: 'https://github.com',
    classification: 'CONFIDENTIAL',
  },
  {
    id: 'prj-003',
    codename: 'BLACKSITE DELTA',
    title: 'Distributed Task Queue',
    description: 'Fault-tolerant job processing system handling 2M+ tasks/day with zero message loss.',
    longDescription:
      'Designed a custom distributed queue using Redis Streams with worker auto-scaling, dead-letter queues, retry policies, and a monitoring UI. Replaced a legacy RabbitMQ setup with 60% infra cost reduction.',
    status: 'DEPLOYED',
    tech: ['Go', 'Redis Streams', 'Docker', 'Kubernetes', 'Prometheus', 'Grafana'],
    year: 2023,
    repo: 'https://github.com',
    classification: 'TOP_SECRET',
  },
  {
    id: 'prj-004',
    codename: 'PHANTOM GRID',
    title: 'Collaborative Whiteboard App',
    description: 'Figma-like multiplayer canvas with CRDT-based conflict resolution.',
    longDescription:
      'Implemented operational transforms and CRDT algorithms for real-time collaborative drawing. Features include infinite canvas, shape libraries, live cursors, and exportable SVG/PNG.',
    status: 'IN_PROGRESS',
    tech: ['React', 'Canvas API', 'CRDT', 'WebRTC', 'Zustand', 'Rust (WASM)'],
    year: 2025,
    classification: 'CONFIDENTIAL',
  },
  {
    id: 'prj-005',
    codename: 'ECHO PROTOCOL',
    title: 'Developer Portfolio OS',
    description: 'This very website — a sci-fi OS-themed portfolio set in 2047.',
    longDescription:
      'Built with Next.js 16, Framer Motion, and Tailwind v4. Features draggable windows, boot sequence, parallax space background, and a working terminal with easter eggs.',
    status: 'IN_PROGRESS',
    tech: ['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind v4', 'Zustand', 'Canvas API'],
    year: 2025,
    repo: 'https://github.com',
    classification: 'UNCLASSIFIED',
  },
  {
    id: 'prj-006',
    codename: 'ARCHIVE ZERO',
    title: 'E-commerce Platform',
    description: 'Headless commerce solution with custom CMS, payments, and inventory management.',
    longDescription:
      'Full e-commerce rebuild from a legacy monolith to a headless architecture. Stripe integration, real-time inventory with optimistic UI, multi-vendor support, and a custom admin CMS.',
    status: 'ARCHIVED',
    tech: ['Next.js', 'Stripe', 'Sanity CMS', 'PostgreSQL', 'Prisma'],
    year: 2022,
    classification: 'UNCLASSIFIED',
  },
]