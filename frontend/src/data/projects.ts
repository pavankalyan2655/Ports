export type Project = {
  title: string
  description: string
  tech: string[]
  link: string
}

export const projects: Project[] = [
  {
    title: 'API Gateway for Microservices',
    description: 'Spring Cloud Gateway with JWT auth and rate limiting.',
    tech: ['Spring Boot', 'Spring Cloud', 'Redis'],
    link: '#'
  },
  {
    title: 'Analytics Dashboard',
    description: 'React + Charting with lazy loaded routes and caching.',
    tech: ['React', 'TypeScript', 'Vite'],
    link: '#'
  },
  {
    title: 'CI/CD Pipelines',
    description: 'Dockerized deployments with GitHub Actions and AWS ECS.',
    tech: ['Docker', 'AWS', 'ECS'],
    link: '#'
  }
]
