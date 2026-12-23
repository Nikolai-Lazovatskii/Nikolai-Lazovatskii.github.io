import { motion as Motion } from 'motion/react'
import './Skills.css'
import { sectionRevealProps } from '../motion'
import SectionTitle from './SectionTitle'

const focusAreas = [
  {
    title: 'DevOps and infrastructure automation',
    text: 'CI/CD workflows, Docker-based services, SSH deployment to VPS and production environment configuration.',
  },
  {
    title: 'MLOps and AI engineering direction',
    text: 'ML lifecycle basics, reproducibility, experiment tracking concepts, monitoring and model deployment concepts.',
  },
  {
    title: 'Backend and database systems',
    text: 'Node.js APIs, FastAPI basics, PostgreSQL schemas, Supabase, authentication basics and API integration.',
  },
  {
    title: 'IT plus business thinking',
    text: 'Digital products, business processes, small-company operations and automation opportunities.',
  },
]

const skillGroups = [
  {
    title: 'Programming',
    items: ['Python', 'TypeScript', 'JavaScript ES6+', 'C++', 'PHP', 'SQL'],
  },
  {
    title: 'DevOps & Infrastructure',
    items: [
      'Docker',
      'Docker Compose',
      'GitHub Actions',
      'CI/CD pipelines',
      'Linux command line',
      'SSH deployment',
      'VPS deployment',
      'Secrets handling',
    ],
  },
  {
    title: 'Containers & Orchestration',
    items: [
      'Docker image building',
      'Multi-container apps',
      'Environment configuration',
      'Container networking basics',
      'Kubernetes fundamentals',
      'Pods',
      'Deployments',
      'Services',
    ],
  },
  {
    title: 'Backend & APIs',
    items: [
      'Node.js',
      'REST API design',
      'FastAPI basics',
      'Backend service architecture',
      'API integration',
      'Authentication basics',
      'Containerized services',
    ],
  },
  {
    title: 'Databases',
    items: [
      'PostgreSQL',
      'Supabase',
      'SQL queries',
      'Joins',
      'Schema design',
      'Basic indexing',
      'Database-backed apps',
    ],
  },
  {
    title: 'Mobile & Frontend',
    items: [
      'React Native',
      'Expo',
      'TypeScript',
      'SVG rendering',
      'Mobile UI interactions',
      'Offline-first architecture',
      'Cross-platform Android/iOS',
    ],
  },
  {
    title: 'MLOps / AI Direction',
    items: [
      'ML lifecycle basics',
      'Reproducibility',
      'Experiment tracking concepts',
      'Model deployment concepts',
      'Monitoring basics',
      'MLflow learning path',
      'Kubernetes deployment workflows',
    ],
  },
  {
    title: 'Tools & Workflow',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Linux terminal',
      'npm',
      'Docker CLI',
      'Postman basics',
      'LaTeX',
      'Testing and debugging',
    ],
  },
]

const Skills = () => {
  return (
    <>
      <Motion.section
        id="focus"
        className="section"
        {...sectionRevealProps}
      >
        <SectionTitle command="cat main_focus_areas" />
        <div className="focus-grid">
          {focusAreas.map((area) => (
            <article className="focus-card" key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </article>
          ))}
        </div>
      </Motion.section>

      <Motion.section
        id="skills"
        className="section"
        {...sectionRevealProps}
      >
        <SectionTitle command="cat technical_skills.json" />
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Motion.section>
    </>
  )
}

export default Skills
