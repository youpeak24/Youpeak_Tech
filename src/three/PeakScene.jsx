import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Edges } from '@react-three/drei'
import * as THREE from 'three'
import { C, Mat, Studio } from './kit'
import { pointer } from './pointer'

/** Faceted peaks after the company logo. `progress` (0 to 1) brings the separated pieces together. */
const PEAKS = [
  { at: [0, 0.62, 0], r: 0.78, h: 2.3, tone: 'electric', from: [0, 0.34, 0], turn: 0.3 },
  { at: [-1.02, -0.02, 0.25], r: 0.82, h: 1.5, tone: 'navy', from: [-0.3, 0.14, 0.1], turn: 0.9 },
  { at: [1.05, 0.05, 0.12], r: 0.86, h: 1.65, tone: 'midnight', from: [0.3, 0.18, 0.1], turn: 0.1 },
  { at: [-0.42, -0.36, 0.95], r: 0.62, h: 0.95, tone: 'cyan', from: [-0.22, -0.12, 0.3], turn: 0.5 },
  { at: [0.56, -0.38, 0.9], r: 0.6, h: 0.9, tone: 'ice', from: [0.22, -0.14, 0.3], turn: 1.2 },
]

function facet(r, h, seed) {
  const g = new THREE.ConeGeometry(r, h, 5, 2).toNonIndexed()
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i)
    if (y > h / 2 - 0.01) continue
    const k = Math.round(Math.atan2(p.getX(i), p.getZ(i)) * 10) + Math.round(y * 10) + seed * 13
    const j = Math.sin(k * 12.9898) * 0.09
    p.setX(i, p.getX(i) * (1 + j)); p.setZ(i, p.getZ(i) * (1 - j))
  }
  g.computeVertexNormals()
  return g
}

function Peak({ at, r, h, tone, from, turn, i, progress }) {
  const ref = useRef(null)
  const geo = useMemo(() => facet(r, h, i + 1), [r, h, i])
  const shown = useRef(1)
  useFrame(({ clock }, dt) => {
    if (!ref.current) return
    shown.current = THREE.MathUtils.damp(shown.current, progress?.current ?? 1, 4, Math.min(dt, 0.05))
    const gap = 1 - shown.current
    const hover = Math.sin(clock.elapsedTime * 0.8 + i * 1.7) * 0.03
    ref.current.position.set(at[0] + from[0] * gap, at[1] + from[1] * gap + hover, at[2] + from[2] * gap)
    ref.current.rotation.y = turn + gap * 0.9
  })
  return <mesh ref={ref} geometry={geo} position={at} rotation-y={turn}><Mat tone={tone} flatShading /><Edges threshold={12} color={tone === 'ice' ? C.electric : C.bright} transparent opacity={0.45} /></mesh>
}

export default function PeakScene({ progress }) {
  const group = useRef(null)
  useFrame((_, dt) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, -0.35 + pointer.x * 0.35, 3, Math.min(dt, 0.05))
  })
  return <>
    <Studio />
    <group ref={group} rotation={[0.12, -0.35, 0]} position={[0, -0.3, 0]} scale={0.8}>
      {PEAKS.map((p, i) => <Peak key={i} {...p} i={i} progress={progress} />)}
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.92, 0.3]}><ringGeometry args={[1.92, 1.94, 96]} /><meshBasicMaterial color={C.cyan} transparent opacity={0.6} side={THREE.DoubleSide} /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.92, 0.3]}><ringGeometry args={[2.14, 2.15, 96]} /><meshBasicMaterial color={C.electric} transparent opacity={0.4} side={THREE.DoubleSide} /></mesh>
    </group>
  </>
}
