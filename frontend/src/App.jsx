import { ReactLenis } from 'lenis/react'
import { MotionConfig, useReducedMotion } from 'motion/react'
import './App.css'
import Main from './components/Main'

const smoothScrollEase = (value) => 1 - Math.pow(1 - value, 4)

const lenisOptions = {
  autoRaf: true,
  duration: 1.05,
  easing: smoothScrollEase,
  smoothWheel: true,
  syncTouch: false,
  wheelMultiplier: 0.9,
  anchors: {
    duration: 0.9,
    easing: smoothScrollEase,
  },
}

function App() {
  const prefersReducedMotion = useReducedMotion()

  const portfolio = (
    <MotionConfig reducedMotion="user">
      <Main />
    </MotionConfig>
  )

  if (prefersReducedMotion) return portfolio

  return (
    <ReactLenis root options={lenisOptions}>
      {portfolio}
    </ReactLenis>
  )
}

export default App
