import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { canRender3D, isSmallDevice, wants3D, whenEngaged } from '../lib/capabilities'

const StageCanvas = lazy(() => import('../three/StageCanvas'))

/** A failed WebGL context or chunk download leaves the poster in place. */
class Guard extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

/**
 * A 3D illustration with a static poster. The poster is part of the HTML. The live scene is only downloaded
 * when the stage is near the viewport, the visitor has started using the page and the device can handle
 * it, and it stops rendering when it scrolls out of view.
 */
export default function Stage3D({ scene, poster, width, height, className = '', priority = false, sizes = '(min-width: 1024px) 50vw, 100vw', ...sceneProps }) {
  const ref = useRef(null)
  const [load, setLoad] = useState(false)
  const [visible, setVisible] = useState(false)
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (!wants3D()) return
    const el = ref.current
    let idle = 0
    let cancelWait
    const io = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (!entry.isIntersecting || cancelWait) return
      const start = () => { if (canRender3D()) setLoad(true) }
      cancelWait = whenEngaged(() => { idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 600) })
    }, { rootMargin: '120px' })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelWait?.()
      if (idle) (window.cancelIdleCallback ?? window.clearTimeout)(idle)
    }
  }, [])

  const onReady = useCallback(() => setLive(true), [])

  return (
    <div ref={ref} className={`stage ${load && !live ? 'stage-loading' : ''} ${className}`} aria-hidden="true">
      <img src={`${poster}-800.webp`} srcSet={`${poster}-480.webp 480w, ${poster}-800.webp 800w, ${poster}.webp ${width}w`} sizes={sizes} width={width} height={height} alt=""
        loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" className={`stage-poster h-full w-full object-contain ${live ? 'is-hidden' : ''}`} />
      {load && <div className={`stage-canvas ${live ? 'is-live' : ''}`}>
        <Guard><Suspense fallback={null}><StageCanvas scene={scene} active={visible} onReady={onReady} detail={isSmallDevice() ? 'low' : 'high'} {...sceneProps} /></Suspense></Guard>
      </div>}
    </div>
  )
}
