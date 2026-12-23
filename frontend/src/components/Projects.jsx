import { useState } from 'react'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'motion/react'
import './Projects.css'
import { motionEase, sectionRevealProps } from '../motion'

import scania from '../assets/scania.webp'
import scania1 from '../assets/scania1.webp'

import nodify1 from '../assets/nodify1.webp'
import nodify2 from '../assets/nodify2.webp'
import nodify3 from '../assets/nodify3.webp'
import shopinfo1 from '../assets/shopinfo1.webp'
import shopinfo2 from '../assets/shopinfo2.webp'
import tukt1 from '../assets/tuktarov1.webp'
import tukt3 from '../assets/tuktarov3.webp'

const projects = [
  {
    title: 'Nodify',
    subtitle: 'Bachelor thesis / cross-platform mind-mapping app',
    images: [nodify1, nodify2, nodify3],
    imageMode: 'phone',
    impact: ['Defended thesis', 'Offline-first app', 'Mobile graph editor'],
    text: 'A complete mobile mind-mapping application created and successfully defended as my bachelor thesis at FMFI UK. The project combines product design, React Native engineering, offline-first data handling, cloud synchronization and a CI pipeline.',
    highlights: [
      'Cross-platform Android/iOS editor with zoomable and pannable canvas.',
      'Offline-first local persistence with Supabase authentication and synchronization.',
      'Bidirectional import/export between FreeMind .mm and XMind .xmind through a unified internal model.',
      'SVG rendering optimization for large graphs with viewport culling, route caching and per-frame edge limits.',
      'GitHub Actions pipeline with type-checking, linting and Jest tests.',
    ],
    technologies: [
      'React Native',
      'Expo',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'GitHub Actions',
      'Jest',
    ],
    link: 'https://github.com/Nikolai-Lazovatskii/nodify',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'ShopInfo Parser',
    subtitle: 'Electron desktop parser / Excel automation',
    images: [shopinfo1, shopinfo2],
    imageMode: 'desktop',
    impact: ['Desktop automation', 'Excel export', 'Network resilience'],
    text: 'A desktop application for automatically collecting product information from the sanaks.ru catalog and exporting structured data to Excel. The app authorizes on the site, collects categories, visits product cards, extracts product details and creates a ready-to-use spreadsheet for assortment work.',
    highlights: [
      'Parsed product names, descriptions, prices, article numbers, availability, dimensions, color, weight, manufacturer, collections, links and photos.',
      'Generated Excel files with formatted columns, filters, frozen headers and product image previews.',
      'Built an Electron interface with start/stop controls, live logs, result folder access and light/dark theme switching.',
      'Added retry logic, encoding handling, cookie session support, rate-limit delays and careful network error handling.',
      'Prepared cross-platform builds through electron-builder.',
    ],
    technologies: [
      'JavaScript',
      'Node.js',
      'Electron',
      'Axios',
      'Cheerio',
      'node-html-parser',
      'ExcelJS',
      'tough-cookie',
      'iconv-lite',
      'electron-builder',
    ],
  },
  {
    title: 'Tuktarov-Shop',
    subtitle: 'Telegram Mini App / backend and deployment',
    images: [tukt1, tukt3],
    imageMode: 'desktop',
    impact: ['VPS deployment', 'Docker Compose', 'Order backend'],
    text: 'A Telegram Mini App and backend project for product search and order management. The strongest part of this project is practical deployment work: Dockerized services, PostgreSQL data model and GitHub Actions deployment to a VPS over SSH.',
    highlights: [
      'Backend API functionality for product search and order management.',
      'PostgreSQL schema for users, products and orders.',
      'Multi-service Docker Compose setup for production deployment.',
      'CI/CD pipeline with GitHub Actions and SSH-based VPS release flow.',
      'Production environment configuration and secrets management.',
    ],
    technologies: [
      'Node.js',
      'PostgreSQL',
      'Docker',
      'Docker Compose',
      'GitHub Actions',
      'Telegram API',
    ],
  },
  {
    title: 'Dockerized FastAPI Monitoring Stack',
    subtitle: 'DevOps backend / monitoring and deployment stack',
    noVisual: true,
    impact: ['Monitoring stack', 'Docker Compose', 'VPS operations'],
    text: 'A DevOps-oriented backend and monitoring project combining a FastAPI backend, PostgreSQL database, Nginx reverse proxy, Prometheus metrics collection and Grafana dashboards. All services are containerized and managed with Docker Compose.',
    highlights: [
      'Dockerized multi-service architecture with FastAPI backend and PostgreSQL persistence.',
      'Nginx reverse proxy in front of the application service.',
      'Separate /health, /db-health and /metrics endpoints for health checks and metrics.',
      'Prometheus metrics collection and Grafana dashboards.',
      'Docker Compose orchestration, container networking and environment configuration practice.',
      'CI/CD and deployment workflow with GitHub Actions.',
      'Deployment and operation on a VPS with logging and operational troubleshooting.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Docker',
      'Docker Compose',
      'Nginx',
      'Prometheus',
      'Grafana',
      'GitHub Actions',
      'Linux',
      'VPS',
    ],
    link: 'https://github.com/Nikolai-Lazovatskii/dockerized-fastapi-monitoring',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'Computer Vision Exercises',
    subtitle: 'Python / OpenCV learning projects',
    noVisual: true,
    impact: ['Python practice', 'OpenCV basics', 'ML-adjacent workflow'],
    text: 'A set of Python-based exercises focused on basic computer vision and image-processing workflows. This work is part of my current move toward AI engineering and MLOps-oriented practice.',
    highlights: [
      'Filtering and preprocessing image data.',
      'Contour detection and object counting.',
      'Basic OpenCV workflows in Python.',
      'First practical experience with ML-adjacent development tasks.',
    ],
    technologies: ['Python', 'OpenCV', 'Image processing', 'Debugging'],
  },
  {
    title: 'ScaniaService',
    subtitle: 'Earlier commercial website',
    images: [scania, scania1],
    imageMode: 'desktop',
    impact: ['Real client', 'Responsive website', 'End-to-end delivery'],
    text: 'One of my first commercial web projects: a site for a car repair service. I handled the delivery end to end, from UI direction and frontend implementation to hosting and domain configuration.',
    highlights: [
      'Responsive frontend implementation for a real client.',
      'UI design work and layout iteration.',
      'Email API integration for contact requests.',
      'Hosting and domain setup.',
    ],
    technologies: ['ReactJS', 'EmailJS', 'Figma', 'Hosting'],
  },
]

