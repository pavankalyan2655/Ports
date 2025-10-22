export type ExperienceItem = {
  role: string
  company: string
  period: string
  details: string
}

export const experience: ExperienceItem[] = [
  { role: 'Spring Boot Developer', company: 'Freelance', period: '2022–Present', details: 'Design and build REST APIs and integrations.' },
  { role: 'Full‑stack Engineer', company: 'Tech Studio', period: '2021–2022', details: 'React SPA + Spring services for client portals.' },
  { role: 'Backend Intern', company: 'DataWorks', period: '2020–2021', details: 'Assisted in building microservices and pipelines.' },
]
