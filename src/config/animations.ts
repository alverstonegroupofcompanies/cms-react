import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger once centrally
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)

  // Recalibrate trigger positions once images, fonts, and stylesheets settle
  window.addEventListener('load', () => {
    ScrollTrigger.refresh()
  })

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh()
    })
  }

  // Periodic recalculation as asynchronous images, cards, and components finish rendering
  ;[300, 800, 1600, 3000].forEach((delay) => {
    setTimeout(() => {
      ScrollTrigger.refresh()
    }, delay)
  })
}

/**
 * Global Animation Configuration for Alverstone Medcity.
 * Tweak duration, distance, and ease centrally here.
 * Set enabled to false to instantly disable all scroll animations site-wide.
 */
export const ANIMATION_CONFIG = {
  // Master toggle: set to false to completely disable animations
  enabled: true,

  // Responsive, pleasant durations in seconds (light & graceful)
  duration: {
    fast: 0.32,
    normal: 0.48,
    slow: 0.64,
  },

  // Elegant, subtle travel distances (no jarring or excessive movement)
  distance: {
    sm: 10,
    md: 16,
    lg: 24,
  },

  // Silky smooth easing curve: natural deceleration and soft settling
  ease: 'power2.out',

  // Viewport trigger threshold: starts comfortably as the element enters view, eliminating delay/lag
  start: 'top 86%',

  // Play once when scrolled into view without repeating
  toggleActions: 'play none none none',

  // Subtle stagger intervals for card grids
  stagger: {
    fast: 0.03,
    normal: 0.05,
    slow: 0.08,
  },
} as const

export { gsap, ScrollTrigger }
export default ANIMATION_CONFIG

