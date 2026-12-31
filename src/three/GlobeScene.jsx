import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import land from './landDots'
import { pointer } from './pointer'

const BANGALORE = [12.97, 77.59]
const R = 1.6

function place(lat, lon, r = R, target = new THREE.Vector3()) {
  const phi = THREE.MathUtils.degToRad(90 - lat)
  const theta = THREE.MathUtils.degToRad(lon + 180)
  return target.set(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta))
}

const barVertex = /* glsl */ `
  attribute float aDist;
  uniform float uTime;
  varying float vGlow;
  varying float vTop;
  varying float vFacing;
  void main() {
    // One signal leaves Bangalore every few seconds and lifts the land as it passes.
    float front = mod(uTime * 0.42, 4.2);
    float d = (aDist - front) * 6.0; // squared by hand: pow() of a negative is undefined in GLSL
    float wave = exp(-d * d) * (1.0 - smoothstep(0.4, 3.2, aDist));
    float home = exp(-aDist * aDist * 210.0);
    vGlow = clamp(wave + home * 1.2, 0.0, 1.0);
    vTop = position.y;
    vec3 p = position;
    p.y *= 0.016 + wave * 0.07;
    vec4 world = modelMatrix * instanceMatrix * vec4(p, 1.0);
    vec3 n = normalize(mat3(modelMatrix) * normalize(instanceMatrix[3].xyz));
    vFacing = dot(n, normalize(cameraPosition - world.xyz));
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`
const barFragment = /* glsl */ `
  varying float vGlow;
  varying float vTop;
  varying float vFacing;
  void main() {
    vec3 base = mix(vec3(0.42, 0.62, 0.95), vec3(0.02, 0.13, 0.80), smoothstep(0.0, 0.85, vFacing));
    vec3 color = mix(base, vec3(0.0, 0.47, 0.66), vGlow * (0.45 + 0.55 * vTop));
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`
const airVertex = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }
`
const airFragment = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() { float rim = pow(clamp(dot(vN, -vV), 0.0, 1.0), 2.0); gl_FragColor = vec4(0.23, 0.51, 0.96, rim * 0.9); }
`
/** The ocean: white facing the viewer, pale blue towards the edge. */
const seaFragment = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() { float f = clamp(dot(vN, vV), 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.74, 0.85, 0.99), vec3(0.965, 0.98, 1.0), smoothstep(0.0, 0.8, f)), 1.0); }
`

function Land({ detail }) {
  const material = useRef(null)
  const { geometry, matrices, count } = useMemo(() => {
    const step = detail === 'low' ? 2 : 1
    const total = Math.floor(land.length / 2 / step)
    const geo = new THREE.CylinderGeometry(0.0105 * Math.sqrt(step), 0.0105 * Math.sqrt(step), 1, 5, 1)
    geo.translate(0, 0.5, 0)
    const home = place(...BANGALORE, 1)
    const up = new THREE.Vector3(0, 1, 0)
    const pos = new THREE.Vector3(), nrm = new THREE.Vector3(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), m = new THREE.Matrix4()
    const dist = new Float32Array(total), mats = new Float32Array(total * 16)
    for (let i = 0; i < total; i++) {
      place(land[i * 2 * step] / 10, land[i * 2 * step + 1] / 10, R, pos)
      nrm.copy(pos).normalize()
      dist[i] = nrm.angleTo(home)
      m.compose(pos, q.setFromUnitVectors(up, nrm), one).toArray(mats, i * 16)
    }
    geo.setAttribute('aDist', new THREE.InstancedBufferAttribute(dist, 1))
    return { geometry: geo, matrices: mats, count: total }
  }, [detail])
  const uniforms = useMemo(() => ({ uTime: { value: 0.9 } }), [])
  useFrame((_, dt) => { if (material.current) material.current.uniforms.uTime.value += Math.min(dt, 0.05) })
  return (
    <instancedMesh args={[geometry, undefined, count]} frustumCulled={false} ref={(mesh) => {
      if (!mesh) return
      mesh.instanceMatrix.array.set(matrices)
      mesh.instanceMatrix.needsUpdate = true
    }}>
      <shaderMaterial ref={material} vertexShader={barVertex} fragmentShader={barFragment} uniforms={uniforms} />
    </instancedMesh>
  )
}

/** Bangalore: the high point of the globe. */
function Beacon() {
  const rings = useRef(null)
  const { position, quaternion } = useMemo(() => {
    const p = place(...BANGALORE, R)
    return { position: p, quaternion: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize()) }
  }, [])
  const time = useRef(1.2)
  useFrame((_, dt) => {
    time.current += Math.min(dt, 0.05)
    rings.current?.children.forEach((ring, i) => {
      const t = (time.current * 0.35 + i / 3) % 1
      ring.scale.setScalar(0.04 + t * 0.34)
      ring.material.opacity = (1 - t) * 0.85
    })
  })
  return (
    <group position={position} quaternion={quaternion}>
      <mesh position={[0, 0.27, 0]}><coneGeometry args={[0.045, 0.54, 4]} /><meshBasicMaterial color="#0891B2" toneMapped={false} /></mesh>
      <mesh position={[0, 0.56, 0]}><sphereGeometry args={[0.028, 16, 16]} /><meshBasicMaterial color="#102C54" toneMapped={false} /></mesh>
      <group ref={rings} position={[0, 0.035, 0]}>
        {[0, 1, 2].map((i) => <mesh key={i} rotation-x={-Math.PI / 2}><ringGeometry args={[0.94, 1, 64]} /><meshBasicMaterial color="#0891B2" toneMapped={false} transparent side={THREE.DoubleSide} depthWrite={false} /></mesh>)}
      </group>
    </group>
  )
}

function Particles({ count }) {
  const ref = useRef(null)
  const positions = useMemo(() => {
    // Seeded, so every visit and every rendered poster shows the same field.
    let s = 7
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
    const out = new Float32Array(count * 3), v = new THREE.Vector3()
    for (let i = 0; i < count; i++) {
      v.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize().multiplyScalar(1.9 + rnd() * 1.1).toArray(out, i * 3)
    }
    return out
  }, [count])
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y -= Math.min(dt, 0.05) * 0.03 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial size={0.017} color="#2563EB" transparent opacity={0.4} depthWrite={false} sizeAttenuation />
    </points>
  )
}

export default function GlobeScene({ detail = 'high' }) {
  const spin = useRef(null)
  const tilt = useRef(null)
  const clock = useRef(0)
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05)
    clock.current += d
    // Sways instead of spinning, so India stays in view.
    if (spin.current) spin.current.rotation.y = -2.74 + Math.sin(clock.current * 0.16) * 0.36
    if (tilt.current) {
      tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, -0.05 - pointer.y * 0.16, 3, d)
      tilt.current.rotation.y = THREE.MathUtils.damp(tilt.current.rotation.y, pointer.x * 0.3, 3, d)
    }
  })
  return (
    <group ref={tilt} rotation={[-0.05, 0, 0]}>
      <group ref={spin} rotation={[0, -2.74, 0]}>
        <mesh>
          <sphereGeometry args={[R * 0.995, 64, 48]} />
          <shaderMaterial vertexShader={airVertex} fragmentShader={seaFragment} />
        </mesh>
        <Land detail={detail} />
        <Beacon />
      </group>
      <mesh scale={1.13}>
        <sphereGeometry args={[R, 48, 32]} />
        <shaderMaterial vertexShader={airVertex} fragmentShader={airFragment} side={THREE.BackSide} transparent depthWrite={false} />
      </mesh>
      <Particles count={detail === 'low' ? 160 : 420} />
    </group>
  )
}
