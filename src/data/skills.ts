export interface SkillCategory {
  key: string
  label: string
  color: string
  items: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    key: 'languages',
    label: 'languages',
    color: '#00f0ff',
    items: ['TypeScript', 'JavaScript', 'Python', 'Go', 'Rust', 'SQL', 'HTML/CSS'],
  },
  {
    key: 'frontend',
    label: 'frontend',
    color: '#7b2fff',
    items: ['React', 'Next.js', 'Framer Motion', 'Tailwind CSS', 'Three.js', 'Canvas API', 'WebGL'],
  },
  {
    key: 'backend',
    label: 'backend',
    color: '#00f0ff',
    items: ['Node.js', 'Express', 'FastAPI', 'GraphQL', 'REST', 'WebSockets', 'tRPC'],
  },
  {
    key: 'data',
    label: 'data & infra',
    color: '#ff006a',
    items: ['PostgreSQL', 'Redis', 'MongoDB', 'Prisma', 'Docker', 'Kubernetes', 'AWS'],
  },
  {
    key: 'ai',
    label: 'ai & ml',
    color: '#7b2fff',
    items: ['OpenAI API', 'Anthropic API', 'LangChain', 'Vector DBs', 'RAG', 'Fine-tuning'],
  },
  {
    key: 'tools',
    label: 'tools & practices',
    color: '#00f0ff',
    items: ['Git', 'CI/CD', 'Testing (Jest/Vitest)', 'Agile', 'System Design', 'Code Review'],
  },
]