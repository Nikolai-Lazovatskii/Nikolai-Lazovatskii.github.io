import { motion as Motion } from 'motion/react'
import './Experience.css'
import { sectionRevealProps } from '../motion'

const experiences = [
  {
    title: 'Small Business Operations',
    meta: 'Client communication / suppliers / workflow organization',
    points: [
      'Help manage daily operations in a small import-oriented business working with goods from China.',
      'Coordinate clients, suppliers, tasks and basic accounting work.',
      'Use the operational experience to spot where automation can create practical value.',
    ],
  },
  {
    title: 'Telegram Channels / Digital Marketing',
    meta: 'Content / audience / analytics',
    points: [
      'Manage several Telegram channels with a total audience of around 9,000 subscribers.',
      'Work with content planning, audience growth, engagement metrics and monetization experiments.',
      'Use content metrics to understand user behavior and product positioning.',
    ],
  },
]

const education = [
  {
    title: "Bachelor's Degree in Applied Informatics",
    meta: 'Comenius University in Bratislava, FMFI UK / 2023 - 2026',
    details: [
      'Bachelor thesis: Mobile Mind-Mapping Tool.',
      'Result: successfully completed and defended.',
      'Relevant coursework: algorithms and data structures, OOP, databases, computer networks, operating systems, discrete mathematics and mathematical analysis.',
    ],
  },
  {
    title: "Master's Degree in Applied Digital Management",
    meta: 'Comenius University in Bratislava, Faculty of Management / 2026 - 2028 / Bratislava, Slovakia',
    details: [
      'Status: currently studying.',
      'A master\'s programme combining management, digital technologies, data-driven decision-making, process improvement and the practical use of IT in business.',
    ],
  },
]

const languages = [
  ['Russian', 'Native / C2'],
  ['Slovak', 'Upper-intermediate / B2'],
  ['English', 'Upper-intermediate / B2'],
]

const Experience = () => {
  return (
    <>
      <Motion.section
        id="experience"
        className="experience-section"
        {...sectionRevealProps}
      >
        <h2>root@portfolio:~$ cat business_experience.log</h2>
        <div className="timeline-grid">
          {experiences.map((item) => (
            <article className="timeline-card" key={item.title}>
              <p className="timeline-meta">{item.meta}</p>
              <h3>{item.title}</h3>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Motion.section>

      <Motion.section
        id="education"
        className="education-section"
        {...sectionRevealProps}
      >
        <h2>root@portfolio:~$ cat education_and_languages</h2>
        <div className="education-layout">
          <div className="education-list">
            {education.map((item) => (
              <article className="education-item" key={item.title}>
                <p>{item.meta}</p>
                <h3>{item.title}</h3>
                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <aside className="languages-panel" aria-label="Languages">
            <h3>languages</h3>
            {languages.map(([language, level]) => (
              <p key={language}>
                <span>{language}</span>
                {level}
              </p>
            ))}
          </aside>
        </div>
      </Motion.section>
    </>
  )
}

export default Experience
