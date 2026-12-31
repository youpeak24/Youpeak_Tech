import { Suspense, lazy, useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'

const scenes = { globe: lazy(() => import('./GlobeScene')), peak: lazy(() => import('./PeakScene')), glyph: lazy(() => import('./GlyphScene')) }
const cameras = { globe: { position: [0, 0, 5.6], fov: 42 }, peak: { position: [0, 0.6, 6.4], fov: 36 }, glyph: { position: [0, 0, 6.6], fov: 32 } }

/** Reports back once the scene has loaded and drawn, so the poster never disappears early. */
function Ready({ onReady }) {
  const advance = useThree((s) => s.invalidate)
  useEffect(() => {
    advance()
    let second = 0
    const first = requestAnimationFrame(() => { second = requestAnimationFrame(onReady) })
    return () => { cancelAnimationFrame(first); cancelAnimationFrame(second) }
  }, [advance, onReady])
  return null
}

export default function StageCanvas({ scene, active = true, onReady, dpr = [1, 1.75], ...props }) {
  const Scene = scenes[scene]
  return (
    <Canvas aria-hidden="true" dpr={dpr} camera={cameras[scene]} frameloop={active ? 'always' : 'never'} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}>
      <Suspense fallback={null}><Scene {...props} />{onReady && <Ready onReady={onReady} />}</Suspense>
    </Canvas>
  )
}
