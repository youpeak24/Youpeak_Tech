import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Block, C, Mat, Studio } from './kit'
import { pointer } from './pointer'

/** Moves a part gently along one axis so each object shows how it works. */
function Drift({ axis = 'y', by = 0.06, speed = 1, phase = 0, spin = 0, children, ...rest }) {
  const inner = useRef(null)
  useFrame(({ clock }, dt) => {
    if (!inner.current) return
    inner.current.position[axis] = Math.sin(clock.elapsedTime * speed + phase) * by
    if (spin) inner.current.rotation.z += Math.min(dt, 0.05) * spin
  })
  return <group {...rest}><group ref={inner}>{children}</group></group>
}

function extrude(shape, depth, bevel = 0.04) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 32 })
  g.center()
  return g
}

const Web = () => <>
  <Block size={[2.7, 1.8, 0.14]} tone="midnight" />
  <Block size={[2.5, 0.22, 0.08]} tone="navy" position={[0, 0.72, 0.11]} />
  {[-1.08, -0.92, -0.76].map((x, i) => <mesh key={x} position={[x, 0.72, 0.18]}><sphereGeometry args={[0.045, 20, 20]} /><Mat tone={['cyan', 'electric', 'ice'][i]} /></mesh>)}
  <Drift axis="z" by={0.07} position={[-0.56, 0.02, 0.34]}><Block size={[1.3, 0.86, 0.1]} tone="electric" /></Drift>
  <Drift axis="z" by={0.07} phase={1.4} position={[0.78, 0.22, 0.46]}><Block size={[0.92, 0.46, 0.1]} tone="ice" /></Drift>
  <Drift axis="z" by={0.07} phase={2.6} position={[0.78, -0.34, 0.4]}><Block size={[0.92, 0.42, 0.1]} tone="cyan" /></Drift>
</>

const Software = () => {
  const cells = [[-1, -1, 0, 'navy'], [0, -1, 0, 'midnight'], [1, -1, 0, 'navy'], [-1, 0, 0, 'midnight'], [0, 0, 0, 'electric'], [-1, -1, 1, 'ice'], [0, -1, 1, 'navy'], [-1, 1, 0, 'navy']]
  return <group scale={0.74} rotation={[0.1, 0.3, 0]}>
    {cells.map(([x, y, z, t], i) => <Block key={i} size={[0.94, 0.94, 0.94]} radius={0.1} tone={t} position={[x, y, z]} />)}
    <Drift by={0.16} position={[1.05, 0.35, 0]}><Block size={[0.94, 0.94, 0.94]} radius={0.1} tone="cyan" /></Drift>
  </group>
}

const Mobile = () => <group rotation={[0, -0.25, 0.06]}>
  <Block size={[1.3, 2.5, 0.16]} radius={0.08} tone="midnight" />
  <Block size={[1.14, 2.32, 0.04]} radius={0.02} tone="navy" position={[0, 0, 0.09]} />
  <Block size={[0.34, 0.06, 0.03]} radius={0.015} tone="ice" position={[0, 1.03, 0.13]} />
  <Drift axis="z" position={[0.12, 0.5, 0.36]}><Block size={[1.16, 0.6, 0.08]} tone="electric" /></Drift>
  <Drift axis="z" phase={1.3} position={[-0.14, -0.16, 0.46]}><Block size={[1.16, 0.4, 0.08]} tone="ice" /></Drift>
  <Drift axis="z" phase={2.4} position={[0.12, -0.72, 0.36]}><Block size={[1.16, 0.4, 0.08]} tone="cyan" /></Drift>
</group>

