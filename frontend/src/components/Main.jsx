import { useEffect, useRef } from 'react'
import { motion as Motion } from 'motion/react'
import ContactsInfo from './ContactsInfo'
import Projects from './Projects'
import Skills from './Skills'
import Experience from './Experience'
import { heroContainerVariants, heroItemVariants } from '../motion'
import './Main.css'

const navItems = [
  { href: '#contacts', label: 'Contacts&Info' },
  { href: '#focus', label: 'Focus' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
]

const focusTags = [
  'DevOps',
  'MLOps',
  'Backend',
  'Docker',
  'PostgreSQL',
  'React Native',
  'Automation',
]

const deliverySignals = [
  ['ci_cd', 'GitHub Actions pipelines'],
  ['containers', 'Dockerized services'],
  ['data', 'PostgreSQL / Supabase'],
  ['direction', 'AI infrastructure and MLOps'],
]

const terminalFacts = [
  ['status', 'Applied Informatics graduate'],
  ['mode', 'DevOps / MLOps oriented developer'],
  ['location', 'Bratislava, Slovakia'],
  ['looking_for', 'IT / AI / MLOps internship'],
]

const Main = () => {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return undefined

    let frameId = 0

    const updateHeroBackground = () => {
      frameId = 0
      const heroHeight = hero.offsetHeight || 1
      const scrollProgress = Math.min(Math.max(window.scrollY / heroHeight, 0), 1)
      const backgroundShift = -72 + scrollProgress * 144
      const mobileBackgroundShift = -44 + scrollProgress * 88
      const scanlineOpacity = 0.28 + scrollProgress * 0.22

      hero.style.setProperty('--hero-bg-translate', `${backgroundShift}px`)
      hero.style.setProperty('--hero-mobile-bg-translate', `${mobileBackgroundShift}px`)
      hero.style.setProperty('--hero-scroll-progress', scrollProgress.toFixed(3))
      hero.style.setProperty('--hero-scanline-opacity', scanlineOpacity.toFixed(3))
    }

    const onScroll = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(updateHeroBackground)
    }

    updateHeroBackground()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <div className="main-terminal">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="terminal-hero" ref={heroRef}>
        <Motion.div
          className="hero-shell"
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
        >
          <Motion.p className="boot-line" variants={heroItemVariants}>
            boot: portfolio_v2026
          </Motion.p>
          <Motion.div className="terminal-command" variants={heroItemVariants}>
            <span className="prompt">root@portfolio:~$</span>
            <h1>cd Nikolai_Lazovatskii</h1>
            <span className="cursor" aria-hidden="true" />
          </Motion.div>

          <Motion.div className="terminal-output" variants={heroItemVariants}>
            <h2>root@Nikolai_Lazovatskii:~$ ls</h2>
            <nav className="nav-links" aria-label="Portfolio sections">
              {navItems.map((item) => (
                <a href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </Motion.div>

          <Motion.section
            className="hero-summary"
            aria-label="Professional summary"
            variants={heroItemVariants}
          >
            <div className="summary-copy">
              <p className="terminal-kicker">Applied Informatics Graduate | IT & Business</p>
              <p>
                I build practical software around deployment, automation,
                backend services and mobile products. My current direction is
                DevOps, MLOps and AI-related engineering: reliable pipelines,
                containerized services and systems that can grow from useful
                prototypes into production work.
              </p>
            </div>

            <div className="summary-terminal" aria-label="Profile facts">
              {terminalFacts.map(([key, value]) => (
                <p key={key}>
                  <span>{key}</span>
                  {value}
                </p>
              ))}
            </div>
          </Motion.section>

          <Motion.div
            className="focus-tags"
            aria-label="Core focus areas"
            variants={heroItemVariants}
          >
            {focusTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </Motion.div>

          <Motion.div
            className="delivery-signals"
            aria-label="Engineering delivery signals"
            variants={heroItemVariants}
          >
            {deliverySignals.map(([key, value]) => (
              <p key={key}>
                <span>{key}</span>
                {value}
              </p>
            ))}
          </Motion.div>

          <Motion.div className="hero-actions" variants={heroItemVariants}>
            <a href="https://github.com/Nikolai-Lazovatskii" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/nikolai-lazovatskii-5a2952275/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:nicolas.lazov25@gmail.com">Email</a>
          </Motion.div>
        </Motion.div>
      </header>
      <main id="content" className="site-content">
        <ContactsInfo />
        <Skills />
        <Projects />
        <Experience />
      </main>
    </div>
  )
}

export default Main
