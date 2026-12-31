import { useEffect } from 'react'
import { prefersReducedMotion } from './capabilities'

/**
 * Calls onProgress(0..1) while `ref` scrolls through the viewport. GSAP is downloaded only when the element is
 * near, and not at all when reduced motion is on, so the un-animated state has to be complete by itself.
 */
export function useScrollProgress(ref, onProgress, { start = 'top 80%', end = 'bottom 65%', scrub = 0.6 } = {}) {
  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return
    let trigger = null
    let cancelled = false
    const io = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (cancelled || !ref.current) return
      gsap.registerPlugin(ScrollTrigger)
      // Reset first: when the visitor lands past the start, the trigger reports the real position straight away.
      onProgress(0)
      const state = { value: 0 }
      const tween = gsap.to(state, { value: 1, ease: 'none', onUpdate: () => onProgress(state.value), scrollTrigger: { trigger: ref.current, start, end, scrub } })
      trigger = { kill: () => { tween.scrollTrigger?.kill(); tween.kill() } }
    }, { rootMargin: '400px' })
    io.observe(ref.current)
    return () => { cancelled = true; io.disconnect(); trigger?.kill() }
  }, [ref, onProgress, start, end, scrub])
}