const Design = () => {
  const cursor = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0); s.lineTo(0, -1.1); s.lineTo(0.27, -0.84); s.lineTo(0.46, -1.24); s.lineTo(0.63, -1.16); s.lineTo(0.45, -0.77); s.lineTo(0.8, -0.74); s.closePath()
    return extrude(s, 0.12, 0.03)
  }, [])
  const curve = useMemo(() => new THREE.TubeGeometry(new THREE.CubicBezierCurve3(new THREE.Vector3(-1.05, -0.55, 0), new THREE.Vector3(-0.5, 0.95, 0), new THREE.Vector3(0.35, -0.95, 0), new THREE.Vector3(1.05, 0.55, 0)), 64, 0.045, 12), [])
  return <>
    <Block size={[2.6, 1.9, 0.12]} tone="midnight" />
    <mesh geometry={curve} position={[0, 0, 0.22]}><Mat tone="cyan" /></mesh>
    {[[-1.05, -0.55], [1.05, 0.55]].map(([x, y]) => <Block key={x} size={[0.22, 0.22, 0.22]} radius={0.04} tone="ice" position={[x, y, 0.22]} />)}
    <mesh position={[-0.62, 0.55, 0.26]}><torusGeometry args={[0.24, 0.075, 20, 48]} /><Mat tone="electric" /></mesh>
    <Drift by={0.09} position={[0.62, -0.42, 0.62]}><mesh geometry={cursor}><Mat tone="electric" /></mesh></Drift>
  </>
}

const Commerce = () => {
  const bag = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(-0.86, 0.72); s.lineTo(0.86, 0.72); s.lineTo(1.02, -0.92); s.quadraticCurveTo(1.03, -1.08, 0.87, -1.08); s.lineTo(-0.87, -1.08); s.quadraticCurveTo(-1.03, -1.08, -1.02, -0.92); s.closePath()
    return extrude(s, 0.62, 0.06)
  }, [])
  return <group position={[0, -0.12, 0]}>
    <mesh geometry={bag} position={[0, -0.18, 0]}><Mat tone="electric" /></mesh>
    {[0.24, -0.24].map((z) => <mesh key={z} position={[0, 0.62, z]}><torusGeometry args={[0.44, 0.055, 16, 48, Math.PI]} /><Mat tone="ice" /></mesh>)}
    <Drift by={0.05} position={[0.5, -0.55, 0.62]}><Block size={[0.95, 0.6, 0.06]} tone="midnight" /><Block size={[0.95, 0.12, 0.03]} radius={0.01} tone="cyan" position={[0, 0.12, 0.05]} /></Drift>
    <Drift by={0.12} phase={1.5} position={[-1.05, 0.95, 0.3]}><Block size={[0.42, 0.42, 0.42]} radius={0.06} tone="cyan" /></Drift>
  </group>
}

const Branding = () => {
  const swatches = ['midnight', 'navy', 'electric', 'cyan', 'ice']
  return <group position={[0, -0.85, 0]}>
    {swatches.map((t, i) => <group key={t} rotation-z={0.62 - i * 0.31} position={[0, 0, i * 0.1]}><Block size={[0.82, 2.1, 0.07]} tone={t} position={[0, 1.05, 0]} /></group>)}
    <mesh position={[0, 0.16, 0.56]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.13, 0.13, 0.16, 32]} /><Mat tone="ice" /></mesh>
    <Drift by={0.08} position={[0, 1.05, 0.95]}><mesh rotation-y={0.6}><coneGeometry args={[0.42, 0.78, 4]} /><Mat tone="electric" flatShading /></mesh></Drift>
  </group>
}

const Automation = () => {
  const ref = useRef(null)
  const nodes = useMemo(() => [[1.25, 0.55, 0.1], [-1.2, 0.7, 0.2], [0.75, -1.05, 0.35], [-0.95, -0.85, -0.15], [0.05, 1.3, -0.25]], [])
  const links = useMemo(() => nodes.map((n) => new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(), new THREE.Vector3(...n)), 1, 0.028, 8)), [nodes])
  useFrame(({ clock }) => {
    ref.current?.children.forEach((dot, i) => { const t = (clock.elapsedTime * 0.45 + i * 0.21 + 0.55) % 1; dot.position.set(nodes[i][0] * t, nodes[i][1] * t, nodes[i][2] * t) })
  })
  return <>
    <mesh><icosahedronGeometry args={[0.62, 0]} /><Mat tone="electric" flatShading /></mesh>
    {links.map((g, i) => <mesh key={i} geometry={g}><Mat tone="navy" /></mesh>)}
    {nodes.map((n, i) => <Block key={i} size={[0.42, 0.42, 0.42]} radius={0.1} tone={['midnight', 'ice', 'midnight', 'cyan', 'navy'][i]} position={n} />)}
    <group ref={ref}>{nodes.map((_, i) => <mesh key={i}><sphereGeometry args={[0.075, 16, 16]} /><meshBasicMaterial color={C.bright} /></mesh>)}</group>
  </>
}

