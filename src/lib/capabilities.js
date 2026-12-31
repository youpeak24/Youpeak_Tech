let webgl
function hasWebGL() {
  if (webgl !== undefined) return webgl
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    webgl = Boolean(gl)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webgl = false
  }
  return webgl
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Live 3D is skipped for reduced motion, data saver, very low memory and software-only WebGL. */
export const canRender3D = () => wants3D() && hasWebGL()

/** The cheap part of the check. Creating a test WebGL context is slow on phones, so it is left until 3D is about to load. */
export const wants3D = () => !prefersReducedMotion() && !navigator.connection?.saveData && (navigator.deviceMemory ?? 8) > 2 && 'IntersectionObserver' in window

export const isSmallDevice = () => window.matchMedia('(max-width: 767px)').matches

const GESTURES = ['pointermove', 'pointerdown', 'touchstart', 'scroll', 'keydown']
const DESKTOP_WAIT_MS = 5000
let engaged = false

/**
 * Runs `start` on the visitor's first movement, touch, scroll or key press, because preparing WebGL while the page is
 * still loading would make it unresponsive. Larger screens also start by themselves after a few seconds.
 * Returns a cancel function.
 */
export function whenEngaged(start) {
  if (engaged) { start(); return () => {} }
  let timer = 0
  const stop = () => { clearTimeout(timer); GESTURES.forEach((name) => window.removeEventListener(name, run)) }
  const run = () => { engaged = true; stop(); start() }
  GESTURES.forEach((name) => window.addEventListener(name, run, { passive: true }))
  if (!isSmallDevice()) timer = setTimeout(run, DESKTOP_WAIT_MS)
  return stop
}
