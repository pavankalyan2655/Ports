import { IconType } from 'react-icons'
import { SiReact, SiSpringboot, SiJava, SiJavascript, SiTypescript, SiHtml5, SiCss3, SiDocker, SiAmazonaws, SiMysql, SiPostgresql } from 'react-icons/si'

export type Skill = {
  name: string
  note?: string
  Icon: IconType
}

export const skills: Skill[] = [
  { name: 'Spring Boot', note: '2+ years building REST APIs', Icon: SiSpringboot },
  { name: 'Java', note: 'Core + Collections + Concurrency', Icon: SiJava },
  { name: 'React', note: 'SPAs with hooks + state mgmt', Icon: SiReact },
  { name: 'TypeScript', note: 'Typed React + tooling', Icon: SiTypescript },
  { name: 'JavaScript', note: 'ES2023+ proficiency', Icon: SiJavascript },
  { name: 'HTML5', note: 'Semantic + accessible markup', Icon: SiHtml5 },
  { name: 'CSS3', note: 'Responsive design + animations', Icon: SiCss3 },
  { name: 'Docker', note: 'Containerized services', Icon: SiDocker },
  { name: 'AWS', note: 'Deployments + managed services', Icon: SiAmazonaws },
  { name: 'MySQL', note: 'Relational DB design', Icon: SiMysql },
  { name: 'PostgreSQL', note: 'Advanced SQL features', Icon: SiPostgresql },
]
