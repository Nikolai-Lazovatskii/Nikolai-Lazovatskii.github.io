import { motion as Motion } from 'motion/react'
import './ContactsInfo.css'
import { sectionRevealProps } from '../motion'
import SectionTitle from './SectionTitle'

import fm from '../assets/fm.webp'
import fmfi from '../assets/fmfi.webp'
import uk from '../assets/uk.webp'

import github from '../assets/github.webp'
import linkedin from '../assets/linkedIn.webp'
import mailPhone from '../assets/mail-phone.webp'
import telegram from '../assets/telegram.webp'

const profileFacts = [
  ['name', 'Nikolai Lazovatskii'],
  ['role', 'DevOps / MLOps-oriented developer'],
  ['email', 'nicolas.lazov25@gmail.com'],
  ['city', 'Bratislava, Slovakia'],
]

const universities = [
  {
    href: 'https://fmph.uniba.sk',
    label: 'Faculty of Mathematics, Physics and Informatics',
    image: fmfi,
  },
  {
    href: 'https://www.fm.uniba.sk',
    label: 'Faculty of Management',
    image: fm,
  },
  {
    href: 'https://uniba.sk/en/',
    label: 'Comenius University Bratislava',
    image: uk,
  },
]

const contacts = [
  {
    href: 'https://github.com/Nikolai-Lazovatskii',
    label: 'GitHub',
    image: github,
  },
  {
    href: 'https://www.linkedin.com/in/nikolai-lazovatskii-5a2952275/',
    label: 'LinkedIn',
    image: linkedin,
  },
  {
    href: 'mailto:nicolas.lazov25@gmail.com',
    label: 'Email',
    image: mailPhone,
  },
  {
    href: 'https://t.me/Nicolas_Ray',
    label: 'Telegram',
    image: telegram,
  },
]

const ContactsInfo = () => {
  return (
    <Motion.div
      id="contacts"
      className="section"
      {...sectionRevealProps}
    >
      <SectionTitle command="cat Contacts&Info" />

      <div className="profile-layout">
        <div className="profile-copy">
          <p>
            I am an Applied Informatics graduate from the Faculty of
            Mathematics, Physics and Informatics at Comenius University in
            Bratislava. My main interests are DevOps, MLOps, infrastructure
            automation, backend development and AI-related engineering.
          </p>
          <p>
            I have hands-on experience with real applications: CI/CD pipelines,
            Docker and Docker Compose, PostgreSQL databases, backend API work,
            Supabase synchronization and cross-platform mobile development with
            React Native and Expo.
          </p>
          <p>
            My long-term direction is to combine software engineering,
            automation, AI systems and management knowledge to build useful
            digital products and business automation solutions.
          </p>
        </div>

        <aside className="profile-terminal" aria-label="Profile facts">
          {profileFacts.map(([key, value]) => (
            <p key={key}>
              <span>{key}</span>
              {value}
            </p>
          ))}
        </aside>
      </div>

      <div className="link-cards universities">
        {universities.map((university) => (
          <a href={university.href} key={university.label} target="_blank" rel="noreferrer">
            <img src={university.image} alt="" />
            <span>{university.label}</span>
          </a>
        ))}
      </div>

      <div className="career-target">
        <h3>career interests</h3>
        <div>
          <span>DevOps Internship</span>
          <span>MLOps Internship</span>
          <span>AI Engineering Internship</span>
          <span>Backend Development Internship</span>
          <span>Infrastructure Automation</span>
        </div>
        <p>
          Ideal work: real engineering tasks around production systems,
          deployment, automation, AI infrastructure or MLOps.
        </p>
      </div>

      <h3 className="contacts-title">Contacts</h3>

      <div className="link-cards contacts">
        {contacts.map((contact) => (
          <a
            href={contact.href}
            key={contact.label}
            target={contact.href.startsWith('http') ? '_blank' : undefined}
            rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
          >
            <img src={contact.image} alt="" />
            <span>{contact.label}</span>
          </a>
        ))}
      </div>
    </Motion.div>
  )
}

export default ContactsInfo
