export const motionEase = [0.22, 1, 0.36, 1]

export const sectionRevealProps = {
  initial: { opacity: 0, y: 44, scale: 0.992 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.08, margin: '0px 0px -6% 0px' },
  transition: { duration: 0.78, ease: motionEase },
}

export const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.065,
    },
  },
}

export const heroItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: motionEase },
  },
}