const projectPanelVariants = {
  enter: ({ direction, reduce }) => ({
    opacity: 0,
    x: reduce ? 0 : direction * 34,
    scale: reduce ? 1 : 0.992,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: ({ direction, reduce }) => ({
    opacity: 0,
    x: reduce ? 0 : direction * -24,
    scale: reduce ? 1 : 0.996,
  }),
}

const projectImageVariants = {
  enter: ({ direction, reduce }) => ({
    opacity: 0,
    x: reduce ? 0 : direction * 18,
    scale: reduce ? 1 : 1.025,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: ({ direction, reduce }) => ({
    opacity: 0,
    x: reduce ? 0 : direction * -14,
    scale: reduce ? 1 : 0.99,
  }),
}

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentImg, setCurrentImg] = useState(0)
  const [direction, setDirection] = useState(1)
  const [imageDirection, setImageDirection] = useState(1)
  const prefersReducedMotion = useReducedMotion()

  const currentProject = projects[currentIndex]
  const panelId = `project-panel-${currentIndex}`
  const hasImages = Boolean(currentProject.images?.length)
  const selectedImage = hasImages
    ? currentProject.images[currentImg % currentProject.images.length]
    : null

  const handlePrev = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1))
    setCurrentImg(0)
    setImageDirection(1)
  }

  const handleNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1))
    setCurrentImg(0)
    setImageDirection(1)
  }

  const handlePrevImg = () => {
    if (!hasImages) return
    setImageDirection(-1)
    setCurrentImg((prev) =>
      prev === 0 ? projects[currentIndex].images.length - 1 : prev - 1
    )
  }

  const handleNextImg = () => {
    if (!hasImages) return
    setImageDirection(1)
    setCurrentImg((prev) =>
      prev === projects[currentIndex].images.length - 1 ? 0 : prev + 1
    )
  }

  const selectProject = (index) => {
    if (index === currentIndex) return

    const forwardDistance = (index - currentIndex + projects.length) % projects.length
    const backwardDistance = (currentIndex - index + projects.length) % projects.length

    setDirection(forwardDistance <= backwardDistance ? 1 : -1)
    setCurrentIndex(index)
    setCurrentImg(0)
    setImageDirection(1)
  }

  const focusProjectTab = (index) => {
    window.requestAnimationFrame(() => {
      document.getElementById(`project-tab-${index}`)?.focus()
    })
  }

  const handleProjectTabKeyDown = (event, index) => {
    const lastIndex = projects.length - 1
    let nextIndex = index

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = index === lastIndex ? 0 : index + 1
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = index === 0 ? lastIndex : index - 1
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = lastIndex
    } else {
      return
    }

    event.preventDefault()
    selectProject(nextIndex)
    focusProjectTab(nextIndex)
  }

  const panelMotion = {
    direction,
    reduce: Boolean(prefersReducedMotion),
  }
  const imageMotion = {
    direction: imageDirection,
    reduce: Boolean(prefersReducedMotion),
  }
  const panelTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.46, ease: motionEase }
  const imageTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.38, ease: motionEase }

  return (
    <Motion.div
      id="projects"
      className="projects-container"
      {...sectionRevealProps}
    >
      <h2>root@portfolio:~$ cat Projects</h2>

      <div className="project-tabs" role="tablist" aria-label="Selected projects">
        {projects.map((project, index) => (
          <button
            className={index === currentIndex ? 'active' : ''}
            id={`project-tab-${index}`}
            key={project.title}
            onClick={() => selectProject(index)}
            onKeyDown={(event) => handleProjectTabKeyDown(event, index)}
            role="tab"
            aria-controls={`project-panel-${index}`}
            aria-selected={index === currentIndex}
            tabIndex={index === currentIndex ? 0 : -1}
            type="button"
          >
            {project.title}
          </button>
        ))}
      </div>

      <div className="slider-container">
        <button className="arrow left" onClick={handlePrev} type="button" aria-label="Previous project">
          {'<'}
        </button>

        <Motion.div
          className="project-stage"
          layout
          transition={{
            layout: prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.55, ease: motionEase },
          }}
        >
          <AnimatePresence initial={false} mode="popLayout" custom={panelMotion}>
            <Motion.div
              key={currentProject.title}
              className={`slide ${currentProject.noVisual ? 'text-only' : ''}`}
              id={panelId}
              role="tabpanel"
              aria-labelledby={`project-tab-${currentIndex}`}
              custom={panelMotion}
              variants={projectPanelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={panelTransition}
            >
              <div className="slide-heading">
                <p>{currentProject.subtitle}</p>
                <h2>{currentProject.title}</h2>
              </div>

              <div className="impact-strip" aria-label={`${currentProject.title} impact`}>
                {currentProject.impact.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="slide-info">
                {hasImages && (
                  <div className={`slide-image-block ${currentProject.imageMode || 'desktop'}`}>
                    <div className="project-image-frame">
                      <AnimatePresence
                        initial={false}
                        mode="popLayout"
                        custom={imageMotion}
                      >
                        <Motion.img
                          key={selectedImage}
                          src={selectedImage}
                          alt={`${currentProject.title} screenshot`}
                          loading={currentIndex === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          custom={imageMotion}
                          variants={projectImageVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={imageTransition}
                        />
                      </AnimatePresence>
                    </div>

                    <div className="image-arrows">
                      <button
                        className="image-arrow"
                        onClick={handlePrevImg}
                        type="button"
                        aria-label="Previous screenshot"
                      >
                        {'<'}
                      </button>
                      <span>
                        {currentImg + 1}/{currentProject.images.length}
                      </span>
                      <button
                        className="image-arrow"
                        onClick={handleNextImg}
                        type="button"
                        aria-label="Next screenshot"
                      >
                        {'>'}
                      </button>
                    </div>
                  </div>
                )}

                <div className="proj-info">
                  <h3>Info:</h3>
                  <p>{currentProject.text}</p>

                  <h3>Technical highlights:</h3>
                  <ul>
                    {currentProject.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h3>Technologies:</h3>
                  <ul className="tech-list">
                    {currentProject.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  {currentProject.link && (
                    <a href={currentProject.link} target="_blank" rel="noreferrer">
                      {currentProject.linkLabel || 'Open project'}
                    </a>
                  )}
                </div>
              </div>
            </Motion.div>
          </AnimatePresence>
        </Motion.div>

        <button className="arrow right" onClick={handleNext} type="button" aria-label="Next project">
          {'>'}
        </button>
      </div>
    </Motion.div>
  )
}

export default Projects