const Cloud = () => <group position={[0, 0.05, 0]}>
  <Drift by={0.05} position={[0, 0.62, 0]}>
    {[[0, 0.16, 0, 0.62], [-0.62, -0.06, 0.05, 0.44], [0.62, -0.03, 0.05, 0.48], [0.26, -0.1, 0.36, 0.4], [-0.24, -0.12, 0.34, 0.4], [1.02, -0.2, 0, 0.28], [-1.0, -0.2, 0, 0.27]].map(([x, y, z, r], i) => <mesh key={i} position={[x, y, z]}><sphereGeometry args={[r, 40, 32]} /><Mat tone="ice" /></mesh>)}
  </Drift>
  {[-0.42, -0.84, -1.26].map((y, i) => <group key={y} position={[0, y, 0]}>
    <Block size={[2.0, 0.32, 1.15]} tone={['electric', 'navy', 'midnight'][i]} />
    {[0.55, 0.75].map((x) => <mesh key={x} position={[x, 0, 0.59]}><sphereGeometry args={[0.05, 16, 16]} /><Mat tone="cyan" emissiveIntensity={1} /></mesh>)}
    <Block size={[0.8, 0.05, 0.03]} radius={0.01} tone="ice" position={[-0.45, 0, 0.58]} />
  </group>)}
</group>

function gear(teeth, r, hole) {
  const s = new THREE.Shape()
  const step = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    const pts = [[r, a - step * 0.3], [r * 1.22, a - step * 0.17], [r * 1.22, a + step * 0.17], [r, a + step * 0.3]]
    pts.forEach(([d, t], k) => (i === 0 && k === 0 ? s.moveTo(d * Math.cos(t), d * Math.sin(t)) : s.lineTo(d * Math.cos(t), d * Math.sin(t))))
  }
  s.closePath()
  const h = new THREE.Path(); h.absarc(0, 0, hole, 0, Math.PI * 2, true); s.holes.push(h)
  return extrude(s, 0.3)
}
const Technical = () => {
  const [big, small] = useMemo(() => [gear(12, 0.88, 0.36), gear(8, 0.5, 0.2)], [])
  return <group position={[-0.15, 0.1, 0]}>
    <Drift by={0} spin={0.25} position={[-0.4, 0.2, 0]}><mesh geometry={big}><Mat tone="electric" /></mesh></Drift>
    <Drift by={0} spin={-0.375} position={[0.98, -0.62, 0.05]}><mesh geometry={small} rotation-z={0.36}><Mat tone="cyan" /></mesh></Drift>
    <mesh position={[-0.4, 0.2, 0]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.2, 0.2, 0.6, 32]} /><Mat tone="midnight" /></mesh>
    <Drift by={0.07} position={[1.1, 0.75, 0.1]}><Block size={[0.62, 0.62, 0.3]} tone="ice" /></Drift>
  </group>
}

const glyphs = {
  'web-development': Web, 'software-development': Software, 'mobile-app-development': Mobile, 'ui-ux-design': Design, 'e-commerce-development': Commerce,
  branding: Branding, 'ai-automation': Automation, 'cloud-solutions': Cloud, 'technical-solutions': Technical,
}

export default function GlyphScene({ name }) {
  const group = useRef(null)
  const Glyph = glyphs[name] ?? Web
  useFrame(({ clock }, dt) => {
    if (!group.current) return
    const d = Math.min(dt, 0.05)
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, -0.5 + Math.sin(clock.elapsedTime * 0.4) * 0.12 + pointer.x * 0.45, 3, d)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, 0.3 - pointer.y * 0.25, 3, d)
  })
  return <><Studio /><group ref={group} rotation={[0.3, -0.5, 0]}><Glyph /></group></>
}
