export interface CareerEntry {
  id: string
  role: string
  company: string
  location: string
  period: string
  startYear: number
  current: boolean
  type: 'FULL_TIME' | 'CONTRACT' | 'FREELANCE'
  highlights: string[]
  tech: string[]
}

export const career: CareerEntry[] = [
  {
    id: 'c-001',
    role: 'Senior Full-Stack Engineer',
    company: 'Nexus Systems',
    location: 'Remote',
    period: '2023 — Present',
    startYear: 2023,
    current: true,
    type: 'FULL_TIME',
    highlights: [
      'Led architecture of real-time analytics platform serving 50k+ concurrent users',
      'Reduced API p99 latency from 800ms → 120ms via caching layer redesign',
      'Mentored 3 junior engineers; introduced code review standards across org',
      'Shipped AI-integrated tooling that cut ticket triage time by 35%',
    ],
    tech: ['Next.js', 'TypeScript', 'Go', 'PostgreSQL', 'Redis', 'Kubernetes'],
  },
  {
    id: 'c-002',
    role: 'Full-Stack Developer',
    company: 'Orbit Labs',
    location: 'Hyderabad, IN',
    period: '2021 — 2023',
    startYear: 2021,
    current: false,
    type: 'FULL_TIME',
    highlights: [
      'Built headless e-commerce platform processing ₹2Cr+ monthly transactions',
      'Designed and implemented multi-tenant SaaS architecture from ground up',
      'Integrated Stripe, Razorpay, and custom invoicing across 12 client accounts',
      'Cut deploy times by 70% by containerising legacy Node monolith',
    ],
    tech: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Stripe', 'Sanity'],
  },
  {
    id: 'c-003',
    role: 'Frontend Engineer',
    company: 'Freelance',
    location: 'Remote',
    period: '2019 — 2021',
    startYear: 2019,
    current: false,
    type: 'FREELANCE',
    highlights: [
      'Delivered 15+ web applications for clients across SaaS, edtech, and fintech',
      'Specialised in performance optimisation — average 40% LCP improvement per project',
      'Built component libraries and design systems for 3 early-stage startups',
    ],
    tech: ['React', 'TypeScript', 'Next.js', 'Tailwind', 'Firebase'],
  },
  {
    id: 'c-004',
    role: 'B.Tech Computer Science',
    company: 'JNTU Hyderabad',
    location: 'Hyderabad, IN',
    period: '2015 — 2019',
    startYear: 2015,
    current: false,
    type: 'FULL_TIME',
    highlights: [
      'Graduated with distinction — CGPA 8.7/10',
      'Final year project: Distributed file system with custom consensus algorithm',
      'Core member of coding club; organized 3 hackathons',
    ],
    tech: ['C++', 'Java', 'Python', 'Data Structures', 'Algorithms'],
  },
]